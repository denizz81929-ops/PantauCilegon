/* Data LRA dan metadata dokumen PantauCilegon.
   Nilai realisasi disajikan terpisah menurut jenis laporan dan periode. */
window.PANTAU_LRA = {
  periods: [
    {
      id: "audited-2025", label: "LRA Kota Cilegon TA 2025 (Audited)", period: "1 Januari–31 Desember 2025",
      status: "Audited", source: "LRA Kota Cilegon 2025 dan 2024 (Audited)",
      revenue: 2123104073761.14, revenueBudget: 2150509637554,
      pad: 975582124301.14, padBudget: 921833438491,
      expense: 2021407801255.14, expenseBudget: 2175254764787,
      surplus: 101696272506
    },
    {
      id: "consolidated-apr-2026", label: "LRA Konsolidasi per 30 April 2026", period: "1 Januari–30 April 2026",
      status: "Konsolidasi sementara", source: "LRA Konsolidasi per 30 April 2026",
      revenue: 495697397294, revenueBudget: 1935841743000,
      pad: 246097778900, padBudget: 1030644278423,
      expense: 465581900343, expenseBudget: 2001841743000,
      surplus: 30115496951
    }
  ],
  documents: [
    {id:"lra-konsolidasi-2025",title:"LRA Konsolidasi Kota Cilegon Tahun 2025",category:"Laporan Realisasi Anggaran",issuer:"Pemerintah Kota Cilegon",status:"Laporan konsolidasi",summary:"Laporan realisasi anggaran pemerintah daerah secara konsolidasi untuk tahun anggaran 2025. Seri ini harus dibaca terpisah dari LRA audited dan laporan lingkup perangkat daerah."},
    {id:"lra-audited-2025",title:"LRA Kota Cilegon Tahun 2025 dan 2024 (Audited)",category:"Laporan Realisasi Anggaran",issuer:"Pemerintah Kota Cilegon",status:"Audited",summary:"Laporan realisasi anggaran dua tahun yang telah diaudit. Menjadi rujukan utama untuk perbandingan realisasi pendapatan, PAD, belanja, dan surplus/defisit tahun 2025."},
    {id:"lra-bpkpad-2025",title:"LRA BPKPAD Kota Cilegon Tahun Anggaran 2025",category:"Laporan Perangkat Daerah",issuer:"BPKPAD Kota Cilegon",status:"Laporan perangkat daerah",summary:"Laporan realisasi pada lingkup BPKPAD. Cakupan akun dan pagunya berbeda dari LRA pemerintah kota sehingga tidak boleh dijumlahkan atau dibandingkan langsung sebagai total APBD."},
    {id:"lra-konsolidasi-apr-2026",title:"LRA Konsolidasi per 30 April 2026",category:"Laporan Realisasi Anggaran",issuer:"Pemerintah Kota Cilegon",status:"Realisasi berjalan",summary:"Realisasi kumulatif sampai 30 April 2026. Angka ini merupakan capaian empat bulan pertama, bukan realisasi satu tahun penuh."},
    {id:"rkpd-2026-i",title:"RKPD Kota Cilegon Tahun 2026 — Buku I",category:"Dokumen Perencanaan",issuer:"Pemerintah Kota Cilegon",status:"Dokumen perencanaan",summary:"Dokumen rencana kerja pemerintah daerah yang memuat arah kebijakan, evaluasi pembangunan, dan kerangka umum perencanaan daerah tahun 2026."},
    {id:"rkpd-2026-ii",title:"RKPD Kota Cilegon Tahun 2026 — Buku II",category:"Dokumen Perencanaan",issuer:"Pemerintah Kota Cilegon",status:"Dokumen perencanaan",summary:"Bagian lanjutan RKPD yang memuat rincian rencana kerja, program, kegiatan, dan target pembangunan perangkat daerah tahun 2026."},
    {id:"kua-2026",title:"Kebijakan Umum Anggaran (KUA) TA 2026",category:"Dokumen Penganggaran",issuer:"Pemerintah Kota Cilegon",status:"Dokumen penganggaran",summary:"Dokumen kebijakan umum anggaran yang menjadi landasan penyusunan prioritas dan plafon anggaran sementara tahun anggaran 2026."},
    {id:"ppas-2026",title:"Prioritas dan Plafon Anggaran Sementara (PPAS) TA 2026",category:"Dokumen Penganggaran",issuer:"Pemerintah Kota Cilegon",status:"Dokumen penganggaran",summary:"Dokumen yang menjabarkan prioritas pembangunan dan plafon anggaran sementara sebagai dasar pembahasan rancangan APBD 2026."}
  ]
};