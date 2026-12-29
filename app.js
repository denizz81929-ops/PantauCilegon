/* ==========================================================================
   PantauCilegon v2.0.0 — Main Application Controller (SPA Hash Routing)
   Mengintegrasikan Data Resmi (Perda 8/2025 & RPJMD 2021–2026) + Simulasi
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'pantaucilegon_state_v2';
  const SEED = window.PANTAU_SEED;

  if (!SEED) {
    document.getElementById('app-content').innerHTML =
      '<div class="civic-card p-6 text-red-700">Gagal memuat dataset (<code>js/data.js</code>). Pastikan struktur folder utuh.</div>';
    return;
  }

  /* ------------------------------------------------------------------------
     State & Persistence
     ------------------------------------------------------------------------ */
  function cloneSeed() {
    return JSON.parse(JSON.stringify({
      projects: SEED.projects,
      reports: SEED.reports,
      changelog: SEED.changelog,
      upvotedTickets: []
    }));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneSeed();
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed.projects) || !Array.isArray(parsed.reports)) {
        return cloneSeed();
      }
      if (!Array.isArray(parsed.changelog)) parsed.changelog = JSON.parse(JSON.stringify(SEED.changelog));
      if (!Array.isArray(parsed.upvotedTickets)) parsed.upvotedTickets = [];
      return parsed;
    } catch (e) {
      return cloneSeed();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
    } catch (e) {
      showToast('Penyimpanan browser penuh. Coba hapus foto berukuran besar atau reset data.', 'warning');
    }
  }

  const state = {
    route: 'beranda',
    year: 2026,
    role: 'warga', // 'warga' | 'admin'
    budgetTab: 'resmi', // 'resmi' | 'opd' | 'rpjmd'
    budgetFilters: { sektor: 'Semua', q: '', sortBy: 'pagu', sortDir: 'desc' },
    monitorFilters: { kecamatan: 'Semua', status: 'Semua', opdId: 'Semua', q: '', view: 'grid' },
    reportTab: 'kirim', // 'kirim' | 'lacak'
    reportFilters: { status: 'Semua', kecamatan: 'Semua', q: '' },
    prefillReport: null,
    draftPhotoData: null,
    adminTab: 'laporan', // 'laporan' | 'proyek' | 'changelog'
    data: loadState()
  };

  let activeCharts = [];
  let drawerChart = null;

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fmtRp(val) {
    const n = Number(val) || 0;
    const abs = Math.abs(Math.round(n));
    const formatted = abs.toLocaleString('id-ID');
    return n < 0 ? '-Rp ' + formatted : 'Rp ' + formatted;
  }

  function fmtRpShort(val) {
    const n = Number(val) || 0;
    const neg = n < 0 ? '-' : '';
    const abs = Math.abs(n);
    if (abs >= 1e12) return neg + 'Rp ' + (abs / 1e12).toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' T';
    if (abs >= 1e9) return neg + 'Rp ' + (abs / 1e9).toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' M';
    if (abs >= 1e6) return neg + 'Rp ' + (abs / 1e6).toLocaleString('id-ID', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' jt';
    return neg + 'Rp ' + abs.toLocaleString('id-ID');
  }

  function fmtPct(val, dec = 1) {
    return (Number(val) || 0).toLocaleString('id-ID', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + '%';
  }

  function fmtNum(val) {
    return (Number(val) || 0).toLocaleString('id-ID');
  }

  function todayId() {
    return new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  function getOpdById(id) {
    return SEED.opd.find((o) => o.id === id) || null;
  }

  function getOpdYearData(opd, year) {
    const d = year === 2025 ? opd.p2025 : opd.p2026;
    const pagu = d.operasi + d.modal + d.btt;
    const realisasi = Math.round(pagu * (d.realisasiPct / 100));
    return { ...d, pagu, realisasi };
  }

  function getStatusBadge(status) {
    switch (status) {
      case 'Selesai':
        return '<span class="badge badge-success"><i data-lucide="check-circle-2" class="w-3 h-3"></i>Selesai</span>';
      case 'Dalam Pengerjaan':
      case 'Diproses':
        return '<span class="badge badge-warning"><i data-lucide="clock" class="w-3 h-3"></i>' + escapeHtml(status) + '</span>';
      case 'Perlu Evaluasi':
        return '<span class="badge badge-danger"><i data-lucide="alert-triangle" class="w-3 h-3"></i>Perlu Evaluasi</span>';
      case 'Perencanaan':
      case 'Diverifikasi':
        return '<span class="badge badge-info"><i data-lucide="info" class="w-3 h-3"></i>' + escapeHtml(status) + '</span>';
      default:
        return '<span class="badge badge-neutral"><i data-lucide="hourglass" class="w-3 h-3"></i>' + escapeHtml(status) + '</span>';
    }
  }

  function getDeviasi(p) {
    return (Number(p.keuangan) || 0) - (Number(p.fisik) || 0);
  }

  function getBarColor(pct, isDanger) {
    if (isDanger) return '#DC2626';
    if (pct >= 85) return '#059669';
    if (pct >= 65) return '#1E6091';
    if (pct >= 40) return '#D97706';
    return '#64748B';
  }

  function computeHash(str) {
    let h1 = 0xdeadbeef ^ str.length;
    let h2 = 0x41c6ce57 ^ str.length;
    for (let i = 0; i < str.length; i++) {
      const ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0') + 'c1e90n26';
  }

  function makeQrSvg(seedText, size = 76) {
    const n = 13;
    const h = computeHash(String(seedText));
    let seed = parseInt(h.slice(0, 8), 16) || 1234567;
    function rand() {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    }
    const grid = Array.from({ length: n }, () => Array(n).fill(false));
    function finder(ox, oy) {
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
          const border = r === 0 || r === 4 || c === 0 || c === 4;
          const center = r === 2 && c === 2;
          grid[oy + r][ox + c] = border || center;
        }
      }
    }
    finder(0, 0);
    finder(n - 5, 0);
    finder(0, n - 5);
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const inTL = r < 6 && c < 6;
        const inTR = r < 6 && c >= n - 6;
        const inBL = r >= n - 6 && c < 6;
        if (!inTL && !inTR && !inBL) {
          grid[r][c] = rand() > 0.46;
        }
      }
    }
    let rects = '';
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (grid[r][c]) {
          rects += '<rect x="' + c + '" y="' + r + '" width="1" height="1" fill="#0B3B5C"/>';
        }
      }
    }
    return '<svg width="' + size + '" height="' + size + '" viewBox="-1 -1 ' + (n + 2) + ' ' + (n + 2) +
      '" xmlns="http://www.w3.org/2000/svg" class="shrink-0 bg-white border border-slate-300 rounded-lg" aria-label="QR Code Verifikasi Simulasi">' +
      '<rect x="-1" y="-1" width="' + (n + 2) + '" height="' + (n + 2) + '" fill="#FFFFFF"/>' +
      rects + '</svg>';
  }

  function makeSectorIllustration(sektor) {
    const palettes = {
      'Infrastruktur & PU': ['#0B3B5C', '#1E6091', '#FCD34D', 'Jalan, Drainase & Air Minum'],
      'Pendidikan': ['#0B3B5C', '#0284C7', '#34D399', 'Beasiswa & Sarana Sekolah'],
      'Kesehatan': ['#075985', '#059669', '#FCD34D', 'RSUD, Puskesmas & Alkes'],
      'Perumahan & RTH': ['#065F46', '#10B981', '#FBBF24', 'RTH Kelurahan & PSU'],
      'Perhubungan': ['#0B3B5C', '#D97706', '#93C5FD', 'PJU Pintar & Lalin Kota'],
      'Lingkungan Hidup': ['#065F46', '#059669', '#67E8F9', 'TPS 3R & Sensor Udara'],
      'Sosial & Kesra': ['#1E3A8A', '#0284C7', '#FCD34D', 'Perlindungan Sosial Warga'],
      'Ekonomi & Naker': ['#0B3B5C', '#D97706', '#FDE68A', 'Vokasi Industri & UMK'],
      'Tata Kelola & SPBE': ['#072A42', '#1E6091', '#38BDF8', 'Satu Data & Portal SPBE']
    };
    const [c1, c2, acc, label] = palettes[sektor] || ['#0B3B5C', '#1E6091', '#FCD34D', 'Program Pembangunan'];
    return '<svg viewBox="0 0 600 130" class="w-full h-32 rounded-xl border border-slate-200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi skematik sektor ' + escapeHtml(sektor) + '">' +
      '<defs><linearGradient id="g_' + escapeHtml(sektor.replace(/\W/g, '')) + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="' + c1 + '"/><stop offset="100%" stop-color="' + c2 + '"/></linearGradient></defs>' +
      '<rect width="600" height="130" fill="url(#g_' + escapeHtml(sektor.replace(/\W/g, '')) + ')"/>' +
      '<circle cx="520" cy="24" r="78" fill="#FFFFFF" fill-opacity="0.08"/>' +
      '<rect x="400" y="70" width="22" height="60" rx="3" fill="#FFFFFF" fill-opacity="0.2"/>' +
      '<rect x="430" y="50" width="24" height="80" rx="3" fill="' + acc + '" fill-opacity="0.85"/>' +
      '<rect x="462" y="34" width="24" height="96" rx="3" fill="#FFFFFF" fill-opacity="0.32"/>' +
      '<rect x="494" y="60" width="22" height="70" rx="3" fill="#FFFFFF" fill-opacity="0.2"/>' +
      '<path d="M360 112 L560 112" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="2" stroke-linecap="round"/>' +
      '<text x="26" y="48" fill="#E0F2FE" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" letter-spacing="1.2">ILUSTRASI SKEMATIK • ' + escapeHtml(sektor.toUpperCase()) + '</text>' +
      '<text x="26" y="76" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif" font-size="20" font-weight="800">' + escapeHtml(label) + '</text>' +
      '<text x="26" y="100" fill="#E0F2FE" font-family="JetBrains Mono, monospace" font-size="11">KOTA CILEGON • KODE BPS 3672</text>' +
      '</svg>';
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      try { window.lucide.createIcons(); } catch (e) {}
    }
  }

  function destroyCharts() {
    activeCharts.forEach((c) => { try { c.destroy(); } catch (e) {} });
    activeCharts = [];
  }

  function destroyDrawerChart() {
    if (drawerChart) {
      try { drawerChart.destroy(); } catch (e) {}
      drawerChart = null;
    }
  }

  function showToast(msg, type = 'info') {
    const wrap = document.getElementById('toast-container');
    if (!wrap) return;
    const el = document.createElement('div');
    const cls = type === 'success' ? 'is-success' : type === 'warning' ? 'is-warning' : type === 'error' ? 'is-error' : '';
    el.className = 'toast-item ' + cls;
    el.innerHTML = '<span>' + escapeHtml(msg) + '</span>';
    wrap.appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; el.style.transform = 'translateY(8px)'; setTimeout(() => el.remove(), 220); }, 3200);
  }

  function updateNavBadges() {
    const elP = document.getElementById('nav-count-projects');
    const elR = document.getElementById('nav-count-reports');
    const elPend = document.getElementById('nav-count-pending');
    if (elP) elP.textContent = String(state.data.projects.length);
    if (elR) elR.textContent = String(state.data.reports.length);
    const pending = state.data.reports.filter((r) => r.status === 'Menunggu Verifikasi').length;
    if (elPend) {
      elPend.textContent = String(pending);
      elPend.style.display = pending > 0 ? '' : 'none';
    }
  }

  /* ------------------------------------------------------------------------
     Modal, Slide-Over Drawer & Print Engine
     ------------------------------------------------------------------------ */
  function openModal({ kicker = 'Detail', title = '', bodyHtml = '', footerHtml = '', maxWidth = '780px' }) {
    const bd = document.getElementById('modal-backdrop');
    const dlg = document.getElementById('modal-dialog');
    dlg.style.maxWidth = maxWidth;
    document.getElementById('modal-kicker').textContent = kicker;
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = bodyHtml;
    document.getElementById('modal-footer').innerHTML = footerHtml || '<button type="button" class="btn btn-outline btn-sm" data-close-modal>Tutup</button>';
    bd.classList.add('is-open');
    bd.setAttribute('aria-hidden', 'false');
    bd.querySelectorAll('[data-close-modal]').forEach((b) => b.addEventListener('click', closeModal));
    refreshIcons();
  }

  function closeModal() {
    const bd = document.getElementById('modal-backdrop');
    bd.classList.remove('is-open');
    bd.setAttribute('aria-hidden', 'true');
  }

  function openDrawer({ kicker = 'Rincian', title = '', bodyHtml = '', footerHtml = '' }) {
    const bd = document.getElementById('drawer-backdrop');
    document.getElementById('drawer-kicker').textContent = kicker;
    document.getElementById('drawer-title').textContent = title;
    document.getElementById('drawer-body').innerHTML = bodyHtml;
    document.getElementById('drawer-footer').innerHTML = footerHtml || '<button type="button" class="btn btn-outline btn-sm" data-close-drawer>Tutup</button>';
    bd.classList.add('is-open');
    bd.setAttribute('aria-hidden', 'false');
    bd.querySelectorAll('[data-close-drawer]').forEach((b) => b.addEventListener('click', closeDrawer));
    refreshIcons();
  }

  function closeDrawer() {
    destroyDrawerChart();
    const bd = document.getElementById('drawer-backdrop');
    bd.classList.remove('is-open');
    bd.setAttribute('aria-hidden', 'true');
  }

  function triggerPrintSheet(htmlContent) {
    const sheet = document.getElementById('print-sheet');
    sheet.innerHTML = '<div class="doc-preview-sheet">' + htmlContent + '</div>';
    window.print();
  }

  function openPrintPreview({ docTitle, docNumber, sourceLabel, metaPairs, tableHtml, notesHtml = '', hashSeed }) {
    const hash = computeHash(hashSeed || docNumber + '|' + Date.now());
    const qr = makeQrSvg(docNumber + '|' + hash, 72);
    const metaGrid = metaPairs.map((p) => '<div><span style="color:#64748B;">' + escapeHtml(p[0]) + ':</span> <strong>' + escapeHtml(p[1]) + '</strong></div>').join('');
    const content =
      '<div class="print-header">' +
        '<div>' +
          '<div style="font-size:11px;font-weight:700;letter-spacing:0.06em;color:#1E6091;text-transform:uppercase;">PantauCilegon — Portal Transparansi &amp; Monitoring</div>' +
          '<h3 style="margin:4px 0 2px;font-size:18px;font-weight:800;color:#0B3B5C;">' + escapeHtml(docTitle) + '</h3>' +
          '<div style="font-size:11.5px;color:#475569;font-family:var(--font-mono);">Nomor: ' + escapeHtml(docNumber) + '</div>' +
        '</div>' +
        '<div style="text-align:right;">' +
          '<span style="display:inline-block;padding:3px 10px;border-radius:999px;font-size:10.5px;font-weight:700;background:#EBF3F8;color:#0B3B5C;border:1px solid #CBD5E1;">' + escapeHtml(sourceLabel) + '</span>' +
          '<div style="font-size:10.5px;color:#64748B;margin-top:4px;">Dicetak: ' + escapeHtml(todayId()) + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="print-meta-grid">' + metaGrid + '</div>' +
      tableHtml +
      notesHtml +
      '<div class="digisign-box">' + qr +
        '<div style="font-size:11.5px;line-height:1.45;">' +
          '<div style="font-weight:800;color:#0B3B5C;">Stempel Verifikasi Elektronik (Simulasi Akademik)</div>' +
          '<div style="color:#475569;margin-top:2px;">Kode QR &amp; hash di bawah hanya untuk simulasi tampilan tanda tangan elektronik pada tugas akademik Ilmu Pemerintahan (bukan sertifikat BSrE resmi).</div>' +
          '<div style="font-family:var(--font-mono);font-size:10.5px;color:#1E6091;margin-top:4px;">SHA-SIM: ' + escapeHtml(hash) + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="print-watermark">Dokumen dihasilkan oleh prototipe PantauCilegon v2.0.0 — Bukan dokumen resmi Pemerintah Kota Cilegon kecuali bagian angka makro yang merujuk Perda 8/2025 &amp; Perda 7/2021.</div>';

    openModal({
      kicker: 'Pratinjau Cetak / Simpan PDF',
      title: docTitle,
      maxWidth: '860px',
      bodyHtml: '<div class="doc-preview-sheet border border-slate-200 rounded-xl p-4 sm:p-6 bg-white">' + content + '</div>',
      footerHtml:
        '<button type="button" class="btn btn-outline btn-sm" data-close-modal>Tutup</button>' +
        '<button type="button" class="btn btn-primary btn-sm" id="btn-do-print"><i data-lucide="printer" class="w-4 h-4"></i>Cetak / Simpan PDF</button>'
    });
    const printBtn = document.getElementById('btn-do-print');
    if (printBtn) {
      printBtn.addEventListener('click', () => triggerPrintSheet(content));
    }
  }

  /* ------------------------------------------------------------------------
     Shared Source Disclaimer Strip
     ------------------------------------------------------------------------ */
  function sourceStripHtml() {
    return '<div class="source-strip">' +
      '<span class="font-bold text-slate-700 mr-1">Transparansi Sumber Data:</span>' +
      '<span class="badge badge-official">Resmi • Perda 8/2025 (APBD 2026)</span>' +
      '<span class="badge badge-rpjmd">Resmi • RPJMD 2021–2026</span>' +
      '<span class="badge badge-sim">Simulasi • Rincian OPD, Proyek &amp; Aduan</span>' +
    '</div>';
  }

  /* ------------------------------------------------------------------------
     Topbar Meta & Routing
     ------------------------------------------------------------------------ */
  const ROUTE_META = {
    beranda: { title: 'Beranda Ringkasan', subtitle: 'APBD resmi Kota Cilegon TA 2026 (Perda 8/2025), indikator RPJMD & pemantauan program' },
    anggaran: { title: 'Transparansi Anggaran', subtitle: 'Lampiran I resmi APBD 2026, simulasi terkalibrasi 10 OPD & target RPJMD 2021–2026' },
    monitoring: { title: 'Monitoring Program & Proyek', subtitle: 'Peta grid 8 kecamatan, capaian fisik vs keuangan & deteksi deviasi otomatis' },
    aspirasi: { title: 'Aspirasi & Pengaduan Warga', subtitle: 'Kanal pelaporan terhubung 8 kecamatan & 43 kelurahan resmi Kota Cilegon' },
    dokumen: { title: 'Dokumen Publik & Changelog', subtitle: 'Arsip sumber hukum resmi, catatan rekonsiliasi akademik & riwayat versi prototipe' },
    tentang: { title: 'Tentang, Panduan & FAQ', subtitle: 'Profil wilayah Kota Cilegon (BPS 3672), metodologi data & panduan penggunaan' },
    admin: { title: 'Panel Admin (Simulasi)', subtitle: 'Kelola verifikasi aduan, perbarui progres proyek & tambah catatan changelog' }
  };

  function navigate(route) {
    let target = (route || 'beranda').replace(/^#/, '');
    if (!ROUTE_META[target]) target = 'beranda';
    if (target === 'admin' && state.role !== 'admin') {
      state.role = 'warga';
      showToast('Aktifkan Mode Admin (Simulasi) di pojok kanan atas untuk membuka Panel Admin.', 'warning');
      target = 'beranda';
    }
    state.route = target;
    if (window.location.hash !== '#' + target) {
      history.replaceState(null, '', '#' + target);
    }
    // Mobile sidebar close
    document.getElementById('app-sidebar').classList.remove('is-open');
    document.getElementById('sidebar-backdrop').classList.remove('is-open');
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function syncHeaderUI() {
    const meta = ROUTE_META[state.route] || ROUTE_META.beranda;
    document.getElementById('topbar-title').textContent = meta.title;
    document.getElementById('topbar-subtitle').textContent = meta.subtitle;

    document.querySelectorAll('[data-nav]').forEach((el) => {
      el.classList.toggle('is-active', el.getAttribute('data-nav') === state.route);
    });

    const isAdmin = state.role === 'admin';
    document.getElementById('sidebar-admin-section').classList.toggle('hidden', !isAdmin);
    document.getElementById('admin-active-banner').classList.toggle('hidden', !isAdmin);

    const wBtn = document.getElementById('role-warga-btn');
    const aBtn = document.getElementById('role-admin-btn');
    wBtn.classList.toggle('is-active', !isAdmin);
    wBtn.setAttribute('aria-pressed', String(!isAdmin));
    aBtn.classList.toggle('is-active', isAdmin);
    aBtn.classList.toggle('is-admin', isAdmin);
    aBtn.setAttribute('aria-pressed', String(isAdmin));

    const ySel = document.getElementById('global-year-select');
    if (ySel) ySel.value = String(state.year);

    updateNavBadges();
  }

  /* ------------------------------------------------------------------------
     VIEW 1: BERANDA
     ------------------------------------------------------------------------ */
  function renderBeranda(container) {
    const t = SEED.officialApbd2026.totals;
    const is2026 = state.year === 2026;
    const rpjmd2025 = SEED.rpjmdHistory.proyeksiPendapatan2021_2026.find((x) => x.tahun === 2025);
    const rpjmd2026 = SEED.rpjmdHistory.proyeksiPendapatan2021_2026.find((x) => x.tahun === 2026);

    const opdTotals = SEED.opd.reduce((acc, o) => {
      const yd = getOpdYearData(o, state.year);
      acc.pagu += yd.pagu;
      acc.realisasi += yd.realisasi;
      return acc;
    }, { pagu: 0, realisasi: 0 });
    const avgSerapan = (opdTotals.realisasi / opdTotals.pagu) * 100;

    const proyekEvaluasi = state.data.projects.filter((p) => getDeviasi(p) >= 12 || p.status === 'Perlu Evaluasi').length;
    const priorityProjects = [
      state.data.projects.find((p) => p.id === 'PRJ-2026-001'),
      state.data.projects.find((p) => p.id === 'PRJ-2026-004'),
      state.data.projects.find((p) => p.id === 'PRJ-2026-006')
    ].filter(Boolean);
    const latestReports = state.data.reports.slice(0, 3);

    const padPct2026 = (t.pad / t.pendapatan) * 100;
    const modalPct2026 = (t.belanjaModal / t.belanja) * 100;
    const diffPendapatan = t.pendapatan - rpjmd2026.pendapatan;
    const diffPad = t.pad - rpjmd2026.pad;
    const diffTransfer = t.transfer - rpjmd2026.transfer;

    container.innerHTML =
      '<div class="view-panel space-y-6">' +
        // Hero Banner
        '<section class="hero-civic p-6 sm:p-8">' +
          '<svg class="hero-pattern" viewBox="0 0 340 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
            '<rect x="20" y="130" width="38" height="90" rx="4" fill="#FFFFFF"/><rect x="74" y="88" width="42" height="132" rx="4" fill="#FCD34D"/>' +
            '<rect x="132" y="110" width="38" height="110" rx="4" fill="#FFFFFF"/><rect x="186" y="60" width="46" height="160" rx="4" fill="#FFFFFF"/>' +
            '<rect x="248" y="28" width="50" height="192" rx="4" fill="#38BDF8"/>' +
          '</svg>' +
          '<div class="relative z-10 max-w-3xl">' +
            '<div class="flex flex-wrap items-center gap-2 mb-3">' +
              '<span class="badge bg-white/15 text-white border-white/30">APBD TA ' + state.year + '</span>' +
              '<span class="badge badge-warning">' + (is2026 ? 'Perda No. 8 Tahun 2025 + Simulasi OPD' : 'Proyeksi RPJMD 2025 + Simulasi') + '</span>' +
            '</div>' +
            '<h1 class="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">Pantau Anggaran &amp; Pembangunan Kota Cilegon</h1>' +
            '<p class="mt-2.5 text-sm sm:text-base text-sky-100/95 leading-relaxed">' +
              'Selaras visi RPJMD 2021–2026: <em>&ldquo;Terwujudnya Cilegon Baru, Modern dan Bermartabat&rdquo;</em>. Telusuri APBD resmi, pantau 16 proyek lintas 8 kecamatan, dan kawal aspirasi warga secara transparan.' +
            '</p>' +
            '<div class="mt-5 flex flex-wrap items-center gap-2.5">' +
              '<button type="button" class="btn btn-hero-primary btn-sm" data-goto="anggaran"><i data-lucide="landmark" class="w-4 h-4"></i>Bedah APBD 2026</button>' +
              '<button type="button" class="btn btn-hero-outline btn-sm" data-goto="monitoring"><i data-lucide="map-pin" class="w-4 h-4"></i>Monitoring 8 Kecamatan</button>' +
              '<button type="button" class="btn btn-hero-outline btn-sm" data-goto="aspirasi"><i data-lucide="send" class="w-4 h-4"></i>Kirim Aspirasi</button>' +
            '</div>' +
          '</div>' +
        '</section>' +

        sourceStripHtml() +

        // 4 KPI Cards
        '<section class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">' +
          '<article class="civic-card p-5">' +
            '<div class="flex items-start justify-between gap-2">' +
              '<div><div class="text-xs font-semibold text-slate-500">' + (is2026 ? 'Pendapatan Daerah (Resmi)' : 'Proyeksi Pendapatan RPJMD') + '</div>' +
              '<div class="mt-1.5 text-2xl font-extrabold font-mono-num text-slate-900">' + fmtRpShort(is2026 ? t.pendapatan : rpjmd2025.pendapatan) + '</div></div>' +
              '<div class="kpi-icon-box" style="background:#EBF3F8;color:#0B3B5C;"><i data-lucide="wallet" class="w-5 h-5"></i></div>' +
            '</div>' +
            '<div class="mt-2.5 flex items-center justify-between text-[11.5px]">' +
              '<span class="text-slate-600">PAD: <strong class="font-mono-num">' + fmtRpShort(is2026 ? t.pad : rpjmd2025.pad) + '</strong></span>' +
              '<span class="badge badge-official">' + fmtPct(is2026 ? padPct2026 : (rpjmd2025.pad / rpjmd2025.pendapatan) * 100) + '</span>' +
            '</div>' +
            '<div class="mt-2 text-[11px] text-slate-500">' + (is2026 ? 'Sumber: Perda 8/2025 Lamp. I' : 'Sumber: RPJMD Tabel III-11') + '</div>' +
          '</article>' +

          '<article class="civic-card p-5">' +
            '<div class="flex items-start justify-between gap-2">' +
              '<div><div class="text-xs font-semibold text-slate-500">' + (is2026 ? 'Total Belanja Daerah (Resmi)' : 'Total Pagu Simulasi 2025') + '</div>' +
              '<div class="mt-1.5 text-2xl font-extrabold font-mono-num text-slate-900">' + fmtRpShort(is2026 ? t.belanja : opdTotals.pagu) + '</div></div>' +
              '<div class="kpi-icon-box" style="background:#D1FAE5;color:#065F46;"><i data-lucide="trending-up" class="w-5 h-5"></i></div>' +
            '</div>' +
            '<div class="mt-2.5 progress-track progress-track-sm"><div class="progress-fill" style="width:' + avgSerapan.toFixed(1) + '%;background:#059669;"></div></div>' +
            '<div class="mt-1.5 flex items-center justify-between text-[11px] text-slate-500">' +
              '<span>Serapan (Sim.): <strong class="font-mono-num text-slate-800">' + fmtPct(avgSerapan) + '</strong></span>' +
              '<span class="font-mono-num">' + fmtRpShort(opdTotals.realisasi) + '</span>' +
            '</div>' +
          '</article>' +

          '<article class="civic-card p-5">' +
            '<div class="flex items-start justify-between gap-2">' +
              '<div><div class="text-xs font-semibold text-slate-500">' + (is2026 ? 'Belanja Modal (Resmi)' : 'Belanja Modal (Simulasi)') + '</div>' +
              '<div class="mt-1.5 text-2xl font-extrabold font-mono-num text-slate-900">' + fmtRpShort(is2026 ? t.belanjaModal : SEED.opd.reduce((s, o) => s + o.p2025.modal, 0)) + '</div></div>' +
              '<div class="kpi-icon-box" style="background:#E0F2FE;color:#075985;"><i data-lucide="building-2" class="w-5 h-5"></i></div>' +
            '</div>' +
            '<div class="mt-2.5 flex items-center justify-between text-[11.5px]">' +
              '<span class="text-slate-600">Porsi dr Total Belanja</span>' +
              '<span class="badge badge-info font-mono-num">' + fmtPct(is2026 ? modalPct2026 : (SEED.opd.reduce((s, o) => s + o.p2025.modal, 0) / opdTotals.pagu) * 100) + '</span>' +
            '</div>' +
            '<div class="mt-2 text-[11px] text-slate-500">' + (is2026 ? 'Operasi: Rp 1,81 T (90,4%)' : 'Defisit/Pembiayaan: Simulasi') + '</div>' +
          '</article>' +

          '<article class="civic-card p-5">' +
            '<div class="flex items-start justify-between gap-2">' +
              '<div><div class="text-xs font-semibold text-slate-500">Program Dipantau &amp; Aduan</div>' +
              '<div class="mt-1.5 text-2xl font-extrabold font-mono-num text-slate-900">' + state.data.projects.length + ' Proyek</div></div>' +
              '<div class="kpi-icon-box" style="background:#FEF3C7;color:#92400E;"><i data-lucide="alert-triangle" class="w-5 h-5"></i></div>' +
            '</div>' +
            '<div class="mt-2.5 flex flex-wrap items-center gap-1.5 text-[11px]">' +
              '<span class="badge badge-danger">' + proyekEvaluasi + ' Perlu Evaluasi</span>' +
              '<span class="badge badge-neutral">' + state.data.reports.length + ' Tiket Warga</span>' +
            '</div>' +
            '<div class="mt-2 text-[11px] text-slate-500">Tersebar di 8 kecamatan / 43 kelurahan</div>' +
          '</article>' +
        '</section>' +

        // Two Interactive Charts
        '<section class="grid grid-cols-1 lg:grid-cols-12 gap-5">' +
          '<div class="civic-card p-5 lg:col-span-8">' +
            '<div class="flex flex-wrap items-start justify-between gap-2 mb-4">' +
              '<div>' +
                '<div class="flex items-center gap-2"><h2 class="text-base font-extrabold text-slate-900">Pagu vs Realisasi per OPD (TA ' + state.year + ')</h2><span class="badge badge-sim">Simulasi Terkalibrasi</span></div>' +
                '<p class="text-xs text-slate-500 mt-0.5">Skala miliar Rupiah; total 10 OPD TA 2026 tepat sama dengan Belanja Daerah resmi Rp 2,00 T (Setda &amp; Lainnya terpisah agar skala OPD teknis terbaca).</p>' +
              '</div>' +
              '<button type="button" class="btn btn-outline btn-sm" data-goto="anggaran">Detail OPD</button>' +
            '</div>' +
            '<div class="chart-box"><canvas id="chart-beranda-opd"></canvas></div>' +
          '</div>' +
          '<div class="civic-card p-5 lg:col-span-4 flex flex-col">' +
            '<div class="mb-3">' +
              '<div class="flex items-center gap-2"><h2 class="text-base font-extrabold text-slate-900">Komposisi Belanja 2026</h2><span class="badge badge-official">Resmi</span></div>' +
              '<p class="text-xs text-slate-500 mt-0.5">Berdasarkan Perda No. 8 Tahun 2025 Lampiran I (Rp 2,00 T).</p>' +
            '</div>' +
            '<div class="chart-box-sm flex-1"><canvas id="chart-beranda-belanja"></canvas></div>' +
            '<div class="mt-3 pt-3 border-t border-slate-100 space-y-1 text-[11.5px] text-slate-600">' +
              '<div class="flex justify-between"><span>Defisit APBD 2026</span><strong class="font-mono-num text-red-700">' + fmtRpShort(t.surplusDefisit) + '</strong></div>' +
              '<div class="flex justify-between"><span>Ditutup SiLPA Netto</span><strong class="font-mono-num text-emerald-700">' + fmtRpShort(t.pembiayaanNetto) + '</strong></div>' +
              '<div class="flex justify-between"><span>SILPA Tahun Berkenaan</span><strong class="font-mono-num text-slate-900">Rp 0</strong></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        // Official RPJMD 2026 Projection vs Actual APBD 2026 Insight Card
        '<section class="civic-card p-5 sm:p-6">' +
          '<div class="flex flex-wrap items-center justify-between gap-2 mb-4">' +
            '<div>' +
              '<div class="flex flex-wrap items-center gap-2">' +
                '<h2 class="text-base sm:text-lg font-extrabold text-slate-900">Analisis Kebijakan: Proyeksi RPJMD 2026 vs Penetapan APBD 2026</h2>' +
                '<span class="badge badge-official">Perbandingan Data Resmi</span>' +
              '</div>' +
              '<p class="text-xs text-slate-600 mt-1">Membandingkan proyeksi Tabel III-11 RPJMD (Perda 7/2021) terhadap penetapan riil APBD TA 2026 (Perda 8/2025).</p>' +
            '</div>' +
            '<button type="button" class="btn btn-outline btn-sm" id="btn-goto-rpjmd">Lihat Proyeksi &amp; IKU/IKD</button>' +
          '</div>' +
          '<div class="grid grid-cols-1 md:grid-cols-3 gap-4">' +
            '<div class="p-4 rounded-xl bg-slate-50 border border-slate-200">' +
              '<div class="text-xs font-semibold text-slate-500">Total Pendapatan 2026</div>' +
              '<div class="mt-1 flex items-baseline justify-between gap-2">' +
                '<span class="font-mono-num text-lg font-extrabold text-slate-900">' + fmtRpShort(t.pendapatan) + '</span>' +
                '<span class="badge badge-danger font-mono-num">' + fmtRpShort(diffPendapatan) + ' (' + ((diffPendapatan / rpjmd2026.pendapatan) * 100).toFixed(1).replace('.', ',') + '%)</span>' +
              '</div>' +
              '<div class="text-[11px] text-slate-500 mt-1">vs Proyeksi RPJMD ' + fmtRpShort(rpjmd2026.pendapatan) + '</div>' +
            '</div>' +
            '<div class="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200">' +
              '<div class="text-xs font-semibold text-emerald-900">PAD 2026 (Kemandirian Fiskal)</div>' +
              '<div class="mt-1 flex items-baseline justify-between gap-2">' +
                '<span class="font-mono-num text-lg font-extrabold text-emerald-950">' + fmtRpShort(t.pad) + '</span>' +
                '<span class="badge badge-success font-mono-num">+' + fmtRpShort(diffPad) + ' (+' + ((diffPad / rpjmd2026.pad) * 100).toFixed(1).replace('.', ',') + '%)</span>' +
              '</div>' +
              '<div class="text-[11px] text-emerald-800 mt-1">Melampaui proyeksi RPJMD ' + fmtRpShort(rpjmd2026.pad) + '</div>' +
            '</div>' +
            '<div class="p-4 rounded-xl bg-amber-50/70 border border-amber-200">' +
              '<div class="text-xs font-semibold text-amber-900">Pendapatan Transfer 2026</div>' +
              '<div class="mt-1 flex items-baseline justify-between gap-2">' +
                '<span class="font-mono-num text-lg font-extrabold text-amber-950">' + fmtRpShort(t.transfer) + '</span>' +
                '<span class="badge badge-warning font-mono-num">' + fmtRpShort(diffTransfer) + ' (' + ((diffTransfer / rpjmd2026.transfer) * 100).toFixed(1).replace('.', ',') + '%)</span>' +
              '</div>' +
              '<div class="text-[11px] text-amber-800 mt-1">vs Proyeksi RPJMD ' + fmtRpShort(rpjmd2026.transfer) + '</div>' +
            '</div>' +
          '</div>' +
          '<p class="mt-3 text-xs text-slate-600 leading-relaxed">' +
            '<strong>Temuan Utama:</strong> Rasio PAD terhadap pendapatan pada APBD 2026 mencapai <strong class="font-mono-num">53,2%</strong> (jauh melampaui target minimal IKD RPJMD sebesar 38%), sehingga Kota Cilegon semakin mandiri secara fiskal meski alokasi dana transfer turun signifikan dibandingkan proyeksi tahun 2021.' +
          '</p>' +
        '</section>' +

        // Priority Projects & Latest Reports
        '<section class="grid grid-cols-1 lg:grid-cols-12 gap-5">' +
          '<div class="lg:col-span-7 space-y-3">' +
            '<div class="flex items-center justify-between">' +
              '<div class="flex items-center gap-2"><h2 class="text-base font-extrabold text-slate-900">Sorotan Program Prioritas</h2><span class="badge badge-sim">Simulasi</span></div>' +
              '<button type="button" class="btn btn-ghost btn-sm" data-goto="monitoring">Semua 16 Proyek →</button>' +
            '</div>' +
            '<div class="space-y-3">' +
              priorityProjects.map((p) => {
                const dev = getDeviasi(p);
                const hasDev = dev >= 12;
                return '<article class="civic-card civic-card-hover p-4 cursor-pointer" data-open-project="' + escapeHtml(p.id) + '">' +
                  '<div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">' +
                    '<div class="flex items-center gap-2">' +
                      '<span class="font-mono-num text-[11px] font-bold text-slate-500">' + escapeHtml(p.id) + '</span>' +
                      '<span class="badge badge-navy">' + escapeHtml(p.kecamatan) + '</span>' +
                    '</div>' +
                    '<div class="flex items-center gap-1.5">' +
                      (hasDev ? '<span class="badge badge-danger">Deviasi +' + dev + '%</span>' : '') +
                      getStatusBadge(p.status) +
                    '</div>' +
                  '</div>' +
                  '<h3 class="text-sm font-bold text-slate-900">' + escapeHtml(p.nama) + '</h3>' +
                  '<div class="mt-2.5 grid grid-cols-2 gap-3 text-[11px]">' +
                    '<div><div class="flex justify-between mb-1"><span>Fisik</span><strong class="font-mono-num">' + p.fisik + '%</strong></div>' +
                    '<div class="progress-track progress-track-sm"><div class="progress-fill" style="width:' + p.fisik + '%;background:' + getBarColor(p.fisik, hasDev) + ';"></div></div></div>' +
                    '<div><div class="flex justify-between mb-1"><span>Keuangan</span><strong class="font-mono-num">' + p.keuangan + '%</strong></div>' +
                    '<div class="progress-track progress-track-sm"><div class="progress-fill" style="width:' + p.keuangan + '%;background:#1E6091;"></div></div></div>' +
                  '</div>' +
                '</article>';
              }).join('') +
            '</div>' +
          '</div>' +

          '<div class="lg:col-span-5 space-y-3">' +
            '<div class="flex items-center justify-between">' +
              '<div class="flex items-center gap-2"><h2 class="text-base font-extrabold text-slate-900">Laporan Warga Terbaru</h2><span class="badge badge-sim">Simulasi</span></div>' +
              '<button type="button" class="btn btn-ghost btn-sm" data-goto="aspirasi">Buka Kanal →</button>' +
            '</div>' +
            '<div class="civic-card divide-y divide-slate-200">' +
              latestReports.map((r) =>
                '<div class="p-4 hover:bg-slate-50 cursor-pointer transition-colors" data-open-report="' + escapeHtml(r.tiket) + '">' +
                  '<div class="flex items-center justify-between gap-2 mb-1">' +
                    '<span class="font-mono-num text-[11px] font-bold text-slate-500">' + escapeHtml(r.tiket) + '</span>' +
                    getStatusBadge(r.status) +
                  '</div>' +
                  '<div class="text-sm font-bold text-slate-900 line-clamp-2">' + escapeHtml(r.judul) + '</div>' +
                  '<div class="mt-1.5 flex items-center justify-between text-[11px] text-slate-500">' +
                    '<span>Kec. ' + escapeHtml(r.kecamatan) + ' • ' + escapeHtml(r.kelurahan) + '</span>' +
                    '<span class="font-mono-num">👍 ' + r.dukungan + '</span>' +
                  '</div>' +
                '</div>'
              ).join('') +
            '</div>' +
          '</div>' +
        '</section>' +

        // 3-Step Civic Engagement Flow
        '<section class="civic-card p-5 sm:p-6">' +
          '<h2 class="text-base font-extrabold text-slate-900 mb-4">Alur 3 Langkah Pengawasan Publik</h2>' +
          '<div class="grid grid-cols-1 md:grid-cols-3 gap-4">' +
            '<div class="flex gap-3"><div class="w-9 h-9 rounded-full bg-[#0B3B5C] text-white font-mono-num font-bold text-sm flex items-center justify-center shrink-0">1</div><div><div class="text-sm font-bold text-slate-900">Periksa Anggaran</div><p class="text-xs text-slate-600 mt-0.5">Telusuri rincian resmi APBD 2026, perbandingan RPJMD, serta simulasi serapan OPD.</p></div></div>' +
            '<div class="flex gap-3"><div class="w-9 h-9 rounded-full bg-[#1E6091] text-white font-mono-num font-bold text-sm flex items-center justify-center shrink-0">2</div><div><div class="text-sm font-bold text-slate-900">Pantau Lokasi Proyek</div><p class="text-xs text-slate-600 mt-0.5">Pilih kecamatan Anda dan cek keselarasan progres fisik terhadap pencairan keuangan.</p></div></div>' +
            '<div class="flex gap-3"><div class="w-9 h-9 rounded-full bg-[#D97706] text-white font-mono-num font-bold text-sm flex items-center justify-center shrink-0">3</div><div><div class="text-sm font-bold text-slate-900">Laporkan &amp; Lacak Tiket</div><p class="text-xs text-slate-600 mt-0.5">Kirim temuan atau aspirasi untuk memperoleh kode tiket PCG-2026-XXX yang dapat dipantau.</p></div></div>' +
          '</div>' +
        '</section>' +
      '</div>';

    // Bind actions
    container.querySelectorAll('[data-goto]').forEach((b) => b.addEventListener('click', () => navigate(b.getAttribute('data-goto'))));
    const btnRpjmd = document.getElementById('btn-goto-rpjmd');
    if (btnRpjmd) btnRpjmd.addEventListener('click', () => { state.budgetTab = 'rpjmd'; navigate('anggaran'); });
    container.querySelectorAll('[data-open-project]').forEach((el) => el.addEventListener('click', () => showProjectModal(el.getAttribute('data-open-project'))));
    container.querySelectorAll('[data-open-report]').forEach((el) => el.addEventListener('click', () => showReportModal(el.getAttribute('data-open-report'))));

    // Render Chart.js
    if (window.Chart) {
      const techOpds = SEED.opd.slice(0, 9); // Exclude OPD-10 consolidated so chart bars remain readable
      const labels = techOpds.map((o) => o.singkatan);
      const pagus = techOpds.map((o) => +(getOpdYearData(o, state.year).pagu / 1e9).toFixed(2));
      const realisasis = techOpds.map((o) => +(getOpdYearData(o, state.year).realisasi / 1e9).toFixed(2));

      const ctx1 = document.getElementById('chart-beranda-opd');
      if (ctx1) {
        activeCharts.push(new Chart(ctx1, {
          type: 'bar',
          data: {
            labels,
            datasets: [
              { label: 'Pagu (Miliar Rp)', data: pagus, backgroundColor: '#0B3B5C', borderRadius: 6, barPercentage: 0.85 },
              { label: 'Realisasi Sim. (Miliar Rp)', data: realisasis, backgroundColor: '#1E6091', borderRadius: 6, barPercentage: 0.85 }
            ]
          },
          options: {
            responsive: true, maintainAspectRatio: false,
            plugins: {
              legend: { position: 'top', labels: { font: { family: 'Plus Jakarta Sans', size: 11 }, usePointStyle: true } },
              tooltip: { callbacks: { label: (ctx) => ctx.dataset.label + ': Rp ' + ctx.parsed.y.toLocaleString('id-ID') + ' M' } }
            },
            scales: {
              y: { beginAtZero: true, grid: { color: '#E2E8F0' }, ticks: { font: { family: 'JetBrains Mono', size: 10 }, callback: (v) => v + ' M' } },
              x: { grid: { display: false }, ticks: { font: { family: 'Plus Jakarta Sans', size: 10.5 } } }
            }
          }
        }));
      }

      const ctx2 = document.getElementById('chart-beranda-belanja');
      if (ctx2) {
        activeCharts.push(new Chart(ctx2, {
          type: 'doughnut',
          data: {
            labels: ['Belanja Pegawai', 'Barang & Jasa', 'Belanja Modal', 'Hibah', 'Bansos & Subsidi', 'BTT'],
            datasets: [{
              data: [985.30, 737.95, 187.77, 76.44, 10.74, 3.65],
              backgroundColor: ['#0B3B5C', '#1E6091', '#059669', '#D97706', '#0284C7', '#DC2626'],
              borderWidth: 2, borderColor: '#FFFFFF'
            }]
          },
          options: {
            responsive: true, maintainAspectRatio: false, cutout: '58%',
            plugins: {
              legend: { position: 'bottom', labels: { font: { family: 'Plus Jakarta Sans', size: 10.5 }, boxWidth: 10, padding: 8 } },
              tooltip: { callbacks: { label: (c) => c.label + ': Rp ' + c.parsed.toLocaleString('id-ID') + ' M (' + ((c.parsed / 2001.84) * 100).toFixed(1) + '%)' } }
            }
          }
        }));
      }
    }
    refreshIcons();
  }

  /* ------------------------------------------------------------------------
     VIEW 2: TRANSPARANSI ANGGARAN
     ------------------------------------------------------------------------ */
  function renderAnggaran(container) {
    const tab = state.budgetTab;
    container.innerHTML =
      '<div class="view-panel space-y-5">' +
        '<div class="flex flex-wrap items-center justify-between gap-3">' +
          '<div class="tab-group" role="tablist" aria-label="Kategori Anggaran">' +
            '<button type="button" role="tab" aria-selected="' + (tab === 'resmi') + '" class="tab-btn ' + (tab === 'resmi' ? 'is-active' : '') + '" data-btab="resmi"><i data-lucide="file-badge" class="w-4 h-4"></i>APBD Resmi 2026</button>' +
            '<button type="button" role="tab" aria-selected="' + (tab === 'opd') + '" class="tab-btn ' + (tab === 'opd' ? 'is-active' : '') + '" data-btab="opd"><i data-lucide="building-2" class="w-4 h-4"></i>Rincian OPD (Sim.)</button>' +
            '<button type="button" role="tab" aria-selected="' + (tab === 'rpjmd') + '" class="tab-btn ' + (tab === 'rpjmd' ? 'is-active' : '') + '" data-btab="rpjmd"><i data-lucide="target" class="w-4 h-4"></i>RPJMD &amp; IKU/IKD</button>' +
          '<button type="button" role="tab" aria-selected="' + (tab === 'lra') + '" class="tab-btn ' + (tab === 'lra' ? 'is-active' : '') + '" data-btab="lra"><i data-lucide="chart-no-axes-combined" class="w-4 h-4"></i>Realisasi LRA</button>' +
          '</div>' +
          '<button type="button" class="btn btn-primary btn-sm" id="btn-print-apbd"><i data-lucide="printer" class="w-4 h-4"></i>Pratinjau &amp; Cetak PDF</button>' +
        '</div>' +
        '<div id="anggaran-subview"></div>' +
      '</div>';

    container.querySelectorAll('[data-btab]').forEach((b) => {
      b.addEventListener('click', () => {
        state.budgetTab = b.getAttribute('data-btab');
        renderAnggaran(container);
      });
    });

    document.getElementById('btn-print-apbd').addEventListener('click', () => printApbdSummary());

    const sub = document.getElementById('anggaran-subview');
    if (tab === 'resmi') renderAnggaranResmi(sub);
    else if (tab === 'opd') renderAnggaranOpd(sub);
    else if (tab === 'lra') renderLra(sub);
    else renderAnggaranRpjmd(sub);
    refreshIcons();
  }

  function renderAnggaranResmi(el) {
    const a = SEED.officialApbd2026;
    const rowsHtml = a.rows.map((r) => {
      let cls = '';
      let tdCls = '';
      if (r.level === 0) cls = 'apbd-row-group';
      else if (r.level === 1) { cls = 'apbd-row-sub'; tdCls = 'apbd-row-indent'; }
      else if (r.level === 2) tdCls = 'apbd-row-indent-2';
      else if (r.level === 3) cls = 'apbd-row-total';
      const valCls = r.jumlah < 0 ? 'text-red-300' : '';
      return '<tr class="' + cls + '">' +
        '<td class="font-mono-num text-xs font-bold whitespace-nowrap">' + escapeHtml(r.kode) + '</td>' +
        '<td class="' + tdCls + '">' + escapeHtml(r.uraian) + '</td>' +
        '<td class="text-right font-mono-num whitespace-nowrap ' + valCls + '">' + fmtRp(r.jumlah) + '</td>' +
      '</tr>';
    }).join('');

    el.innerHTML =
      '<div class="space-y-5">' +
        '<div class="audit-callout text-xs sm:text-[13px] leading-relaxed">' +
          '<div class="flex items-start gap-2.5">' +
            '<i data-lucide="scale" class="w-5 h-5 shrink-0 mt-0.5 text-amber-700"></i>' +
            '<div>' +
              '<div class="font-extrabold text-amber-950 mb-0.5">Catatan Rekonsiliasi Akademik (Batang Tubuh vs Lampiran I Perda 8/2025)</div>' +
              '<p>' + escapeHtml(a.auditNote) + '</p>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="grid grid-cols-1 lg:grid-cols-12 gap-5">' +
          '<div class="civic-card p-5 lg:col-span-6">' +
            '<div class="flex items-center gap-2 mb-3"><h3 class="text-sm font-extrabold text-slate-900">Struktur Pendapatan Daerah 2026</h3><span class="badge badge-official">Resmi</span></div>' +
            '<div class="chart-box-sm"><canvas id="chart-resmi-pendapatan"></canvas></div>' +
          '</div>' +
          '<div class="civic-card p-5 lg:col-span-6">' +
            '<div class="flex items-center gap-2 mb-3"><h3 class="text-sm font-extrabold text-slate-900">Historis Realisasi Belanja 2016–2020 (RPJMD)</h3><span class="badge badge-rpjmd">Tabel III-2</span></div>' +
            '<div class="chart-box-sm"><canvas id="chart-hist-belanja"></canvas></div>' +
            '<p class="text-[11px] text-slate-500 mt-2">Rata-rata realisasi belanja 2016–2020: <strong class="font-mono-num">83,82%</strong> (terendah 78,65% saat pandemi 2020).</p>' +
          '</div>' +
        '</div>' +

        '<div class="civic-card overflow-hidden">' +
          '<div class="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">' +
            '<div>' +
              '<div class="flex flex-wrap items-center gap-2"><h2 class="text-base font-extrabold text-slate-900">Ringkasan APBD Kota Cilegon TA 2026 (Lampiran I SIPD-RI)</h2><span class="badge badge-official">Resmi • Perda 8/2025</span></div>' +
              '<p class="text-xs text-slate-500 mt-0.5">Ditetapkan ' + escapeHtml(a.tanggalPenetapan) + ' • Noreg ' + escapeHtml(a.noreg) + ' • Dicetak SIPD-RI ' + escapeHtml(a.sipdCetak) + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="table-wrap">' +
            '<table class="civic-table" style="min-width:600px;">' +
              '<thead><tr><th style="width:95px;">Kode</th><th>Uraian Akun / Kelompok / Jenis</th><th class="text-right" style="width:220px;">Jumlah (Rp)</th></tr></thead>' +
              '<tbody>' + rowsHtml + '</tbody>' +
            '</table>' +
          '</div>' +
          '<div class="px-5 py-3 bg-slate-50 border-t border-slate-200 text-[11px] text-slate-500 space-y-1">' +
            '<div>* Pasal 8 ayat (3) memuat nilai Rp 737.947.497.566 tanpa label redaksional; pada Lampiran I teridentifikasi sebagai 5.1.02 Belanja Barang dan Jasa.</div>' +
            '<div>** Lampiran I kode 5.1.06 tertulis Rp 10.305.860.000 (konsisten dengan total Rp 1.810.422.260.462), sedangkan Pasal 8 ayat (7) menulis Rp 11.805.860.000 (selisih Rp 1,5 M).</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    if (window.Chart) {
      const c1 = document.getElementById('chart-resmi-pendapatan');
      if (c1) {
        activeCharts.push(new Chart(c1, {
          type: 'bar',
          data: {
            labels: ['Pajak Daerah', 'Transfer Pusat', 'Retribusi Daerah', 'Transfer Antar Daerah', 'Kekayaan Dipisahkan', 'Lain PAD Sah'],
            datasets: [{ label: 'Miliar Rp', data: [830.23, 784.52, 142.74, 120.67, 31.15, 26.52], backgroundColor: ['#0B3B5C', '#1E6091', '#059669', '#0284C7', '#D97706', '#64748B'], borderRadius: 6 }]
          },
          options: {
            indexAxis: 'y', responsive: true, maintainAspectRatio: false,
            plugins: { legend: { display: false }, tooltip: { callbacks: { label: (ctx) => 'Rp ' + ctx.parsed.x.toLocaleString('id-ID') + ' M' } } },
            scales: { x: { grid: { color: '#E2E8F0' }, ticks: { font: { family: 'JetBrains Mono', size: 10 }, callback: (v) => v + ' M' } }, y: { grid: { display: false }, ticks: { font: { family: 'Plus Jakarta Sans', size: 10.5 } } } }
          }
        }));
      }
      const c2 = document.getElementById('chart-hist-belanja');
      if (c2) {
        const h = SEED.rpjmdHistory.belanja2016_2020;
        activeCharts.push(new Chart(c2, {
          type: 'line',
          data: {
            labels: h.map((x) => x.tahun),
            datasets: [{
              label: '% Realisasi Belanja', data: h.map((x) => x.pct),
              borderColor: '#0B3B5C', backgroundColor: 'rgba(11,59,92,0.12)', fill: true, tension: 0.32, pointRadius: 5, pointBackgroundColor: '#1E6091'
            }]
          },
          options: {
            responsive: true, maintainAspectRatio: false,
            plugins: { legend: { display: false }, tooltip: { callbacks: { label: (ctx) => ctx.parsed.y.toLocaleString('id-ID') + '%' } } },
            scales: { y: { min: 70, max: 95, grid: { color: '#E2E8F0' }, ticks: { font: { family: 'JetBrains Mono', size: 10 }, callback: (v) => v + '%' } }, x: { grid: { display: false } } }
          }
        }));
      }
    }
  }


  function renderLra(el) {
    const periods = (window.PANTAU_LRA && window.PANTAU_LRA.periods) || [];
    const fmt = (n) => fmtRp(n);
    const pct = (a, b) => b ? fmtPct((a / b) * 100, 2) : '—';
    const rows = periods.map((p) =>
      '<tr><td><strong>' + escapeHtml(p.label) + '</strong><div class="text-xs text-slate-500">' + escapeHtml(p.period) + ' • ' + escapeHtml(p.status) + '</div></td>' +
      '<td class="text-right font-mono-num">' + fmt(p.revenue) + '<div class="text-xs text-slate-500">Pagu: ' + fmt(p.revenueBudget) + ' • ' + pct(p.revenue,p.revenueBudget) + '</div></td>' +
      '<td class="text-right font-mono-num">' + fmt(p.pad) + '<div class="text-xs text-slate-500">Pagu: ' + fmt(p.padBudget) + ' • ' + pct(p.pad,p.padBudget) + '</div></td>' +
      '<td class="text-right font-mono-num">' + fmt(p.expense) + '<div class="text-xs text-slate-500">Pagu: ' + fmt(p.expenseBudget) + ' • ' + pct(p.expense,p.expenseBudget) + '</div></td>' +
      '<td class="text-right font-mono-num">' + fmt(p.surplus) + '</td></tr>'
    ).join('');
    el.innerHTML =
      '<div class="space-y-5">' +
      '<div class="audit-callout text-xs sm:text-sm leading-relaxed"><strong>Catatan pembacaan data:</strong> LRA audited 2025 dan LRA konsolidasi 2026 merupakan seri laporan dengan status dan periode berbeda. Data 2026 hanya mencakup Januari–April 2026. Persentase dihitung dari realisasi dibagi pagu masing-masing laporan.</div>' +
      '<div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">' +
      periods.map((p) => '<article class="civic-card p-4"><div class="text-xs font-semibold text-slate-500">' + escapeHtml(p.label) + '</div><div class="mt-2 text-lg font-extrabold font-mono-num">' + fmtRpShort(p.revenue) + '</div><div class="text-xs text-slate-500">Pendapatan terealisasi</div><div class="mt-2 text-xs">PAD ' + fmtRpShort(p.pad) + '</div><div class="text-xs text-slate-500">' + escapeHtml(p.period) + '</div></article>').join('') +
      '</div>' +
      '<section class="civic-card overflow-hidden"><div class="p-4 border-b border-slate-200"><h3 class="font-extrabold text-slate-900">Perbandingan Realisasi dan Pagu</h3><p class="text-xs text-slate-500 mt-1">Persentase serapan dihitung per jenis laporan; nilai nominal dalam rupiah.</p></div><div class="table-wrap"><table class="civic-table" style="min-width:900px"><thead><tr><th>Periode / Status</th><th class="text-right">Pendapatan</th><th class="text-right">PAD</th><th class="text-right">Belanja</th><th class="text-right">Surplus</th></tr></thead><tbody>' + rows + '</tbody></table></div></section>' +
      '<p class="text-xs text-slate-500">Sumber: dokumen LRA Kota Cilegon yang diarsipkan pada proyek. LRA BPKPAD 2025 tidak dimasukkan ke tabel konsolidasi karena cakupan pelaporannya merupakan perangkat daerah.</p>' +
      '</div>';
  }

  function renderAnggaranOpd(el) {
    const sectors = ['Semua', ...new Set(SEED.opd.map((o) => o.sektor))];
    const f = state.budgetFilters;

    let list = SEED.opd.map((o) => ({ ...o, yd: getOpdYearData(o, state.year) }));
    if (f.sektor !== 'Semua') list = list.filter((o) => o.sektor === f.sektor);
    if (f.q.trim()) {
      const q = f.q.toLowerCase();
      list = list.filter((o) => o.nama.toLowerCase().includes(q) || o.singkatan.toLowerCase().includes(q) || o.id.toLowerCase().includes(q));
    }
    list.sort((a, b) => {
      const mul = f.sortDir === 'asc' ? 1 : -1;
      if (f.sortBy === 'nama') return a.nama.localeCompare(b.nama) * mul;
      if (f.sortBy === 'serapan') return (a.yd.realisasiPct - b.yd.realisasiPct) * mul;
      return (a.yd.pagu - b.yd.pagu) * mul;
    });

    const sumPagu = list.reduce((s, o) => s + o.yd.pagu, 0);
    const sumReal = list.reduce((s, o) => s + o.yd.realisasi, 0);
    const sumModal = list.reduce((s, o) => s + o.yd.modal, 0);
    const avgPct = sumPagu ? (sumReal / sumPagu) * 100 : 0;

    el.innerHTML =
      '<div class="space-y-4">' +
        '<div class="source-strip"><span class="badge badge-sim">Simulasi Terkalibrasi</span><span>Rincian per OPD merupakan simulasi akademik (Lampiran II/III Perda 8/2025 tidak dilampirkan). Total TA 2026 dikalibrasi persis ke <strong>Rp 2.001.841.743.000</strong>. Klik baris OPD untuk membuka rincian &amp; cetak PDF.</span></div>' +

        // Filter Bar
        '<div class="civic-card p-4 grid grid-cols-1 md:grid-cols-12 gap-3">' +
          '<div class="md:col-span-5"><label class="field-label" for="bf-q">Cari OPD / Kode</label><input id="bf-q" type="text" class="field-input" value="' + escapeHtml(f.q) + '" placeholder="Mis. DPUPR, Disdikbud, OPD-01..." /></div>' +
          '<div class="md:col-span-4"><label class="field-label" for="bf-sektor">Filter Sektor</label><select id="bf-sektor" class="field-select">' +
            sectors.map((s) => '<option value="' + escapeHtml(s) + '" ' + (f.sektor === s ? 'selected' : '') + '>' + escapeHtml(s) + '</option>').join('') +
          '</select></div>' +
          '<div class="md:col-span-3"><label class="field-label" for="bf-sort">Urutkan</label><select id="bf-sort" class="field-select">' +
            '<option value="pagu-desc" ' + (f.sortBy === 'pagu' && f.sortDir === 'desc' ? 'selected' : '') + '>Pagu Terbesar</option>' +
            '<option value="pagu-asc" ' + (f.sortBy === 'pagu' && f.sortDir === 'asc' ? 'selected' : '') + '>Pagu Terkecil</option>' +
            '<option value="serapan-desc" ' + (f.sortBy === 'serapan' && f.sortDir === 'desc' ? 'selected' : '') + '>Serapan Tertinggi</option>' +
            '<option value="serapan-asc" ' + (f.sortBy === 'serapan' && f.sortDir === 'asc' ? 'selected' : '') + '>Serapan Terendah</option>' +
          '</select></div>' +
        '</div>' +

        // Summary Row
        '<div class="grid grid-cols-2 lg:grid-cols-4 gap-3">' +
          '<div class="civic-card p-4"><div class="text-[11px] font-semibold text-slate-500">Jumlah OPD Tampil</div><div class="mt-1 font-mono-num text-xl font-extrabold">' + list.length + ' OPD</div></div>' +
          '<div class="civic-card p-4"><div class="text-[11px] font-semibold text-slate-500">Total Pagu Terfilter</div><div class="mt-1 font-mono-num text-xl font-extrabold">' + fmtRpShort(sumPagu) + '</div></div>' +
          '<div class="civic-card p-4"><div class="text-[11px] font-semibold text-slate-500">Total Realisasi (Sim.)</div><div class="mt-1 font-mono-num text-xl font-extrabold text-emerald-700">' + fmtRpShort(sumReal) + '</div></div>' +
          '<div class="civic-card p-4"><div class="text-[11px] font-semibold text-slate-500">Rata-rata Serapan / Modal</div><div class="mt-1 font-mono-num text-xl font-extrabold text-[#1E6091]">' + fmtPct(avgPct) + '</div><div class="text-[10.5px] text-slate-500 font-mono-num">Modal: ' + fmtRpShort(sumModal) + '</div></div>' +
        '</div>' +

        // Table
        '<div class="civic-card overflow-hidden">' +
          '<div class="table-wrap">' +
            '<table class="civic-table" style="min-width:780px;">' +
              '<thead><tr><th>Kode</th><th>Organisasi Perangkat Daerah</th><th>Sektor</th><th class="text-right">Pagu TA ' + state.year + '</th><th class="text-right">Realisasi (Sim.)</th><th style="width:140px;">% Serapan</th><th>Status</th></tr></thead>' +
              '<tbody>' +
                (list.length ? list.map((o) => {
                  const pct = o.yd.realisasiPct;
                  const badge = pct >= 82 ? '<span class="badge badge-success">Serapan Baik</span>' : pct >= 73 ? '<span class="badge badge-info">Sesuai Target</span>' : '<span class="badge badge-warning">Perlu Akselerasi</span>';
                  return '<tr class="is-clickable" data-opd-id="' + escapeHtml(o.id) + '">' +
                    '<td class="font-mono-num text-xs font-bold text-slate-600">' + escapeHtml(o.id) + '</td>' +
                    '<td><div class="font-bold text-slate-900">' + escapeHtml(o.nama) + '</div><div class="text-[11px] text-slate-500">' + escapeHtml(o.singkatan) + ' • Klik untuk rincian</div></td>' +
                    '<td><span class="badge badge-navy">' + escapeHtml(o.sektor) + '</span></td>' +
                    '<td class="text-right font-mono-num whitespace-nowrap">' + fmtRp(o.yd.pagu) + '</td>' +
                    '<td class="text-right font-mono-num whitespace-nowrap">' + fmtRp(o.yd.realisasi) + '</td>' +
                    '<td><div class="flex items-center gap-2"><div class="progress-track progress-track-sm flex-1"><div class="progress-fill" style="width:' + pct + '%;background:' + getBarColor(pct, false) + ';"></div></div><span class="font-mono-num text-xs font-bold">' + fmtPct(pct) + '</span></div></td>' +
                    '<td>' + badge + '</td>' +
                  '</tr>';
                }).join('') : '<tr><td colspan="7" class="text-center text-slate-500 py-8">Tidak ada OPD yang sesuai filter pencarian.</td></tr>') +
              '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.getElementById('bf-q').addEventListener('input', (e) => { state.budgetFilters.q = e.target.value; renderAnggaranOpd(el); document.getElementById('bf-q').focus(); });
    document.getElementById('bf-sektor').addEventListener('change', (e) => { state.budgetFilters.sektor = e.target.value; renderAnggaranOpd(el); });
    document.getElementById('bf-sort').addEventListener('change', (e) => {
      const [by, dir] = e.target.value.split('-');
      state.budgetFilters.sortBy = by; state.budgetFilters.sortDir = dir;
      renderAnggaranOpd(el);
    });
    el.querySelectorAll('[data-opd-id]').forEach((tr) => tr.addEventListener('click', () => showOpdDrawer(tr.getAttribute('data-opd-id'))));
  }

  function showOpdDrawer(opdId) {
    const o = getOpdById(opdId);
    if (!o) return;
    const yd = getOpdYearData(o, state.year);
    const relatedProjects = state.data.projects.filter((p) => p.opdId === o.id);
    const subRows = o.subKegiatan.map((s) =>
      '<tr><td>' + escapeHtml(s.nama) + '</td><td class="text-right font-mono-num whitespace-nowrap">' + fmtRpShort(s.pagu) + '</td><td class="text-right font-mono-num font-bold">' + fmtPct(s.serapanPct) + '</td></tr>'
    ).join('');

    openDrawer({
      kicker: o.id + ' • ' + o.sektor + ' (TA ' + state.year + ')',
      title: o.nama,
      bodyHtml:
        '<div class="space-y-5">' +
          '<div class="flex flex-wrap gap-2"><span class="badge badge-sim">Simulasi Terkalibrasi</span><span class="badge badge-navy">OPD Teknis</span></div>' +
          '<p class="text-sm text-slate-600 leading-relaxed">' + escapeHtml(o.catatan) + '</p>' +
          '<div class="grid grid-cols-2 gap-3">' +
            '<div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200"><div class="text-[11px] font-semibold text-slate-500">Total Pagu (Sim.)</div><div class="mt-1 font-mono-num text-base font-extrabold text-slate-900">' + fmtRp(yd.pagu) + '</div></div>' +
            '<div class="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200"><div class="text-[11px] font-semibold text-emerald-800">Realisasi (' + fmtPct(yd.realisasiPct) + ')</div><div class="mt-1 font-mono-num text-base font-extrabold text-emerald-950">' + fmtRp(yd.realisasi) + '</div></div>' +
          '</div>' +
          '<div class="civic-card p-4">' +
            '<div class="text-xs font-bold text-slate-700 mb-2">Komposisi Belanja Operasi vs Modal' + (yd.btt ? ' vs BTT' : '') + '</div>' +
            '<div style="height:175px;position:relative;"><canvas id="drawer-opd-chart"></canvas></div>' +
          '</div>' +
          '<div>' +
            '<div class="text-xs font-bold uppercase tracking-wide text-slate-500 mb-2">Sub-Kegiatan Utama (Referensi TA 2026)</div>' +
            '<div class="table-wrap border border-slate-200 rounded-xl"><table class="civic-table" style="min-width:440px;"><thead><tr><th>Sub-Kegiatan</th><th class="text-right">Pagu</th><th class="text-right">Serapan</th></tr></thead><tbody>' + subRows + '</tbody></table></div>' +
          '</div>' +
          '<div>' +
            '<div class="text-xs font-bold uppercase tracking-wide text-slate-500 mb-2">Proyek Monitoring Terkait (' + relatedProjects.length + ')</div>' +
            (relatedProjects.length ? '<div class="space-y-2">' + relatedProjects.map((p) =>
              '<div class="p-3 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer flex items-center justify-between gap-2" data-drw-prj="' + escapeHtml(p.id) + '">' +
                '<div class="min-w-0"><div class="font-mono-num text-[10.5px] text-slate-500">' + escapeHtml(p.id) + ' • Kec. ' + escapeHtml(p.kecamatan) + '</div><div class="text-xs font-bold text-slate-900 truncate">' + escapeHtml(p.nama) + '</div></div>' +
                getStatusBadge(p.status) +
              '</div>'
            ).join('') : '<div class="text-xs text-slate-500 italic">Tidak ada proyek fisik terpisah pada modul monitoring untuk unit konsolidasi ini.</div>') +
          '</div>' +
        '</div>',
      footerHtml:
        '<button type="button" class="btn btn-outline btn-sm" data-close-drawer>Tutup</button>' +
        '<button type="button" class="btn btn-primary btn-sm" id="btn-print-opd"><i data-lucide="printer" class="w-4 h-4"></i>Cetak Rincian OPD</button>'
    });

    document.querySelectorAll('[data-drw-prj]').forEach((el) => {
      el.addEventListener('click', () => { closeDrawer(); showProjectModal(el.getAttribute('data-drw-prj')); });
    });

    document.getElementById('btn-print-opd').addEventListener('click', () => {
      const tableHtml = '<div class="print-table-wrap"><table><thead><tr><th>Sub-Kegiatan</th><th class="doc-num">Pagu (Rp)</th><th class="doc-num">Serapan</th></tr></thead><tbody>' +
        o.subKegiatan.map((s) => '<tr><td>' + escapeHtml(s.nama) + '</td><td class="doc-num">' + fmtRp(s.pagu) + '</td><td class="doc-num">' + fmtPct(s.serapanPct) + '</td></tr>').join('') +
        '<tr><td><strong>TOTAL ' + escapeHtml(o.singkatan) + '</strong></td><td class="doc-num"><strong>' + fmtRp(yd.pagu) + '</strong></td><td class="doc-num"><strong>' + fmtPct(yd.realisasiPct) + '</strong></td></tr>' +
      '</tbody></table></div>';
      closeDrawer();
      openPrintPreview({
        docTitle: 'Rincian Anggaran ' + o.nama,
        docNumber: 'SIM-OPD-' + o.id + '/' + state.year,
        sourceLabel: 'Simulasi Terkalibrasi APBD',
        metaPairs: [
          ['OPD', o.nama], ['Sektor', o.sektor],
          ['Tahun Anggaran', String(state.year)], ['Belanja Operasi', fmtRp(yd.operasi)],
          ['Belanja Modal', fmtRp(yd.modal)], ['Realisasi (Sim.)', fmtRp(yd.realisasi) + ' (' + fmtPct(yd.realisasiPct) + ')']
        ],
        tableHtml,
        hashSeed: o.id + '-' + state.year + '-' + yd.pagu
      });
    });

    setTimeout(() => {
      const ctx = document.getElementById('drawer-opd-chart');
      if (ctx && window.Chart) {
        destroyDrawerChart();
        const labels = ['Belanja Operasi', 'Belanja Modal'];
        const vals = [+(yd.operasi / 1e9).toFixed(2), +(yd.modal / 1e9).toFixed(2)];
        const colors = ['#0B3B5C', '#059669'];
        if (yd.btt > 0) { labels.push('BTT (Resmi)'); vals.push(+(yd.btt / 1e9).toFixed(2)); colors.push('#DC2626'); }
        drawerChart = new Chart(ctx, {
          type: 'doughnut',
          data: { labels, datasets: [{ data: vals, backgroundColor: colors, borderWidth: 2, borderColor: '#fff' }] },
          options: {
            responsive: true, maintainAspectRatio: false, cutout: '58%',
            plugins: { legend: { position: 'right', labels: { font: { family: 'Plus Jakarta Sans', size: 11 } } }, tooltip: { callbacks: { label: (c) => c.label + ': Rp ' + c.parsed.toLocaleString('id-ID') + ' M' } } }
          }
        });
      }
    }, 60);
  }

  function renderAnggaranRpjmd(el) {
    const r = SEED.rpjmdHistory;
    el.innerHTML =
      '<div class="space-y-5">' +
        '<div class="source-strip"><span class="badge badge-rpjmd">Resmi • RPJMD 2021–2026</span><span>Seluruh angka proyeksi, IKU, IKD &amp; kegiatan prioritas bersumber langsung dari Buku I Perda Kota Cilegon Nomor 7 Tahun 2021.</span></div>' +

        '<div class="civic-card p-5">' +
          '<div class="flex flex-wrap items-center justify-between gap-2 mb-3">' +
            '<div><h3 class="text-base font-extrabold text-slate-900">Proyeksi Pendapatan RPJMD (2021–2026) vs Penetapan APBD 2026</h3><p class="text-xs text-slate-500">Perhatikan titik hijau (APBD 2026 resmi Perda 8/2025: Rp 1.935,84 M) terhadap proyeksi awal RPJMD (Rp 2.484,11 M).</p></div>' +
          '</div>' +
          '<div class="chart-box"><canvas id="chart-rpjmd-proyeksi"></canvas></div>' +
        '</div>' +

        '<div class="grid grid-cols-1 lg:grid-cols-12 gap-5">' +
          '<div class="civic-card overflow-hidden lg:col-span-6">' +
            '<div class="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between"><h3 class="text-sm font-extrabold text-slate-900">Indikator Kinerja Utama (IKU)</h3><span class="badge badge-rpjmd">Tabel VIII-1</span></div>' +
            '<div class="table-wrap"><table class="civic-table" style="min-width:480px;"><thead><tr><th>Indikator</th><th class="text-right">2020</th><th class="text-right">2025</th><th class="text-right">Target 2026</th></tr></thead><tbody>' +
              r.iku.map((x) => '<tr><td class="font-semibold">' + escapeHtml(x.indikator) + ' <span class="text-[11px] text-slate-400">(' + escapeHtml(x.satuan) + ')</span></td><td class="text-right font-mono-num">' + escapeHtml(x.awal2020) + '</td><td class="text-right font-mono-num">' + escapeHtml(x.t2025) + '</td><td class="text-right font-mono-num font-bold text-[#0B3B5C]">' + escapeHtml(x.t2026) + '</td></tr>').join('') +
            '</tbody></table></div>' +
          '</div>' +

          '<div class="civic-card overflow-hidden lg:col-span-6">' +
            '<div class="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between"><h3 class="text-sm font-extrabold text-slate-900">Indikator Kinerja Daerah (IKD) Terpilih</h3><span class="badge badge-rpjmd">Tabel VIII-2</span></div>' +
            '<div class="table-wrap" style="max-height:360px;"><table class="civic-table" style="min-width:480px;"><thead><tr><th>Bidang / Indikator</th><th class="text-right">2020</th><th class="text-right">2026</th></tr></thead><tbody>' +
              r.ikd.map((x) => '<tr><td><span class="text-[10.5px] font-bold uppercase text-slate-400 block">' + escapeHtml(x.bidang) + '</span><span class="font-medium">' + escapeHtml(x.indikator) + '</span></td><td class="text-right font-mono-num">' + escapeHtml(x.awal2020) + '</td><td class="text-right font-mono-num font-bold text-[#059669]">' + escapeHtml(x.t2026) + (x.satuan === '%' ? '%' : '') + '</td></tr>').join('') +
            '</tbody></table></div>' +
          '</div>' +
        '</div>' +

        '<div class="civic-card overflow-hidden">' +
          '<div class="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">' +
            '<div><h3 class="text-base font-extrabold text-slate-900">Kerangka Pendanaan Kegiatan Prioritas / Janji Kampanye (RPJMD)</h3><p class="text-xs text-slate-500">13 program unggulan resmi beserta pagu indikatif tahun 2025 &amp; 2026 (dalam jutaan Rupiah).</p></div>' +
            '<span class="badge badge-rpjmd">Tabel VI-8</span>' +
          '</div>' +
          '<div class="table-wrap"><table class="civic-table" style="min-width:740px;"><thead><tr><th>Program Prioritas</th><th>OPD Penanggung Jawab</th><th>Target 2026</th><th class="text-right">Indikatif 2025</th><th class="text-right">Indikatif 2026</th></tr></thead><tbody>' +
            r.prioritasTabelVI8.map((p) =>
              '<tr>' +
                '<td><div class="font-bold text-slate-900">' + escapeHtml(p.program) + '</div><span class="badge badge-navy mt-1">' + escapeHtml(p.sektor) + '</span></td>' +
                '<td class="text-xs text-slate-700">' + escapeHtml(p.opd) + '</td>' +
                '<td class="text-xs font-medium text-slate-800">' + escapeHtml(p.target2026) + '</td>' +
                '<td class="text-right font-mono-num whitespace-nowrap">' + fmtRpShort(p.pagu2025Juta * 1e6) + '</td>' +
                '<td class="text-right font-mono-num font-bold whitespace-nowrap text-[#0B3B5C]">' + fmtRpShort(p.pagu2026Juta * 1e6) + '</td>' +
              '</tr>'
            ).join('') +
          '</tbody></table></div>' +
        '</div>' +
      '</div>';

    if (window.Chart) {
      const ctx = document.getElementById('chart-rpjmd-proyeksi');
      if (ctx) {
        const pr = r.proyeksiPendapatan2021_2026;
        activeCharts.push(new Chart(ctx, {
          type: 'bar',
          data: {
            labels: pr.map((x) => 'TA ' + x.tahun),
            datasets: [
              { label: 'PAD Proyeksi RPJMD (Miliar)', data: pr.map((x) => +(x.pad / 1e9).toFixed(1)), backgroundColor: '#0B3B5C', borderRadius: 5, stack: 'rpjmd' },
              { label: 'Transfer Proyeksi RPJMD (Miliar)', data: pr.map((x) => +(x.transfer / 1e9).toFixed(1)), backgroundColor: '#1E6091', borderRadius: 5, stack: 'rpjmd' },
              { label: 'Lain-lain Sah (Miliar)', data: pr.map((x) => +(x.lain / 1e9).toFixed(1)), backgroundColor: '#94A3B8', borderRadius: 5, stack: 'rpjmd' },
              {
                label: 'Penetapan Resmi APBD 2026 (Perda 8/2025)',
                type: 'line',
                data: [null, null, null, null, null, +(SEED.officialApbd2026.totals.pendapatan / 1e9).toFixed(1)],
                borderColor: '#059669', backgroundColor: '#059669', pointRadius: 8, pointHoverRadius: 10, showLine: false
              }
            ]
          },
          options: {
            responsive: true, maintainAspectRatio: false,
            plugins: { legend: { position: 'top', labels: { font: { family: 'Plus Jakarta Sans', size: 11 }, usePointStyle: true } }, tooltip: { callbacks: { label: (c) => c.dataset.label + ': Rp ' + (c.parsed.y || 0).toLocaleString('id-ID') + ' M' } } },
            scales: { x: { stacked: true, grid: { display: false } }, y: { stacked: true, beginAtZero: true, grid: { color: '#E2E8F0' }, ticks: { font: { family: 'JetBrains Mono', size: 10 }, callback: (v) => v + ' M' } } }
          }
        }));
      }
    }
  }

  function printApbdSummary() {
    const a = SEED.officialApbd2026;
    const rows = a.rows.filter((r) => r.level <= 2 || r.level === 3).map((r) =>
      '<tr><td class="doc-code">' + escapeHtml(r.kode) + '</td><td>' + (r.level <= 1 || r.level === 3 ? '<strong>' + escapeHtml(r.uraian) + '</strong>' : '&nbsp;&nbsp;&nbsp;' + escapeHtml(r.uraian)) + '</td><td class="doc-num">' + (r.level <= 1 || r.level === 3 ? '<strong>' + fmtRp(r.jumlah) + '</strong>' : fmtRp(r.jumlah)) + '</td></tr>'
    ).join('');
    openPrintPreview({
      docTitle: 'Ringkasan APBD Kota Cilegon TA 2026',
      docNumber: 'Perda No. 8 Tahun 2025 (Lampiran I)',
      sourceLabel: 'Sumber Resmi SIPD-RI',
      metaPairs: [
        ['Dasar Hukum', 'Perda Kota Cilegon No. 8 Tahun 2025'],
        ['Penetapan', a.tanggalPenetapan],
        ['Wali Kota', a.waliKota],
        ['Noreg Perda', a.noreg]
      ],
      tableHtml: '<div class="print-table-wrap"><table><thead><tr><th>Kode</th><th>Uraian</th><th class="doc-num">Jumlah (Rp)</th></tr></thead><tbody>' + rows + '</tbody></table></div>',
      notesHtml: '<div style="font-size:10.5px;color:#78350F;background:#FFFBEB;border:1px solid #FCD34D;border-radius:8px;padding:8px 12px;margin-top:8px;"><strong>Catatan Rekonsiliasi:</strong> ' + escapeHtml(a.auditNote) + '</div>',
      hashSeed: 'APBD-2026-PERDA-8-2025'
    });
  }

  /* ------------------------------------------------------------------------
     VIEW 3: MONITORING PROGRAM & PROYEK
     ------------------------------------------------------------------------ */
  function renderMonitoring(container) {
    const f = state.monitorFilters;
    let filtered = state.data.projects.slice();
    if (f.kecamatan !== 'Semua') filtered = filtered.filter((p) => p.kecamatan === f.kecamatan);
    if (f.status !== 'Semua') filtered = filtered.filter((p) => p.status === f.status);
    if (f.opdId !== 'Semua') filtered = filtered.filter((p) => p.opdId === f.opdId);
    if (f.q.trim()) {
      const q = f.q.toLowerCase();
      filtered = filtered.filter((p) => p.nama.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || p.kelurahan.toLowerCase().includes(q));
    }

    const kecTiles = SEED.kecamatan.map((k) => {
      const prjs = state.data.projects.filter((p) => p.kecamatan === k.nama);
      const avg = prjs.length ? Math.round(prjs.reduce((s, p) => s + p.fisik, 0) / prjs.length) : 0;
      const selected = f.kecamatan === k.nama;
      return '<button type="button" class="kec-tile ' + (selected ? 'is-selected' : '') + '" data-kec-pick="' + escapeHtml(k.nama) + '">' +
        '<div class="flex items-start justify-between gap-1">' +
          '<div class="text-sm font-extrabold">' + escapeHtml(k.nama) + '</div>' +
          '<span class="font-mono-num text-[11px] font-bold kec-muted">' + k.kelurahan.length + ' kel</span>' +
        '</div>' +
        '<div class="text-[11px] kec-muted mt-0.5">' + prjs.length + ' proyek • ' + fmtNum(k.penduduk2020) + ' jiwa</div>' +
        '<div class="mt-2.5 h-1.5 w-full rounded-full kec-bar-track bg-slate-200 overflow-hidden"><div class="h-full rounded-full kec-bar-fill" style="width:' + avg + '%;background:' + (selected ? '#FCD34D' : '#1E6091') + ';"></div></div>' +
        '<div class="mt-1 flex justify-between text-[10.5px] font-mono-num kec-muted"><span>Rata² fisik</span><span>' + avg + '%</span></div>' +
      '</button>';
    }).join('');

    const contentHtml = f.view === 'grid'
      ? '<div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">' +
          (filtered.length ? filtered.map((p) => {
            const dev = getDeviasi(p);
            const hasDev = dev >= 12;
            const opd = getOpdById(p.opdId);
            return '<article class="civic-card civic-card-hover p-5 flex flex-col justify-between gap-3 cursor-pointer" data-prj-id="' + escapeHtml(p.id) + '">' +
              '<div>' +
                '<div class="flex flex-wrap items-center justify-between gap-2 mb-2">' +
                  '<span class="font-mono-num text-[11px] font-bold text-slate-500">' + escapeHtml(p.id) + '</span>' +
                  getStatusBadge(p.status) +
                '</div>' +
                '<h3 class="text-sm font-extrabold text-slate-900 leading-snug">' + escapeHtml(p.nama) + '</h3>' +
                '<div class="mt-1.5 flex flex-wrap gap-1.5 text-[11px]">' +
                  '<span class="badge badge-navy">' + escapeHtml(p.kecamatan) + ' • ' + escapeHtml(p.kelurahan) + '</span>' +
                  '<span class="badge badge-neutral">' + escapeHtml(opd ? opd.singkatan : p.opdId) + '</span>' +
                '</div>' +
                (hasDev ? '<div class="mt-2.5 text-[11px] font-bold text-red-700 bg-red-50 border border-red-200 rounded-lg px-2.5 py-1.5 flex items-center gap-1.5"><i data-lucide="alert-circle" class="w-3.5 h-3.5 shrink-0"></i>Deviasi terdeteksi: Keuangan +' + dev + '% di atas Fisik</div>' : '') +
              '</div>' +
              '<div class="space-y-2.5 pt-3 border-t border-slate-100">' +
                '<div class="flex justify-between text-xs"><span class="text-slate-500">Pagu Simulasi</span><strong class="font-mono-num text-slate-900">' + fmtRpShort(p.pagu) + '</strong></div>' +
                '<div><div class="flex justify-between text-[11px] font-semibold mb-1"><span>Progres Fisik</span><span class="font-mono-num">' + p.fisik + '%</span></div><div class="progress-track progress-track-sm"><div class="progress-fill" style="width:' + p.fisik + '%;background:' + getBarColor(p.fisik, hasDev) + ';"></div></div></div>' +
                '<div><div class="flex justify-between text-[11px] font-semibold mb-1"><span>Progres Keuangan</span><span class="font-mono-num">' + p.keuangan + '%</span></div><div class="progress-track progress-track-sm"><div class="progress-fill" style="width:' + p.keuangan + '%;background:#1E6091;"></div></div></div>' +
              '</div>' +
            '</article>';
          }).join('') : '<div class="civic-card p-8 text-center text-slate-500 col-span-full">Tidak ada proyek sesuai filter yang dipilih.</div>') +
        '</div>'
      : '<div class="civic-card overflow-hidden"><div class="table-wrap"><table class="civic-table" style="min-width:860px;"><thead><tr><th>Kode</th><th>Nama Proyek &amp; Lokasi</th><th>OPD</th><th class="text-right">Pagu (Sim.)</th><th class="text-right">Fisik</th><th class="text-right">Keuangan</th><th>Status</th></tr></thead><tbody>' +
          (filtered.length ? filtered.map((p) => {
            const dev = getDeviasi(p);
            const hasDev = dev >= 12;
            const opd = getOpdById(p.opdId);
            return '<tr class="is-clickable" data-prj-id="' + escapeHtml(p.id) + '">' +
              '<td class="font-mono-num text-xs font-bold text-slate-600 whitespace-nowrap">' + escapeHtml(p.id) + '</td>' +
              '<td><div class="font-bold text-slate-900">' + escapeHtml(p.nama) + '</div><div class="text-[11px] text-slate-500">Kec. ' + escapeHtml(p.kecamatan) + ', Kel. ' + escapeHtml(p.kelurahan) + (hasDev ? ' • <span class="text-red-700 font-bold">Deviasi +' + dev + '%</span>' : '') + '</div></td>' +
              '<td><span class="badge badge-navy">' + escapeHtml(opd ? opd.singkatan : p.opdId) + '</span></td>' +
              '<td class="text-right font-mono-num whitespace-nowrap">' + fmtRpShort(p.pagu) + '</td>' +
              '<td class="text-right font-mono-num font-bold ' + (hasDev ? 'text-red-700' : '') + '">' + p.fisik + '%</td>' +
              '<td class="text-right font-mono-num font-bold text-[#1E6091]">' + p.keuangan + '%</td>' +
              '<td>' + getStatusBadge(p.status) + '</td>' +
            '</tr>';
          }).join('') : '<tr><td colspan="7" class="text-center text-slate-500 py-8">Tidak ada proyek sesuai filter.</td></tr>') +
        '</tbody></table></div></div>';

    container.innerHTML =
      '<div class="view-panel space-y-5">' +
        '<div class="source-strip"><span class="badge badge-rpjmd">Wilayah Resmi: 8 Kec. / 43 Kel.</span><span class="badge badge-sim">Proyek, Nilai Pagu &amp; Pelaksana: Simulasi Akademik</span><span>Klik ubin kecamatan untuk memfilter lokasi proyek secara langsung.</span></div>' +

        // Interactive 8-Kecamatan Map Grid
        '<section class="civic-card p-5 space-y-3">' +
          '<div class="flex flex-wrap items-center justify-between gap-2">' +
            '<div><h2 class="text-base font-extrabold text-slate-900">Peta Grid 8 Kecamatan Kota Cilegon</h2><p class="text-xs text-slate-500">Data penduduk 2020 &amp; jumlah kelurahan dari RPJMD (Tabel II-1 &amp; II-2); progres fisik merupakan simulasi.</p></div>' +
            (f.kecamatan !== 'Semua' ? '<button type="button" class="btn btn-outline btn-sm" id="btn-reset-kec">Tampilkan Semua Kecamatan</button>' : '') +
          '</div>' +
          '<div class="grid grid-cols-2 sm:grid-cols-4 gap-3">' + kecTiles + '</div>' +
        '</section>' +

        // Multi Filter Bar
        '<section class="civic-card p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">' +
          '<div class="lg:col-span-4"><label class="field-label" for="mf-q">Cari Proyek / Kelurahan</label><input id="mf-q" type="text" class="field-input" value="' + escapeHtml(f.q) + '" placeholder="Mis. drainase, Mekarsari, PRJ-2026..." /></div>' +
          '<div class="lg:col-span-3"><label class="field-label" for="mf-status">Status</label><select id="mf-status" class="field-select">' +
            ['Semua', 'Selesai', 'Dalam Pengerjaan', 'Perencanaan', 'Perlu Evaluasi'].map((s) => '<option value="' + s + '" ' + (f.status === s ? 'selected' : '') + '>' + s + '</option>').join('') +
          '</select></div>' +
          '<div class="lg:col-span-3"><label class="field-label" for="mf-opd">OPD Pengampu</label><select id="mf-opd" class="field-select">' +
            '<option value="Semua">Semua OPD</option>' +
            SEED.opd.slice(0, 9).map((o) => '<option value="' + o.id + '" ' + (f.opdId === o.id ? 'selected' : '') + '>' + escapeHtml(o.singkatan) + '</option>').join('') +
          '</select></div>' +
          '<div class="lg:col-span-2 flex gap-1.5">' +
            '<button type="button" class="btn btn-sm flex-1 ' + (f.view === 'grid' ? 'btn-primary' : 'btn-outline') + '" id="mf-grid" aria-label="Tampilan Grid"><i data-lucide="layout-grid" class="w-4 h-4"></i></button>' +
            '<button type="button" class="btn btn-sm flex-1 ' + (f.view === 'table' ? 'btn-primary' : 'btn-outline') + '" id="mf-table" aria-label="Tampilan Tabel"><i data-lucide="list" class="w-4 h-4"></i></button>' +
          '</div>' +
        '</section>' +

        '<div class="text-xs text-slate-600 font-medium">Menampilkan <strong>' + filtered.length + '</strong> dari ' + state.data.projects.length + ' proyek' + (f.kecamatan !== 'Semua' ? ' di <strong>Kec. ' + escapeHtml(f.kecamatan) + '</strong>' : '') + '.</div>' +
        contentHtml +
      '</div>';

    container.querySelectorAll('[data-kec-pick]').forEach((b) => {
      b.addEventListener('click', () => {
        const picked = b.getAttribute('data-kec-pick');
        state.monitorFilters.kecamatan = state.monitorFilters.kecamatan === picked ? 'Semua' : picked;
        renderMonitoring(container);
      });
    });
    const resetK = document.getElementById('btn-reset-kec');
    if (resetK) resetK.addEventListener('click', () => { state.monitorFilters.kecamatan = 'Semua'; renderMonitoring(container); });
    document.getElementById('mf-q').addEventListener('input', (e) => { state.monitorFilters.q = e.target.value; renderMonitoring(container); document.getElementById('mf-q').focus(); });
    document.getElementById('mf-status').addEventListener('change', (e) => { state.monitorFilters.status = e.target.value; renderMonitoring(container); });
    document.getElementById('mf-opd').addEventListener('change', (e) => { state.monitorFilters.opdId = e.target.value; renderMonitoring(container); });
    document.getElementById('mf-grid').addEventListener('click', () => { state.monitorFilters.view = 'grid'; renderMonitoring(container); });
    document.getElementById('mf-table').addEventListener('click', () => { state.monitorFilters.view = 'table'; renderMonitoring(container); });
    container.querySelectorAll('[data-prj-id]').forEach((el) => el.addEventListener('click', () => showProjectModal(el.getAttribute('data-prj-id'))));
    refreshIcons();
  }

  function showProjectModal(prjId) {
    const p = state.data.projects.find((x) => x.id === prjId);
    if (!p) return;
    const opd = getOpdById(p.opdId);
    const dev = getDeviasi(p);
    const hasDev = dev >= 12;

    const milestonesHtml = p.milestones.map((m) =>
      '<div class="flex items-start gap-2.5 py-2 border-b border-slate-100 last:border-0 text-xs">' +
        (m.selesai
          ? '<i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"></i>'
          : '<i data-lucide="circle" class="w-4 h-4 text-slate-300 shrink-0 mt-0.5"></i>') +
        '<div class="flex-1"><span class="' + (m.selesai ? 'text-slate-800 font-medium' : 'text-slate-500') + '">' + escapeHtml(m.judul) + '</span></div>' +
        '<span class="font-mono-num text-[11px] text-slate-500 shrink-0">' + escapeHtml(m.tanggal) + '</span>' +
      '</div>'
    ).join('');

    openModal({
      kicker: p.id + ' • ' + p.sektor,
      title: p.nama,
      maxWidth: '720px',
      bodyHtml:
        '<div class="space-y-4">' +
          makeSectorIllustration(p.sektor) +
          '<div class="flex flex-wrap items-center gap-2">' +
            getStatusBadge(p.status) +
            '<span class="badge badge-sim">Simulasi Akademik</span>' +
            '<span class="badge badge-navy">Kec. ' + escapeHtml(p.kecamatan) + ', Kel. ' + escapeHtml(p.kelurahan) + '</span>' +
            (hasDev ? '<span class="badge badge-danger">⚠ Deviasi +' + dev + '%</span>' : '') +
          '</div>' +
          '<p class="text-sm text-slate-600 leading-relaxed">' + escapeHtml(p.deskripsi) + '</p>' +
          '<div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">' +
            '<div class="p-3 bg-slate-50 rounded-xl border border-slate-200"><div class="text-slate-500">Pagu (Sim.)</div><div class="font-mono-num font-bold mt-0.5">' + fmtRpShort(p.pagu) + '</div></div>' +
            '<div class="p-3 bg-slate-50 rounded-xl border border-slate-200"><div class="text-slate-500">OPD</div><div class="font-bold mt-0.5">' + escapeHtml(opd ? opd.singkatan : p.opdId) + '</div></div>' +
            '<div class="p-3 bg-slate-50 rounded-xl border border-slate-200"><div class="text-slate-500">Target Selesai</div><div class="font-mono-num font-bold mt-0.5">' + escapeHtml(p.targetSelesai) + '</div></div>' +
            '<div class="p-3 bg-slate-50 rounded-xl border border-slate-200"><div class="text-slate-500">Acuan</div><div class="font-bold mt-0.5 text-[11px]">' + escapeHtml(p.sumber) + '</div></div>' +
          '</div>' +
          '<div class="p-4 rounded-xl border border-slate-200 space-y-3">' +
            '<div class="text-xs font-bold text-slate-700">Capaian Fisik vs Keuangan (Pelaksana: ' + escapeHtml(p.pelaksana) + ')</div>' +
            '<div><div class="flex justify-between text-xs font-semibold mb-1"><span>Progres Fisik</span><span class="font-mono-num">' + p.fisik + '%</span></div><div class="progress-track progress-track-lg"><div class="progress-fill" style="width:' + p.fisik + '%;background:' + getBarColor(p.fisik, hasDev) + ';"></div></div></div>' +
            '<div><div class="flex justify-between text-xs font-semibold mb-1"><span>Progres Keuangan</span><span class="font-mono-num">' + p.keuangan + '% (' + fmtRpShort(Math.round(p.pagu * p.keuangan / 100)) + ')</span></div><div class="progress-track progress-track-lg"><div class="progress-fill" style="width:' + p.keuangan + '%;background:#1E6091;"></div></div></div>' +
          '</div>' +
          '<div class="p-3.5 rounded-xl ' + (hasDev ? 'bg-red-50 border border-red-200 text-red-900' : 'bg-sky-50 border border-sky-200 text-sky-900') + ' text-xs leading-relaxed">' +
            '<strong>Catatan Pengawasan:</strong> ' + escapeHtml(p.catatanPengawasan) +
          '</div>' +
          '<div><div class="text-xs font-bold uppercase tracking-wide text-slate-500 mb-1">Checklist Milestone</div><div class="border border-slate-200 rounded-xl px-4 py-1">' + milestonesHtml + '</div></div>' +
        '</div>',
      footerHtml:
        '<button type="button" class="btn btn-outline btn-sm" data-close-modal>Tutup</button>' +
        '<button type="button" class="btn btn-amber btn-sm" id="btn-report-this-prj"><i data-lucide="flag" class="w-4 h-4"></i>Laporkan Temuan Proyek Ini</button>'
    });

    document.getElementById('btn-report-this-prj').addEventListener('click', () => {
      state.prefillReport = {
        proyekId: p.id, kecamatan: p.kecamatan, kelurahan: p.kelurahan,
        kategori: p.sektor === 'Pendidikan' ? 'Pendidikan' : p.sektor === 'Kesehatan' ? 'Kesehatan' : p.sektor === 'Lingkungan Hidup' ? 'Lingkungan / Sampah' : p.sektor === 'Perumahan & RTH' ? 'RTH / Taman' : 'Jalan / Drainase',
        judul: 'Temuan Lapangan: ' + p.nama.slice(0, 48)
      };
      state.reportTab = 'kirim';
      closeModal();
      navigate('aspirasi');
      showToast('Formulir aduan telah diisi otomatis dari ' + p.id + '.', 'info');
    });
  }

  /* ------------------------------------------------------------------------
     VIEW 4: ASPIRASI & PENGADUAN WARGA
     ------------------------------------------------------------------------ */
  function renderAspirasi(container) {
    const tab = state.reportTab;
    container.innerHTML =
      '<div class="view-panel space-y-5">' +
        '<div class="tab-group" role="tablist" aria-label="Tab Aspirasi Warga">' +
          '<button type="button" role="tab" aria-selected="' + (tab === 'kirim') + '" class="tab-btn ' + (tab === 'kirim' ? 'is-active' : '') + '" data-rtab="kirim"><i data-lucide="send" class="w-4 h-4"></i>Kirim Laporan</button>' +
          '<button type="button" role="tab" aria-selected="' + (tab === 'lacak') + '" class="tab-btn ' + (tab === 'lacak' ? 'is-active' : '') + '" data-rtab="lacak"><i data-lucide="search" class="w-4 h-4"></i>Pantau &amp; Lacak (' + state.data.reports.length + ')</button>' +
        '</div>' +
        '<div id="aspirasi-subview"></div>' +
      '</div>';

    container.querySelectorAll('[data-rtab]').forEach((b) => {
      b.addEventListener('click', () => { state.reportTab = b.getAttribute('data-rtab'); renderAspirasi(container); });
    });

    const sub = document.getElementById('aspirasi-subview');
    if (tab === 'kirim') renderAspirasiForm(sub);
    else renderAspirasiList(sub);
    refreshIcons();
  }

  function renderAspirasiForm(el) {
    const pf = state.prefillReport || {};
    const initKec = pf.kecamatan || SEED.kecamatan[0].nama;
    const initKecObj = SEED.kecamatan.find((k) => k.nama === initKec) || SEED.kecamatan[0];
    const initKel = pf.kelurahan && initKecObj.kelurahan.includes(pf.kelurahan) ? pf.kelurahan : initKecObj.kelurahan[0];
    const categories = ['Jalan / Drainase', 'Pendidikan', 'Kesehatan', 'Lingkungan / Sampah', 'Lampu Jalan / PJU', 'RTH / Taman', 'Layanan Publik', 'Lainnya'];

    el.innerHTML =
      '<div class="grid grid-cols-1 lg:grid-cols-12 gap-5">' +
        '<form id="form-aduan" class="civic-card p-6 lg:col-span-8 space-y-4" novalidate>' +
          '<div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">' +
            '<div><h2 class="text-lg font-extrabold text-slate-900">Formulir Pengaduan &amp; Aspirasi Warga</h2><p class="text-xs text-slate-500">Laporan disimpan di browser Anda (<code>localStorage</code>) untuk simulasi penerbitan tiket.</p></div>' +
            '<span class="badge badge-sim">Simulasi Lokal</span>' +
          '</div>' +

          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">' +
            '<div class="sm:col-span-2">' +
              '<label class="field-label" for="rep-judul">Judul Laporan *</label>' +
              '<input id="rep-judul" type="text" class="field-input" value="' + escapeHtml(pf.judul || '') + '" placeholder="Contoh: Saluran air tersumbat di depan sekolah" />' +
              '<div class="field-error-text hidden" id="err-judul"></div>' +
            '</div>' +
            '<div>' +
              '<label class="field-label" for="rep-kategori">Kategori *</label>' +
              '<select id="rep-kategori" class="field-select">' + categories.map((c) => '<option value="' + escapeHtml(c) + '" ' + (pf.kategori === c ? 'selected' : '') + '>' + escapeHtml(c) + '</option>').join('') + '</select>' +
            '</div>' +
            '<div>' +
              '<label class="field-label" for="rep-proyek">Kaitkan Proyek (Opsional)</label>' +
              '<select id="rep-proyek" class="field-select"><option value="">— Tidak terkait proyek tertentu —</option>' +
                state.data.projects.map((p) => '<option value="' + escapeHtml(p.id) + '" ' + (pf.proyekId === p.id ? 'selected' : '') + '>' + escapeHtml(p.id + ' — ' + p.nama.slice(0, 40)) + '</option>').join('') +
              '</select>' +
            '</div>' +
            '<div>' +
              '<label class="field-label" for="rep-kec">Kecamatan (8 Resmi) *</label>' +
              '<select id="rep-kec" class="field-select">' + SEED.kecamatan.map((k) => '<option value="' + escapeHtml(k.nama) + '" ' + (k.nama === initKec ? 'selected' : '') + '>' + escapeHtml(k.nama) + '</option>').join('') + '</select>' +
            '</div>' +
            '<div>' +
              '<label class="field-label" for="rep-kel">Kelurahan (43 Resmi) *</label>' +
              '<select id="rep-kel" class="field-select">' + initKecObj.kelurahan.map((kl) => '<option value="' + escapeHtml(kl) + '" ' + (kl === initKel ? 'selected' : '') + '>' + escapeHtml(kl) + '</option>').join('') + '</select>' +
            '</div>' +
            '<div class="sm:col-span-2">' +
              '<label class="field-label" for="rep-lokasi">Patokan / Alamat Detail *</label>' +
              '<input id="rep-lokasi" type="text" class="field-input" placeholder="Nama jalan, RT/RW, atau patokan fasilitas umum" />' +
              '<div class="field-error-text hidden" id="err-lokasi"></div>' +
            '</div>' +
            '<div class="sm:col-span-2">' +
              '<label class="field-label" for="rep-deskripsi">Uraian Temuan / Aspirasi *</label>' +
              '<textarea id="rep-deskripsi" rows="4" class="field-textarea" placeholder="Jelaskan kondisi di lapangan, sejak kapan terjadi, dan dampaknya bagi warga..."></textarea>' +
              '<div class="field-error-text hidden" id="err-deskripsi"></div>' +
            '</div>' +
            '<div>' +
              '<label class="field-label" for="rep-pelapor">Nama Pelapor</label>' +
              '<input id="rep-pelapor" type="text" class="field-input" placeholder="Nama lengkap Anda" />' +
              '<label class="mt-2 inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer"><input id="rep-anonim" type="checkbox" class="rounded border-slate-300" /> Sembunyikan identitas (Kirim sebagai Anonim)</label>' +
              '<div class="field-error-text hidden" id="err-pelapor"></div>' +
            '</div>' +
            '<div>' +
              '<label class="field-label" for="rep-foto">Foto Bukti Lokal (Opsional)</label>' +
              '<input id="rep-foto" type="file" accept="image/*" class="field-input py-2 text-xs" />' +
              '<div class="field-hint">Pratinjau lokal via FileReader (tidak diunggah ke server).</div>' +
              '<div id="foto-preview" class="mt-2 hidden"></div>' +
            '</div>' +
          '</div>' +

          '<label class="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 cursor-pointer">' +
            '<input id="rep-setuju" type="checkbox" class="mt-0.5 rounded border-slate-300" />' +
            '<span>Saya memahami bahwa formulir ini adalah <strong>simulasi akademik PantauCilegon</strong> dan data tidak dikirim ke Pemkot Cilegon sebenarnya.</span>' +
          '</label>' +
          '<div class="field-error-text hidden" id="err-setuju"></div>' +

          '<div class="flex flex-wrap items-center justify-end gap-2 pt-2">' +
            '<button type="button" class="btn btn-outline btn-sm" id="btn-reset-form">Bersihkan Form</button>' +
            '<button type="submit" class="btn btn-primary"><i data-lucide="send" class="w-4 h-4"></i>Kirim &amp; Terbitkan Tiket</button>' +
          '</div>' +
        '</form>' +

        '<aside class="lg:col-span-4 space-y-4">' +
          '<div class="civic-card p-5 space-y-3">' +
            '<h3 class="text-sm font-extrabold text-slate-900">Cara Kerja Tiket Aduan</h3>' +
            '<div class="space-y-3 text-xs text-slate-600">' +
              '<div class="flex gap-2.5"><span class="badge badge-neutral shrink-0">1</span><span>Setelah dikirim, sistem menerbitkan nomor tiket unik format <code class="font-mono-num font-bold">PCG-2026-XXX</code>.</span></div>' +
              '<div class="flex gap-2.5"><span class="badge badge-info shrink-0">2</span><span>Aktifkan <strong>Mode Admin (Simulasi)</strong> di header untuk memverifikasi tiket &amp; menambahkan tanggapan OPD.</span></div>' +
              '<div class="flex gap-2.5"><span class="badge badge-success shrink-0">3</span><span>Warga lain dapat memberi dukungan (👍) pada laporan serupa di tab <strong>Pantau &amp; Lacak</strong>.</span></div>' +
            '</div>' +
          '</div>' +
          '<div class="civic-card p-5 bg-slate-50">' +
            '<div class="text-xs font-bold text-slate-700 mb-1">Kanal Resmi Pemkot Cilegon</div>' +
            '<p class="text-[11.5px] text-slate-600 leading-relaxed">Untuk pengaduan warga yang membutuhkan penanganan resmi nyata, silakan gunakan kanal resmi Pemerintah Kota Cilegon atau SP4N-LAPOR! (lapor.go.id).</p>' +
          '</div>' +
        '</aside>' +
      '</div>';

    // Clear prefill once consumed
    state.prefillReport = null;
    state.draftPhotoData = null;

    const kecSel = document.getElementById('rep-kec');
    const kelSel = document.getElementById('rep-kel');
    kecSel.addEventListener('change', () => {
      const kObj = SEED.kecamatan.find((k) => k.nama === kecSel.value) || SEED.kecamatan[0];
      kelSel.innerHTML = kObj.kelurahan.map((kl) => '<option value="' + escapeHtml(kl) + '">' + escapeHtml(kl) + '</option>').join('');
    });

    const anonChk = document.getElementById('rep-anonim');
    const pelInp = document.getElementById('rep-pelapor');
    anonChk.addEventListener('change', () => {
      pelInp.disabled = anonChk.checked;
      if (anonChk.checked) pelInp.value = '';
    });

    document.getElementById('rep-foto').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      const box = document.getElementById('foto-preview');
      if (!file) { state.draftPhotoData = null; box.classList.add('hidden'); return; }
      const reader = new FileReader();
      reader.onload = () => {
        const res = String(reader.result || '');
        state.draftPhotoData = file.size <= 350000 ? res : null;
        box.classList.remove('hidden');
        box.innerHTML = '<img src="' + res + '" alt="Pratinjau foto laporan" class="w-full h-32 object-cover rounded-lg border border-slate-200" />' +
          (file.size > 350000 ? '<div class="text-[10.5px] text-amber-700 mt-1">Foto &gt;350 KB hanya dipratinjau (tidak disimpan ke localStorage agar kuota browser aman).</div>' : '');
      };
      reader.readAsDataURL(file);
    });

    document.getElementById('btn-reset-form').addEventListener('click', () => {
      document.getElementById('form-aduan').reset();
      state.draftPhotoData = null;
      document.getElementById('foto-preview').classList.add('hidden');
      pelInp.disabled = false;
    });

    document.getElementById('form-aduan').addEventListener('submit', (e) => {
      e.preventDefault();
      const setErr = (id, inpId, msg) => {
        const err = document.getElementById(id);
        const inp = inpId ? document.getElementById(inpId) : null;
        if (msg) { err.textContent = msg; err.classList.remove('hidden'); if (inp) inp.classList.add('is-error'); return false; }
        err.classList.add('hidden'); if (inp) inp.classList.remove('is-error'); return true;
      };

      const judul = document.getElementById('rep-judul').value.trim();
      const lokasi = document.getElementById('rep-lokasi').value.trim();
      const deskripsi = document.getElementById('rep-deskripsi').value.trim();
      const anonim = anonChk.checked;
      const pelapor = pelInp.value.trim();
      const setuju = document.getElementById('rep-setuju').checked;

      let ok = true;
      ok = setErr('err-judul', 'rep-judul', judul.length < 8 ? 'Judul laporan minimal 8 karakter.' : '') && ok;
      ok = setErr('err-lokasi', 'rep-lokasi', lokasi.length < 4 ? 'Tuliskan patokan lokasi minimal 4 karakter.' : '') && ok;
      ok = setErr('err-deskripsi', 'rep-deskripsi', deskripsi.length < 15 ? 'Uraian temuan minimal 15 karakter.' : '') && ok;
      ok = setErr('err-pelapor', 'rep-pelapor', (!anonim && pelapor.length < 2) ? 'Isi nama pelapor atau centang opsi Anonim.' : '') && ok;
      ok = setErr('err-setuju', null, !setuju ? 'Centang kotak persetujuan simulasi akademik.' : '') && ok;
      if (!ok) return;

      const nextNum = state.data.reports.length + 1;
      const tiket = 'PCG-2026-' + String(nextNum).padStart(3, '0');
      const newReport = {
        tiket,
        tanggal: new Date().toISOString().slice(0, 10),
        judul,
        kategori: document.getElementById('rep-kategori').value,
        kecamatan: kecSel.value,
        kelurahan: kelSel.value,
        lokasiDetail: lokasi,
        deskripsi,
        pelapor: anonim ? 'Anonim (Warga)' : pelapor,
        anonim,
        status: 'Menunggu Verifikasi',
        proyekId: document.getElementById('rep-proyek').value,
        dukungan: 1,
        foto: state.draftPhotoData || null,
        timeline: [{ waktu: todayId(), status: 'Menunggu Verifikasi', catatan: 'Laporan berhasil disimpan ke localStorage & nomor tiket diterbitkan.' }]
      };

      state.data.reports.unshift(newReport);
      saveState();
      updateNavBadges();
      state.reportTab = 'lacak';
      renderAspirasi(document.getElementById('app-content'));

      openModal({
        kicker: 'Bukti Penerimaan (Simulasi)',
        title: 'Tiket Laporan Berhasil Diterbitkan!',
        maxWidth: '500px',
        bodyHtml:
          '<div class="text-center space-y-4">' +
            '<div class="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-100 text-emerald-700"><i data-lucide="check-circle-2" class="w-7 h-7"></i></div>' +
            '<div><div class="text-xs text-slate-500">Nomor Tiket Anda</div><div class="font-mono-num text-2xl font-extrabold text-[#0B3B5C] mt-0.5">' + escapeHtml(tiket) + '</div></div>' +
            '<div class="flex justify-center">' + makeQrSvg(tiket, 88) + '</div>' +
            '<p class="text-xs text-slate-600 leading-relaxed">Laporan <strong>&ldquo;' + escapeHtml(judul) + '&rdquo;</strong> di Kec. ' + escapeHtml(newReport.kecamatan) + ', Kel. ' + escapeHtml(newReport.kelurahan) + ' telah tersimpan. Anda dapat melacak atau memverifikasinya lewat <strong>Mode Admin (Simulasi)</strong>.</p>' +
          '</div>',
        footerHtml: '<button type="button" class="btn btn-primary btn-sm" data-close-modal>Lihat Daftar Tiket</button>'
      });
    });
  }

  function renderAspirasiList(el) {
    const f = state.reportFilters;
    let list = state.data.reports.slice();
    if (f.status !== 'Semua') list = list.filter((r) => r.status === f.status);
    if (f.kecamatan !== 'Semua') list = list.filter((r) => r.kecamatan === f.kecamatan);
    if (f.q.trim()) {
      const q = f.q.toLowerCase();
      list = list.filter((r) => r.tiket.toLowerCase().includes(q) || r.judul.toLowerCase().includes(q) || r.kelurahan.toLowerCase().includes(q));
    }

    el.innerHTML =
      '<div class="space-y-4">' +
        '<div class="civic-card p-4 grid grid-cols-1 md:grid-cols-12 gap-3">' +
          '<div class="md:col-span-5"><label class="field-label" for="rf-q">Lacak Tiket / Kata Kunci</label><input id="rf-q" type="text" class="field-input" value="' + escapeHtml(f.q) + '" placeholder="Mis. PCG-2026-001, banjir, lampu..." /></div>' +
          '<div class="md:col-span-4"><label class="field-label" for="rf-status">Status</label><select id="rf-status" class="field-select">' +
            ['Semua', 'Menunggu Verifikasi', 'Diverifikasi', 'Diproses', 'Selesai'].map((s) => '<option value="' + s + '" ' + (f.status === s ? 'selected' : '') + '>' + s + '</option>').join('') +
          '</select></div>' +
          '<div class="md:col-span-3"><label class="field-label" for="rf-kec">Kecamatan</label><select id="rf-kec" class="field-select">' +
            '<option value="Semua">Semua Kecamatan</option>' +
            SEED.kecamatan.map((k) => '<option value="' + escapeHtml(k.nama) + '" ' + (f.kecamatan === k.nama ? 'selected' : '') + '>' + escapeHtml(k.nama) + '</option>').join('') +
          '</select></div>' +
        '</div>' +

        '<div class="space-y-3">' +
          (list.length ? list.map((r) => {
            const upvoted = state.data.upvotedTickets.includes(r.tiket);
            return '<article class="civic-card civic-card-hover p-4 sm:p-5">' +
              '<div class="flex flex-wrap items-start justify-between gap-3">' +
                '<div class="min-w-0 flex-1 cursor-pointer" data-rep-open="' + escapeHtml(r.tiket) + '">' +
                  '<div class="flex flex-wrap items-center gap-2 mb-1">' +
                    '<span class="font-mono-num text-xs font-bold text-[#0B3B5C]">' + escapeHtml(r.tiket) + '</span>' +
                    getStatusBadge(r.status) +
                    '<span class="badge badge-neutral">' + escapeHtml(r.kategori) + '</span>' +
                  '</div>' +
                  '<h3 class="text-sm sm:text-[15px] font-bold text-slate-900">' + escapeHtml(r.judul) + '</h3>' +
                  '<p class="text-xs text-slate-600 mt-1 line-clamp-2">' + escapeHtml(r.deskripsi) + '</p>' +
                  '<div class="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-500">' +
                    '<span>📍 Kec. ' + escapeHtml(r.kecamatan) + ', Kel. ' + escapeHtml(r.kelurahan) + '</span>' +
                    '<span>Pelapor: ' + escapeHtml(r.pelapor) + '</span>' +
                    (r.proyekId ? '<span class="font-mono-num text-[#1E6091] font-semibold">🔗 ' + escapeHtml(r.proyekId) + '</span>' : '') +
                  '</div>' +
                '</div>' +
                '<div class="flex sm:flex-col items-center gap-2 shrink-0">' +
                  '<button type="button" class="btn btn-sm ' + (upvoted ? 'btn-primary' : 'btn-outline') + '" data-upvote="' + escapeHtml(r.tiket) + '">👍 <span class="font-mono-num">' + r.dukungan + '</span></button>' +
                  '<button type="button" class="btn btn-ghost btn-sm" data-rep-open="' + escapeHtml(r.tiket) + '">Timeline →</button>' +
                '</div>' +
              '</div>' +
            '</article>';
          }).join('') : '<div class="civic-card p-8 text-center text-slate-500">Tidak ada tiket laporan sesuai filter.</div>') +
        '</div>' +
      '</div>';

    document.getElementById('rf-q').addEventListener('input', (e) => { state.reportFilters.q = e.target.value; renderAspirasiList(el); document.getElementById('rf-q').focus(); });
    document.getElementById('rf-status').addEventListener('change', (e) => { state.reportFilters.status = e.target.value; renderAspirasiList(el); });
    document.getElementById('rf-kec').addEventListener('change', (e) => { state.reportFilters.kecamatan = e.target.value; renderAspirasiList(el); });
    el.querySelectorAll('[data-upvote]').forEach((b) => {
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        const tk = b.getAttribute('data-upvote');
        const rep = state.data.reports.find((x) => x.tiket === tk);
        if (!rep) return;
        const idx = state.data.upvotedTickets.indexOf(tk);
        if (idx >= 0) { state.data.upvotedTickets.splice(idx, 1); rep.dukungan = Math.max(0, rep.dukungan - 1); }
        else { state.data.upvotedTickets.push(tk); rep.dukungan += 1; showToast('Dukungan warga untuk ' + tk + ' tercatat!', 'success'); }
        saveState();
        renderAspirasiList(el);
      });
    });
    el.querySelectorAll('[data-rep-open]').forEach((b) => b.addEventListener('click', () => showReportModal(b.getAttribute('data-rep-open'))));
  }

  function showReportModal(tiket) {
    const r = state.data.reports.find((x) => x.tiket === tiket);
    if (!r) return;
    const tlHtml = (r.timeline || []).map((t) => {
      const dCls = t.status === 'Selesai' ? 'is-success' : t.status === 'Diproses' ? 'is-warning' : '';
      return '<div class="timeline-item"><span class="timeline-dot ' + dCls + '"></span>' +
        '<div class="flex items-center justify-between gap-2"><strong class="text-xs text-slate-900">' + escapeHtml(t.status) + '</strong><span class="font-mono-num text-[10.5px] text-slate-500">' + escapeHtml(t.waktu) + '</span></div>' +
        '<p class="text-xs text-slate-600 mt-0.5">' + escapeHtml(t.catatan) + '</p></div>';
    }).join('');

    openModal({
      kicker: r.tiket + ' • ' + r.kategori,
      title: r.judul,
      maxWidth: '660px',
      bodyHtml:
        '<div class="space-y-4">' +
          '<div class="flex flex-wrap items-center gap-2">' + getStatusBadge(r.status) + '<span class="badge badge-navy">Kec. ' + escapeHtml(r.kecamatan) + ', Kel. ' + escapeHtml(r.kelurahan) + '</span><span class="badge badge-neutral">Pelapor: ' + escapeHtml(r.pelapor) + '</span></div>' +
          '<p class="text-sm text-slate-700 leading-relaxed">' + escapeHtml(r.deskripsi) + '</p>' +
          '<div class="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-3"><strong>Patokan Lokasi:</strong> ' + escapeHtml(r.lokasiDetail) + '</div>' +
          (r.foto ? '<img src="' + r.foto + '" alt="Foto bukti laporan" class="w-full max-h-56 object-cover rounded-xl border border-slate-200" />' : '') +
          '<div><div class="text-xs font-bold uppercase tracking-wide text-slate-500 mb-3">Timeline Tindak Lanjut</div><div>' + tlHtml + '</div></div>' +
          (state.role === 'admin'
            ? '<div class="p-4 rounded-xl bg-amber-50 border border-amber-300 space-y-2.5">' +
                '<div class="text-xs font-extrabold text-amber-950">Tindakan Admin (Simulasi)</div>' +
                '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' +
                  '<select id="adm-rep-status" class="field-select">' + ['Menunggu Verifikasi', 'Diverifikasi', 'Diproses', 'Selesai'].map((s) => '<option value="' + s + '" ' + (r.status === s ? 'selected' : '') + '>' + s + '</option>').join('') + '</select>' +
                  '<input id="adm-rep-note" type="text" class="field-input" placeholder="Catatan tindak lanjut OPD..." />' +
                '</div>' +
                '<button type="button" class="btn btn-amber btn-sm" id="adm-rep-save">Simpan Status &amp; Timeline</button>' +
              '</div>'
            : '') +
        '</div>',
      footerHtml:
        '<button type="button" class="btn btn-outline btn-sm" data-close-modal>Tutup</button>' +
        (r.proyekId ? '<button type="button" class="btn btn-primary btn-sm" id="rep-jump-prj">Lihat Proyek ' + escapeHtml(r.proyekId) + '</button>' : '')
    });

    const jp = document.getElementById('rep-jump-prj');
    if (jp) jp.addEventListener('click', () => { closeModal(); showProjectModal(r.proyekId); });

    const admSave = document.getElementById('adm-rep-save');
    if (admSave) {
      admSave.addEventListener('click', () => {
        const st = document.getElementById('adm-rep-status').value;
        const note = document.getElementById('adm-rep-note').value.trim() || 'Status diperbarui oleh admin simulasi.';
        r.status = st;
        r.timeline.push({ waktu: todayId(), status: st, catatan: note });
        saveState(); updateNavBadges();
        closeModal();
        showToast('Tiket ' + r.tiket + ' diperbarui ke status ' + st + '.', 'success');
        renderApp();
      });
    }
  }

  /* ------------------------------------------------------------------------
     VIEW 5: DOKUMEN PUBLIK & CHANGELOG
     ------------------------------------------------------------------------ */
  function renderDokumen(container) {
    container.innerHTML =
      '<div class="view-panel space-y-6">' +
        sourceStripHtml() +
        '<section class="space-y-3">' +
          '<h2 class="text-lg font-extrabold text-slate-900">Katalog Dokumen &amp; Arsip Verifikasi</h2>' +
          '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
            SEED.documents.map((d) => {
              const badge = d.sumberTipe === 'resmi' ? '<span class="badge badge-official">Sumber Resmi</span>' : d.sumberTipe === 'rpjmd' ? '<span class="badge badge-rpjmd">RPJMD Resmi</span>' : '<span class="badge badge-sim">Simulasi</span>';
              return '<article class="civic-card p-5 flex flex-col justify-between gap-3">' +
                '<div>' +
                  '<div class="flex flex-wrap items-center justify-between gap-2 mb-2">' + badge + '<span class="font-mono-num text-[11px] text-slate-500">' + escapeHtml(d.tanggal) + ' • ' + escapeHtml(d.ukuran) + '</span></div>' +
                  '<h3 class="text-sm font-extrabold text-slate-900">' + escapeHtml(d.judul) + '</h3>' +
                  '<div class="font-mono-num text-[11px] text-[#1E6091] mt-0.5">' + escapeHtml(d.nomor) + '</div>' +
                  '<p class="text-xs text-slate-600 mt-2 leading-relaxed">' + escapeHtml(d.ringkasan) + '</p>' +
                '</div>' +
                '<div class="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">' +
                  '<span class="font-mono-num text-[10.5px] text-slate-400">SHA: ' + escapeHtml(d.hash.slice(0, 12)) + '…</span>' +
                  '<button type="button" class="btn btn-outline btn-sm" data-doc-print="' + escapeHtml(d.id) + '"><i data-lucide="printer" class="w-3.5 h-3.5"></i>Pratinjau &amp; Cetak</button>' +
                '</div>' +
              '</article>';
            }).join('') +
          '</div>' +
        '</section>' +

        '<section class="civic-card p-5 space-y-4">' +
          '<div><h2 class="text-lg font-extrabold text-slate-900">Arsip Dokumen Keuangan dan Perencanaan 2025–2026</h2><p class="text-xs text-slate-600 mt-1">Sepuluh dokumen sumber tersedia dalam katalog. Tombol Buka Folder PDF mengarah ke folder Google Drive sumber; pilih dokumen di sana untuk melihat atau mengunduh PDF asli. Tautan folder bukan tautan unduhan langsung per dokumen.</p></div>' +
          '<div class="grid grid-cols-1 md:grid-cols-2 gap-3"><div><label class="field-label" for="archive-search">Cari dokumen</label><input id="archive-search" class="field-input" type="search" placeholder="Cari judul, instansi, atau isi dokumen..."></div><div><label class="field-label" for="archive-category">Kategori dokumen</label><select id="archive-category" class="field-select"><option value="">Semua kategori</option><option>Laporan Realisasi Anggaran</option><option>Laporan Perangkat Daerah</option><option>Dokumen Perencanaan</option><option>Dokumen Penganggaran</option><option>Regulasi Anggaran</option><option>Statistik Daerah</option></select></div></div>' +
          '<div id="official-archive-list" class="grid grid-cols-1 md:grid-cols-2 gap-3"></div>' +
        '</section>' +
        '<section class="civic-card p-6">' +
          '<div class="flex items-center justify-between mb-4"><h2 class="text-lg font-extrabold text-slate-900">Changelog Pembaruan Data &amp; Sistem</h2><span class="font-mono-num text-xs text-slate-500">Total ' + state.data.changelog.length + ' entri</span></div>' +
          '<div>' +
            state.data.changelog.map((c, idx) =>
              '<div class="timeline-item"><span class="timeline-dot ' + (idx === 0 ? 'is-success' : '') + '"></span>' +
                '<div class="flex flex-wrap items-center gap-2">' +
                  '<span class="font-mono-num text-xs font-extrabold text-[#0B3B5C]">' + escapeHtml(c.versi) + '</span>' +
                  '<span class="badge badge-navy">' + escapeHtml(c.tipe) + '</span>' +
                  '<span class="font-mono-num text-[11px] text-slate-500">' + escapeHtml(c.tanggal) + '</span>' +
                '</div>' +
                '<div class="text-sm font-bold text-slate-900 mt-1">' + escapeHtml(c.judul) + '</div>' +
                '<p class="text-xs text-slate-600 mt-0.5 leading-relaxed">' + escapeHtml(c.deskripsi) + '</p>' +
              '</div>'
            ).join('') +
          '</div>' +
        '</section>' +
      '</div>';


    const archive = (window.PANTAU_LRA && window.PANTAU_LRA.documents) || [];
    const archiveList = container.querySelector('#official-archive-list');
    const archiveSearch = container.querySelector('#archive-search');
    const archiveCategory = container.querySelector('#archive-category');
    function drawArchive() {
      if (!archiveList) return;
      const q = (archiveSearch.value || '').toLowerCase().trim();
      const cat = archiveCategory.value;
      const filtered = archive.filter((d) => (!cat || d.category === cat) && (!q || [d.title,d.issuer,d.status,d.summary,d.category].join(' ').toLowerCase().includes(q)));
      archiveList.innerHTML = filtered.length ? filtered.map((d) =>
        '<article class="archive-document-card"><div class="flex flex-wrap items-center gap-2 mb-2"><span class="badge badge-official">' + escapeHtml(d.category) + '</span><span class="badge badge-neutral">' + escapeHtml(d.status) + '</span></div><h3 class="font-extrabold text-sm text-slate-900">' + escapeHtml(d.title) + '</h3><p class="text-xs text-slate-500 mt-1">Penerbit: ' + escapeHtml(d.issuer) + '</p><p class="text-sm text-slate-600 mt-2">' + escapeHtml(d.summary) + '</p><div class="mt-4 flex flex-wrap gap-2"><a class="btn btn-primary btn-sm" href="' + escapeHtml((window.PANTAU_LRA && window.PANTAU_LRA.sourceFolderUrl) || "https://drive.google.com/drive/folders/1-4lG3GtOIJBAaMF73aBOypfomH09MYtY") + '" target="_blank" rel="noopener noreferrer"><i data-lucide="folder-open" class="w-3.5 h-3.5"></i> Buka Folder PDF</a><span class="text-xs text-slate-500 self-center">PDF asli • Google Drive</span></div></article>'
      ).join('') : '<p class="text-sm text-slate-500">Tidak ada dokumen yang sesuai dengan pencarian.</p>';
    }
    if (archiveSearch && archiveCategory) {
      archiveSearch.addEventListener('input', drawArchive);
      archiveCategory.addEventListener('change', drawArchive);
      drawArchive();
    }

    container.querySelectorAll('[data-doc-print]').forEach((b) => {
      b.addEventListener('click', () => {
        const d = SEED.documents.find((x) => x.id === b.getAttribute('data-doc-print'));
        if (!d) return;
        openPrintPreview({
          docTitle: d.judul,
          docNumber: d.nomor,
          sourceLabel: d.kategori,
          metaPairs: [['Kode Arsip', d.id], ['Tanggal', d.tanggal], ['Format Asal', d.ukuran], ['Hash Ref.', d.hash.slice(0, 16) + '…']],
          tableHtml: '<div style="font-size:12.5px;line-height:1.6;padding:12px 14px;border:1px solid #CBD5E1;border-radius:8px;background:#F8FAFC;">' + escapeHtml(d.ringkasan) + '</div>',
          hashSeed: d.hash
        });
      });
    });
    refreshIcons();
  }

  /* ------------------------------------------------------------------------
     VIEW 6: TENTANG, PANDUAN & FAQ
     ------------------------------------------------------------------------ */
  function renderTentang(container) {
    const cp = SEED.meta.cityProfile;
    container.innerHTML =
      '<div class="view-panel space-y-6">' +
        '<section class="civic-card p-6 space-y-3">' +
          '<div class="flex flex-wrap items-center gap-2"><span class="badge badge-official">Ilmu Pemerintahan</span><span class="badge badge-rpjmd">Kode BPS 3672</span></div>' +
          '<h2 class="text-xl font-extrabold text-slate-900">Tentang PantauCilegon v2.0.0</h2>' +
          '<p class="text-sm text-slate-600 leading-relaxed">' + escapeHtml(SEED.meta.disclaimer) + '</p>' +
          '<div class="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">' +
            '<div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200"><div class="text-[11px] text-slate-500">Luas Daratan</div><div class="font-mono-num text-lg font-extrabold">' + cp.luasKm2.toLocaleString('id-ID') + ' km²</div></div>' +
            '<div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200"><div class="text-[11px] text-slate-500">Wilayah Administratif</div><div class="font-mono-num text-lg font-extrabold">8 Kec / 43 Kel</div></div>' +
            '<div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200"><div class="text-[11px] text-slate-500">Penduduk (RPJMD 2020)</div><div class="font-mono-num text-lg font-extrabold">' + fmtNum(cp.penduduk2020) + '</div></div>' +
            '<div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200"><div class="text-[11px] text-slate-500">Target IPM 2026</div><div class="font-mono-num text-lg font-extrabold text-emerald-700">' + cp.ipmTarget2026.toLocaleString('id-ID') + '</div></div>' +
          '</div>' +
        '</section>' +

        '<section class="civic-card overflow-hidden">' +
          '<div class="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">' +
            '<div><h2 class="text-base font-extrabold text-slate-900">Profil Resmi 8 Kecamatan &amp; 43 Kelurahan Kota Cilegon</h2><p class="text-xs text-slate-500">Sumber: Tabel II-1 &amp; II-2 RPJMD Kota Cilegon 2021–2026 (RTRW 2020–2040).</p></div>' +
            '<span class="badge badge-rpjmd">Resmi</span>' +
          '</div>' +
          '<div class="table-wrap"><table class="civic-table" style="min-width:740px;"><thead><tr><th>Kecamatan</th><th>Pusat Kec.</th><th class="text-right">Luas (Ha)</th><th class="text-right">Penduduk 2020</th><th class="text-right">Kepadatan/km²</th><th>Daftar Kelurahan (Total 43)</th></tr></thead><tbody>' +
            SEED.kecamatan.map((k) =>
              '<tr><td class="font-bold text-slate-900">' + escapeHtml(k.nama) + '</td><td class="text-xs">' + escapeHtml(k.pusat) + '</td><td class="text-right font-mono-num">' + k.luasHa.toLocaleString('id-ID') + '</td><td class="text-right font-mono-num">' + fmtNum(k.penduduk2020) + '</td><td class="text-right font-mono-num">' + fmtNum(k.kepadatan2020) + '</td><td class="text-[11.5px] text-slate-600">' + escapeHtml(k.kelurahan.join(', ')) + ' <span class="badge badge-neutral ml-1">' + k.kelurahan.length + '</span></td></tr>'
            ).join('') +
          '</tbody></table></div>' +
        '</section>' +

        '<section class="civic-card p-6 space-y-3">' +
          '<h2 class="text-base font-extrabold text-slate-900">Pertanyaan Umum (FAQ)</h2>' +
          [
            ['Apakah semua angka APBD 2026 di aplikasi ini asli?', 'Angka makro APBD TA 2026 (Pendapatan Rp 1,94 T, Belanja Rp 2,00 T, PAD Rp 1,03 T, Transfer Rp 905,20 M, Belanja Operasi Rp 1,81 T, Belanja Modal Rp 187,77 M, BTT Rp 3,65 M, Pembiayaan Netto Rp 66 M, SILPA Rp 0) diambil langsung dari Perda Kota Cilegon Nomor 8 Tahun 2025 & Lampiran I. Adapun rincian per 10 OPD, serapan berjalan, dan 16 proyek merupakan simulasi akademik yang dikalibrasi terhadap total resmi tersebut.'],
            ['Mengapa ada catatan selisih Rp 1,5 Miliar pada Belanja Bantuan Sosial?', 'Pada batang tubuh Perda 8/2025 Pasal 8 ayat (7) tertulis Rp 11.805.860.000, sedangkan pada Lampiran I (kode 5.1.06, cetak SIPD-RI) tertulis Rp 10.305.860.000. Penjumlahan yang cocok tepat dengan total Belanja Operasi Rp 1.810.422.260.462 adalah angka Lampiran I. Catatan ini ditampilkan sebagai praktik audit keterbukaan informasi akademik.'],
            ['Bagaimana cara menguji fitur verifikasi admin?', 'Klik tombol "Mode Admin (Simulasi)" pada bilah atas kanan. Menu Panel Admin akan terbuka sehingga Anda dapat mengubah status laporan, memperbarui progres proyek, menambah changelog, mengekspor JSON, atau mereset data simulasi.'],
            ['Apakah data laporan yang saya kirim tersimpan di internet?', 'Tidak. Seluruh interaksi laporan baru, dukungan warga (upvote), dan perubahan admin disimpan secara lokal di browser Anda (localStorage) tanpa server backend.']
          ].map((qa) =>
            '<details class="faq-item border border-slate-200 rounded-xl px-4 py-3 bg-slate-50/50">' +
              '<summary class="flex items-center justify-between gap-2 text-sm font-bold text-slate-900"><span>' + escapeHtml(qa[0]) + '</span><i data-lucide="chevron-down" class="faq-chevron w-4 h-4 text-slate-500 shrink-0"></i></summary>' +
              '<p class="mt-2 text-xs text-slate-600 leading-relaxed">' + escapeHtml(qa[1]) + '</p>' +
            '</details>'
          ).join('') +
          '<div class="pt-2"><a href="design-system.html" target="_blank" rel="noopener" class="btn btn-outline btn-sm"><i data-lucide="palette" class="w-4 h-4"></i>Buka Living Design System Showcase</a></div>' +
        '</section>' +
      '</div>';
    refreshIcons();
  }

  /* ------------------------------------------------------------------------
     VIEW 7: PANEL ADMIN (SIMULASI)
     ------------------------------------------------------------------------ */
  function renderAdmin(container) {
    const t = state.adminTab;
    container.innerHTML =
      '<div class="view-panel space-y-5">' +
        '<div class="flex flex-wrap items-center justify-between gap-3">' +
          '<div class="tab-group" role="tablist">' +
            '<button type="button" class="tab-btn ' + (t === 'laporan' ? 'is-active' : '') + '" data-atab="laporan">Verifikasi Laporan</button>' +
            '<button type="button" class="tab-btn ' + (t === 'proyek' ? 'is-active' : '') + '" data-atab="proyek">Update Progres Proyek</button>' +
            '<button type="button" class="tab-btn ' + (t === 'changelog' ? 'is-active' : '') + '" data-atab="changelog">Changelog &amp; Reset</button>' +
          '</div>' +
          '<div class="flex gap-2">' +
            '<button type="button" class="btn btn-outline btn-sm" id="adm-export-json"><i data-lucide="download" class="w-4 h-4"></i>Ekspor JSON</button>' +
            '<button type="button" class="btn btn-danger-outline btn-sm" id="adm-reset-btn"><i data-lucide="rotate-ccw" class="w-4 h-4"></i>Reset Simulasi</button>' +
          '</div>' +
        '</div>' +
        '<div id="admin-subview"></div>' +
      '</div>';

    container.querySelectorAll('[data-atab]').forEach((b) => b.addEventListener('click', () => { state.adminTab = b.getAttribute('data-atab'); renderAdmin(container); }));
    document.getElementById('adm-export-json').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state.data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = 'pantaucilegon-state-backup.json'; a.click(); URL.revokeObjectURL(url);
      showToast('Backup JSON berhasil diunduh.', 'success');
    });
    document.getElementById('adm-reset-btn').addEventListener('click', () => {
      openModal({
        kicker: 'Konfirmasi Reset',
        title: 'Kembalikan Semua Data ke Awal?',
        maxWidth: '460px',
        bodyHtml: '<p class="text-sm text-slate-600">Seluruh laporan warga baru, dukungan, perubahan progres proyek, dan changelog tambahan di <code>localStorage</code> akan dihapus dan dikembalikan ke dataset awal.</p>',
        footerHtml: '<button type="button" class="btn btn-outline btn-sm" data-close-modal>Batal</button><button type="button" class="btn btn-amber btn-sm" id="confirm-reset-yes">Ya, Reset Sekarang</button>'
      });
      document.getElementById('confirm-reset-yes').addEventListener('click', () => {
        localStorage.removeItem(STORAGE_KEY);
        state.data = cloneSeed();
        closeModal();
        showToast('Dataset simulasi berhasil direset ke kondisi awal.', 'success');
        renderApp();
      });
    });

    const sub = document.getElementById('admin-subview');
    if (t === 'laporan') {
      sub.innerHTML = '<div class="civic-card overflow-hidden"><div class="table-wrap"><table class="civic-table" style="min-width:740px;"><thead><tr><th>Tiket</th><th>Judul &amp; Lokasi</th><th>Status Saat Ini</th><th>Aksi Verifikasi</th></tr></thead><tbody>' +
        state.data.reports.map((r) =>
          '<tr><td class="font-mono-num text-xs font-bold">' + escapeHtml(r.tiket) + '</td>' +
          '<td><div class="font-bold text-slate-900">' + escapeHtml(r.judul) + '</div><div class="text-[11px] text-slate-500">Kec. ' + escapeHtml(r.kecamatan) + ' • ' + escapeHtml(r.pelapor) + '</div></td>' +
          '<td>' + getStatusBadge(r.status) + '</td>' +
          '<td><button type="button" class="btn btn-amber btn-sm" data-adm-rep="' + escapeHtml(r.tiket) + '">Kelola</button></td></tr>'
        ).join('') +
      '</tbody></table></div></div>';
      sub.querySelectorAll('[data-adm-rep]').forEach((b) => b.addEventListener('click', () => showReportModal(b.getAttribute('data-adm-rep'))));
    } else if (t === 'proyek') {
      sub.innerHTML = '<div class="civic-card overflow-hidden"><div class="table-wrap"><table class="civic-table" style="min-width:820px;"><thead><tr><th>Kode</th><th>Proyek</th><th style="width:110px;">Fisik (%)</th><th style="width:110px;">Keuangan (%)</th><th>Status</th><th>Simpan</th></tr></thead><tbody>' +
        state.data.projects.map((p) =>
          '<tr><td class="font-mono-num text-xs font-bold">' + escapeHtml(p.id) + '</td>' +
          '<td><div class="font-bold text-slate-900 text-xs">' + escapeHtml(p.nama) + '</div><div class="text-[11px] text-slate-500">Kec. ' + escapeHtml(p.kecamatan) + '</div></td>' +
          '<td><input type="number" min="0" max="100" value="' + p.fisik + '" class="field-input font-mono-num py-1.5 text-xs" style="min-height:34px;" id="pf_' + escapeHtml(p.id) + '" /></td>' +
          '<td><input type="number" min="0" max="100" value="' + p.keuangan + '" class="field-input font-mono-num py-1.5 text-xs" style="min-height:34px;" id="pk_' + escapeHtml(p.id) + '" /></td>' +
          '<td>' + getStatusBadge(p.status) + '</td>' +
          '<td><button type="button" class="btn btn-primary btn-sm" data-save-prj="' + escapeHtml(p.id) + '">Simpan</button></td></tr>'
        ).join('') +
      '</tbody></table></div></div>';
      sub.querySelectorAll('[data-save-prj]').forEach((b) => {
        b.addEventListener('click', () => {
          const id = b.getAttribute('data-save-prj');
          const p = state.data.projects.find((x) => x.id === id);
          if (!p) return;
          const fisik = Math.max(0, Math.min(100, Number(document.getElementById('pf_' + id).value) || 0));
          const keu = Math.max(0, Math.min(100, Number(document.getElementById('pk_' + id).value) || 0));
          p.fisik = fisik; p.keuangan = keu;
          if (fisik >= 100) p.status = 'Selesai';
          else if (keu - fisik >= 12) p.status = 'Perlu Evaluasi';
          else if (fisik < 25 && keu < 25) p.status = 'Perencanaan';
          else p.status = 'Dalam Pengerjaan';
          saveState();
          showToast(id + ' diperbarui (Fisik ' + fisik + '%, Keuangan ' + keu + '% → ' + p.status + ').', 'success');
          renderAdmin(container);
        });
      });
    } else {
      sub.innerHTML =
        '<form id="adm-cl-form" class="civic-card p-6 space-y-4 max-w-2xl">' +
          '<h3 class="text-base font-extrabold text-slate-900">Tambah Catatan Changelog</h3>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
            '<div><label class="field-label">Versi</label><input id="cl-ver" class="field-input font-mono-num" placeholder="v2.1.0" required /></div>' +
            '<div><label class="field-label">Tipe</label><select id="cl-type" class="field-select"><option>Pembaruan Data</option><option>Fitur Baru</option><option>Perbaikan Bug</option><option>Audit Akademik</option></select></div>' +
          '</div>' +
          '<div><label class="field-label">Judul Perubahan</label><input id="cl-title" class="field-input" placeholder="Mis. Penyesuaian realisasi Triwulan I..." required /></div>' +
          '<div><label class="field-label">Deskripsi Singkat</label><textarea id="cl-desc" rows="3" class="field-textarea" required></textarea></div>' +
          '<button type="submit" class="btn btn-amber btn-sm">Tambahkan ke Timeline Changelog</button>' +
        '</form>';
      document.getElementById('adm-cl-form').addEventListener('submit', (e) => {
        e.preventDefault();
        state.data.changelog.unshift({
          versi: document.getElementById('cl-ver').value.trim() || 'v2.x',
          tanggal: todayId(),
          tipe: document.getElementById('cl-type').value,
          judul: document.getElementById('cl-title').value.trim(),
          deskripsi: document.getElementById('cl-desc').value.trim()
        });
        saveState();
        showToast('Catatan changelog baru ditambahkan.', 'success');
        e.target.reset();
      });
    }
    refreshIcons();
  }

  /* ------------------------------------------------------------------------
     Main Render Dispatch & Global Events
     ------------------------------------------------------------------------ */
  function renderApp() {
    destroyCharts();
    syncHeaderUI();
    const root = document.getElementById('app-content');
    if (state.route === 'beranda') renderBeranda(root);
    else if (state.route === 'anggaran') renderAnggaran(root);
    else if (state.route === 'monitoring') renderMonitoring(root);
    else if (state.route === 'aspirasi') renderAspirasi(root);
    else if (state.route === 'dokumen') renderDokumen(root);
    else if (state.route === 'tentang') renderTentang(root);
    else if (state.route === 'admin') renderAdmin(root);
    refreshIcons();
  }

  function bindGlobalEvents() {
    document.querySelectorAll('[data-nav]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        navigate(el.getAttribute('data-nav'));
      });
    });

    window.addEventListener('hashchange', () => navigate(window.location.hash));

    // Mobile sidebar
    const sidebar = document.getElementById('app-sidebar');
    const sBack = document.getElementById('sidebar-backdrop');
    const openSb = () => { sidebar.classList.add('is-open'); sBack.classList.add('is-open'); };
    const closeSb = () => { sidebar.classList.remove('is-open'); sBack.classList.remove('is-open'); };
    document.getElementById('sidebar-open-btn').addEventListener('click', openSb);
    document.getElementById('sidebar-close-btn').addEventListener('click', closeSb);
    sBack.addEventListener('click', closeSb);

    // Year selector
    document.getElementById('global-year-select').addEventListener('change', (e) => {
      state.year = Number(e.target.value) === 2025 ? 2025 : 2026;
      showToast('Menampilkan data Tahun Anggaran ' + state.year + '.', 'info');
      renderApp();
    });

    // Role switch
    document.getElementById('role-warga-btn').addEventListener('click', () => {
      if (state.role === 'warga') return;
      state.role = 'warga';
      if (state.route === 'admin') state.route = 'beranda';
      showToast('Beralih ke Mode Warga.', 'info');
      renderApp();
    });
    document.getElementById('role-admin-btn').addEventListener('click', () => {
      if (state.role === 'admin') return;
      state.role = 'admin';
      showToast('Mode Admin (Simulasi) aktif! Menu Panel Admin muncul di sidebar.', 'warning');
      renderApp();
    });
    document.getElementById('exit-admin-btn').addEventListener('click', () => {
      state.role = 'warga';
      if (state.route === 'admin') state.route = 'beranda';
      showToast('Kembali ke Mode Warga.', 'info');
      renderApp();
    });

    // Close drawer/modal
    document.getElementById('drawer-close-btn').addEventListener('click', closeDrawer);
    document.getElementById('drawer-backdrop').addEventListener('click', (e) => { if (e.target.id === 'drawer-backdrop') closeDrawer(); });
    document.getElementById('modal-close-btn').addEventListener('click', closeModal);
    document.getElementById('modal-backdrop').addEventListener('click', (e) => { if (e.target.id === 'modal-backdrop') closeModal(); });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { closeModal(); closeDrawer(); closeSb(); }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    bindGlobalEvents();
    const initialRoute = (window.location.hash || '#beranda').replace(/^#/, '');
    state.route = ROUTE_META[initialRoute] && initialRoute !== 'admin' ? initialRoute : 'beranda';
    renderApp();
  });
})();
