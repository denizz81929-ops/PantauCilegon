/* ==========================================================================
   PantauCilegon — Dataset Terverifikasi (Perda 8/2025 & RPJMD 2021–2026)
   + Data Simulasi Akademik Terkalibrasi untuk Rincian OPD, Proyek & Aduan
   ========================================================================== */

window.PANTAU_SEED = {
  "meta": {
    "appName": "PantauCilegon",
    "version": "2.0.0",
    "lastUpdated": "2026-12-29",
    "bpsCode": "3672",
    "cityProfile": {
      "luasHa": 16258.53,
      "luasKm2": 162.59,
      "jumlahKecamatan": 8,
      "jumlahKelurahan": 43,
      "jumlahRW": 298,
      "jumlahRT": 1189,
      "penduduk2020": 441490,
      "kepadatan2020": 2515,
      "industriPdrbPct2020": 54.7,
      "ipm2020": 73.05,
      "ipmTarget2026": 74.41,
      "kemiskinan2020": 3.69,
      "kemiskinanTarget2026": 3.11,
      "tpt2020": 12.69,
      "tptTarget2026": 8.62,
      "koordinat": "5°52'24\"–6°04'07\" LS, 105°54'05\"–106°05'11\" BT",
      "visiRpjmd": "Terwujudnya Cilegon Baru, Modern dan Bermartabat",
      "misiRpjmd": [
        "Menghadirkan pemerintahan daerah yang profesional dan akuntabel",
        "Mewujudkan pendidikan yang berkualitas",
        "Meningkatkan pelayanan kesehatan",
        "Mewujudkan kesejahteraan yang merata",
        "Mewujudkan masyarakat berperadaban"
      ]
    },
    "disclaimer": "Prototipe akademik Ilmu Pemerintahan (bukan portal resmi Pemkot Cilegon). Angka makro APBD TA 2026 bersumber dari Perda Kota Cilegon Nomor 8 Tahun 2025 & Lampiran I; data demografi, IKU/IKD, historis 2016–2020 & proyeksi bersumber dari Perda Nomor 7 Tahun 2021 (RPJMD 2021–2026 Buku I). Adapun rincian pagu per 10 OPD (dikalibrasi ke total belanja resmi Rp 2,00 T), % serapan real-time, progres fisik 16 proyek, pelaksana/kontraktor, dokumen audit simulasi, serta 8 aduan awal warga bersifat simulasi akademik."
  },
  "officialApbd2026": {
    "dasarHukum": "Peraturan Daerah Kota Cilegon Nomor 8 Tahun 2025 tentang APBD TA 2026",
    "tanggalPenetapan": "31 Desember 2025",
    "noreg": "11,67/2025",
    "sipdCetak": "2026-01-07 09:52:57",
    "waliKota": "Robinsar",
    "pltSekda": "Ahmad Aziz Setia Ade Putra",
    "auditNote": "Rekonsiliasi Naskah vs Lampiran I: Pada batang tubuh Pasal 8 ayat (7) tertulis Belanja Bantuan Sosial sebesar Rp 11.805.860.000, sedangkan pada Lampiran I (kode 5.1.06, cetakan SIPD-RI) tertulis Rp 10.305.860.000 (selisih Rp 1.500.000.000). Penjumlahan yang tepat dengan total Belanja Operasi (Rp 1.810.422.260.462) dan total Belanja Daerah (Rp 2.001.841.743.000) adalah angka Lampiran I. Selain itu, Pasal 8 ayat (3) memuat nilai Rp 737.947.497.566 tanpa menuliskan label 'belanja barang dan jasa' secara redaksional (teridentifikasi sebagai kode 5.1.02 di Lampiran I).",
    "totals": {
      "pendapatan": 1935841743000,
      "pad": 1030644278423,
      "transfer": 905197464577,
      "lainPendapatan": 0,
      "belanja": 2001841743000,
      "belanjaOperasi": 1810422260462,
      "belanjaModal": 187771148038,
      "btt": 3648334500,
      "belanjaTransfer": 0,
      "surplusDefisit": -66000000000,
      "penerimaanPembiayaan": 71000000000,
      "pengeluaranPembiayaan": 5000000000,
      "pembiayaanNetto": 66000000000,
      "silpa": 0
    },
    "rows": [
      {
        "kode": "4",
        "uraian": "PENDAPATAN DAERAH",
        "jumlah": 1935841743000,
        "level": 0
      },
      {
        "kode": "4.1",
        "uraian": "Pendapatan Asli Daerah (PAD)",
        "jumlah": 1030644278423,
        "level": 1
      },
      {
        "kode": "4.1.01",
        "uraian": "Pajak Daerah",
        "jumlah": 830228901668,
        "level": 2
      },
      {
        "kode": "4.1.02",
        "uraian": "Retribusi Daerah",
        "jumlah": 142742850000,
        "level": 2
      },
      {
        "kode": "4.1.03",
        "uraian": "Hasil Pengelolaan Kekayaan Daerah yang Dipisahkan",
        "jumlah": 31148800000,
        "level": 2
      },
      {
        "kode": "4.1.04",
        "uraian": "Lain-lain PAD yang Sah",
        "jumlah": 26523726755,
        "level": 2
      },
      {
        "kode": "4.2",
        "uraian": "Pendapatan Transfer",
        "jumlah": 905197464577,
        "level": 1
      },
      {
        "kode": "4.2.01",
        "uraian": "Pendapatan Transfer Pemerintah Pusat",
        "jumlah": 784523143000,
        "level": 2
      },
      {
        "kode": "4.2.02",
        "uraian": "Pendapatan Transfer Antar Daerah",
        "jumlah": 120674321577,
        "level": 2
      },
      {
        "kode": "4.3",
        "uraian": "Lain-lain Pendapatan Daerah yang Sah",
        "jumlah": 0,
        "level": 1
      },
      {
        "kode": "5",
        "uraian": "BELANJA DAERAH",
        "jumlah": 2001841743000,
        "level": 0
      },
      {
        "kode": "5.1",
        "uraian": "Belanja Operasi",
        "jumlah": 1810422260462,
        "level": 1
      },
      {
        "kode": "5.1.01",
        "uraian": "Belanja Pegawai",
        "jumlah": 985300650896,
        "level": 2
      },
      {
        "kode": "5.1.02",
        "uraian": "Belanja Barang dan Jasa*",
        "jumlah": 737947497566,
        "level": 2
      },
      {
        "kode": "5.1.03",
        "uraian": "Belanja Bunga",
        "jumlah": 0,
        "level": 2
      },
      {
        "kode": "5.1.04",
        "uraian": "Belanja Subsidi",
        "jumlah": 432000000,
        "level": 2
      },
      {
        "kode": "5.1.05",
        "uraian": "Belanja Hibah",
        "jumlah": 76436252000,
        "level": 2
      },
      {
        "kode": "5.1.06",
        "uraian": "Belanja Bantuan Sosial**",
        "jumlah": 10305860000,
        "level": 2
      },
      {
        "kode": "5.2",
        "uraian": "Belanja Modal",
        "jumlah": 187771148038,
        "level": 1
      },
      {
        "kode": "5.2.01",
        "uraian": "Belanja Modal Tanah",
        "jumlah": 39380000000,
        "level": 2
      },
      {
        "kode": "5.2.02",
        "uraian": "Belanja Modal Peralatan dan Mesin",
        "jumlah": 32115559244,
        "level": 2
      },
      {
        "kode": "5.2.03",
        "uraian": "Belanja Modal Gedung dan Bangunan",
        "jumlah": 65268250947,
        "level": 2
      },
      {
        "kode": "5.2.04",
        "uraian": "Belanja Modal Jalan, Jaringan, dan Irigasi",
        "jumlah": 44132516847,
        "level": 2
      },
      {
        "kode": "5.2.05",
        "uraian": "Belanja Modal Aset Tetap Lainnya",
        "jumlah": 5064821000,
        "level": 2
      },
      {
        "kode": "5.2.06",
        "uraian": "Belanja Modal Aset Lainnya",
        "jumlah": 1810000000,
        "level": 2
      },
      {
        "kode": "5.3",
        "uraian": "Belanja Tidak Terduga (BTT)",
        "jumlah": 3648334500,
        "level": 1
      },
      {
        "kode": "5.4",
        "uraian": "Belanja Transfer",
        "jumlah": 0,
        "level": 1
      },
      {
        "kode": "—",
        "uraian": "TOTAL SURPLUS / (DEFISIT)",
        "jumlah": -66000000000,
        "level": 3
      },
      {
        "kode": "6",
        "uraian": "PEMBIAYAAN DAERAH",
        "jumlah": 66000000000,
        "level": 0
      },
      {
        "kode": "6.1.01",
        "uraian": "Penerimaan Pembiayaan (SiLPA Tahun Sebelumnya)",
        "jumlah": 71000000000,
        "level": 2
      },
      {
        "kode": "6.2.02",
        "uraian": "Pengeluaran Pembiayaan (Penyertaan Modal Daerah)",
        "jumlah": 5000000000,
        "level": 2
      },
      {
        "kode": "6.2.N",
        "uraian": "Pembiayaan Netto",
        "jumlah": 66000000000,
        "level": 1
      },
      {
        "kode": "6.3",
        "uraian": "Sisa Lebih Pembiayaan Anggaran Tahun Berkenaan (SILPA)",
        "jumlah": 0,
        "level": 3
      }
    ]
  },
  "rpjmdHistory": {
    "belanja2016_2020": [
      {
        "tahun": 2016,
        "anggaranJuta": 1869031.21,
        "realisasiJuta": 1613348.92,
        "pct": 86.32
      },
      {
        "tahun": 2017,
        "anggaranJuta": 2061717.05,
        "realisasiJuta": 1758155.07,
        "pct": 85.28
      },
      {
        "tahun": 2018,
        "anggaranJuta": 1974439.59,
        "realisasiJuta": 1590087.08,
        "pct": 80.53
      },
      {
        "tahun": 2019,
        "anggaranJuta": 2064351.72,
        "realisasiJuta": 1823308.11,
        "pct": 88.32
      },
      {
        "tahun": 2020,
        "anggaranJuta": 1770065.03,
        "realisasiJuta": 1392231.56,
        "pct": 78.65
      }
    ],
    "proyeksiPendapatan2021_2026": [
      {
        "tahun": 2021,
        "pendapatan": 1833462567657,
        "pad": 748235391224,
        "transfer": 1043081876433,
        "lain": 42145300000
      },
      {
        "tahun": 2022,
        "pendapatan": 1989444229162,
        "pad": 788810080884,
        "transfer": 1158488848277,
        "lain": 42145300001
      },
      {
        "tahun": 2023,
        "pendapatan": 2113544831595,
        "pad": 824718683318,
        "transfer": 1246680848277,
        "lain": 42145300000
      },
      {
        "tahun": 2024,
        "pendapatan": 2249943907554,
        "pad": 873601759277,
        "transfer": 1334196848277,
        "lain": 42145300000
      },
      {
        "tahun": 2025,
        "pendapatan": 2356589007043,
        "pad": 934053948766,
        "transfer": 1380389758277,
        "lain": 42145300000
      },
      {
        "tahun": 2026,
        "pendapatan": 2484112426438,
        "pad": 1012598533161,
        "transfer": 1429368593277,
        "lain": 42145300000
      }
    ],
    "iku": [
      {
        "no": 1,
        "indikator": "Indeks Reformasi Birokrasi",
        "satuan": "Poin",
        "awal2020": "46,72",
        "t2024": "78,00 (A)",
        "t2025": "82,20 (A)",
        "t2026": "84,20 (A)"
      },
      {
        "no": 2,
        "indikator": "Indeks Pendidikan",
        "satuan": "Poin",
        "awal2020": "69,46",
        "t2024": "70,12",
        "t2025": "70,33",
        "t2026": "70,55"
      },
      {
        "no": 3,
        "indikator": "Indeks Kesehatan",
        "satuan": "Poin",
        "awal2020": "71,80",
        "t2024": "71,86",
        "t2025": "71,89",
        "t2026": "71,94"
      },
      {
        "no": 4,
        "indikator": "Tingkat Kemiskinan",
        "satuan": "%",
        "awal2020": "3,69",
        "t2024": "3,18",
        "t2025": "3,13",
        "t2026": "3,11"
      },
      {
        "no": 5,
        "indikator": "Tingkat Pengangguran Terbuka (TPT)",
        "satuan": "%",
        "awal2020": "12,69",
        "t2024": "9,81",
        "t2025": "9,19",
        "t2026": "8,62"
      },
      {
        "no": 6,
        "indikator": "Indeks Kebahagiaan",
        "satuan": "Poin",
        "awal2020": "N/A",
        "t2024": "72,25",
        "t2025": "72,51",
        "t2026": "72,76"
      }
    ],
    "ikd": [
      {
        "bidang": "Kesejahteraan",
        "indikator": "Laju Pertumbuhan Ekonomi (LPE)",
        "satuan": "%",
        "awal2020": "-0,48",
        "t2025": "5,50",
        "t2026": "5,63"
      },
      {
        "bidang": "Kesejahteraan",
        "indikator": "Indeks Pembangunan Manusia (IPM)",
        "satuan": "Poin",
        "awal2020": "73,05",
        "t2025": "74,16",
        "t2026": "74,41"
      },
      {
        "bidang": "Kesejahteraan",
        "indikator": "Indeks Gini (Ketimpangan)",
        "satuan": "Poin",
        "awal2020": "0,373",
        "t2025": "0,365",
        "t2026": "0,363"
      },
      {
        "bidang": "Kesejahteraan",
        "indikator": "Indeks Kepuasan Masyarakat (IKM)",
        "satuan": "Poin",
        "awal2020": "—",
        "t2025": "83",
        "t2026": "84"
      },
      {
        "bidang": "Kesejahteraan",
        "indikator": "Opini BPK atas LKPD",
        "satuan": "Opini",
        "awal2020": "WTP",
        "t2025": "WTP",
        "t2026": "WTP"
      },
      {
        "bidang": "Pendidikan",
        "indikator": "Pencapaian Kinerja SPM Pendidikan",
        "satuan": "%",
        "awal2020": "100,08",
        "t2025": "100",
        "t2026": "100"
      },
      {
        "bidang": "Pendidikan",
        "indikator": "Proporsi Pendidik Lulus Sertifikasi",
        "satuan": "%",
        "awal2020": "48,24",
        "t2025": "57,40",
        "t2026": "60,27"
      },
      {
        "bidang": "Kesehatan",
        "indikator": "Pencapaian Kinerja SPM Kesehatan",
        "satuan": "%",
        "awal2020": "77,71",
        "t2025": "100",
        "t2026": "100"
      },
      {
        "bidang": "Kesehatan",
        "indikator": "Indeks Keluarga Sehat",
        "satuan": "Skor",
        "awal2020": "0,21",
        "t2025": "0,45",
        "t2026": "0,50"
      },
      {
        "bidang": "PU & PR",
        "indikator": "Persentase Jalan Kondisi Mantap",
        "satuan": "%",
        "awal2020": "85,46",
        "t2025": "92,80",
        "t2026": "92,80"
      },
      {
        "bidang": "PU & PR",
        "indikator": "Drainase Kondisi Baik & Tidak Tersumbat",
        "satuan": "%",
        "awal2020": "77,11",
        "t2025": "100",
        "t2026": "100"
      },
      {
        "bidang": "PU & PR",
        "indikator": "Akses Air Minum Layak dan Aman",
        "satuan": "%",
        "awal2020": "23,15",
        "t2025": "46,60",
        "t2026": "47,54"
      },
      {
        "bidang": "PU & PR",
        "indikator": "Titik Rawan Banjir Terlindungi",
        "satuan": "%",
        "awal2020": "N/A",
        "t2025": "66,67",
        "t2026": "66,67"
      },
      {
        "bidang": "Perkim",
        "indikator": "Capaian Penyediaan PSU Permukiman",
        "satuan": "%",
        "awal2020": "43,11",
        "t2025": "98,32",
        "t2026": "100"
      },
      {
        "bidang": "Perkim",
        "indikator": "Luas Kawasan Kumuh Ditangani",
        "satuan": "%",
        "awal2020": "57,94",
        "t2025": "97,32",
        "t2026": "100"
      }
    ],
    "prioritasTabelVI8": [
      {
        "program": "5.000 Beasiswa Full Sarjana",
        "opd": "Dinas Pendidikan",
        "target2026": "5.000 orang",
        "pagu2025Juta": 35100,
        "pagu2026Juta": 35100,
        "sektor": "Pendidikan"
      },
      {
        "program": "50% Kenaikan Honor Guru Honorer",
        "opd": "Dinas Pendidikan",
        "target2026": "3.937 orang",
        "pagu2025Juta": 33142,
        "pagu2026Juta": 33142,
        "sektor": "Pendidikan"
      },
      {
        "program": "Peningkatan 8/9 Puskesmas Handal",
        "opd": "Dinas Kesehatan",
        "target2026": "9 puskesmas",
        "pagu2025Juta": 2155,
        "pagu2026Juta": 32942,
        "sektor": "Kesehatan"
      },
      {
        "program": "43 Ruang Terbuka Publik (Taman Kelurahan)",
        "opd": "Disperkim",
        "target2026": "5 taman baru/thn",
        "pagu2025Juta": 2500,
        "pagu2026Juta": 2500,
        "sektor": "Perumahan & RTH"
      },
      {
        "program": "8 Fasilitas Hobby & Komunitas",
        "opd": "Disperkim",
        "target2026": "1 fas. + 1 taman",
        "pagu2025Juta": 5250,
        "pagu2026Juta": 5250,
        "sektor": "Perumahan & RTH"
      },
      {
        "program": "Pelatihan Tenaga Kerja (25rb Lap. Kerja)",
        "opd": "Disnaker",
        "target2026": "2.000 orang",
        "pagu2025Juta": 7000,
        "pagu2026Juta": 7000,
        "sektor": "Ekonomi & Naker"
      },
      {
        "program": "Pemagangan & Penempatan Tenaga Kerja",
        "opd": "Disnaker",
        "target2026": "2.000 orang",
        "pagu2025Juta": 4000,
        "pagu2026Juta": 4000,
        "sektor": "Ekonomi & Naker"
      },
      {
        "program": "Fasilitasi Usaha & Pendampingan UMK",
        "opd": "Dinas Koperasi UMK",
        "target2026": "920 pelaku UMK",
        "pagu2025Juta": 2349,
        "pagu2026Juta": 2369,
        "sektor": "Ekonomi & Naker"
      },
      {
        "program": "Kampung UMK (Batik & Kuliner)",
        "opd": "Dinas Koperasi UMK",
        "target2026": "2 jenis kampung",
        "pagu2025Juta": 3625,
        "pagu2026Juta": 3641,
        "sektor": "Ekonomi & Naker"
      },
      {
        "program": "50% Kenaikan Honor Guru Madrasah",
        "opd": "Setda",
        "target2026": "5.189 orang",
        "pagu2025Juta": 29392,
        "pagu2026Juta": 29392,
        "sektor": "Tata Kelola & Kesra"
      },
      {
        "program": "Stimulan Operasional DKM Masjid",
        "opd": "Setda",
        "target2026": "190 masjid",
        "pagu2025Juta": 3800,
        "pagu2026Juta": 3800,
        "sektor": "Tata Kelola & Kesra"
      },
      {
        "program": "Honor RT/RW (Rp 1 Juta/Bulan)",
        "opd": "Seluruh Kelurahan",
        "target2026": "298 RW; 1.189 RT",
        "pagu2025Juta": 14821,
        "pagu2026Juta": 14821,
        "sektor": "Tata Kelola & Penunjang"
      },
      {
        "program": "Dana Lingkungan RW (Rp 100 Juta/Tahun)",
        "opd": "Seluruh Kelurahan",
        "target2026": "298 RW",
        "pagu2025Juta": 9800,
        "pagu2026Juta": 9800,
        "sektor": "Tata Kelola & Penunjang"
      }
    ]
  },
  "kecamatan": [
    {
      "id": "ciwandan",
      "nama": "Ciwandan",
      "pusat": "Tegalratu",
      "luasHa": 3335.9,
      "persenLuas": 20.52,
      "penduduk2020": 50848,
      "kepadatan2020": 981,
      "karakter": "Kawasan industri berat & pelabuhan (luas terbesar, kepadatan terendah)",
      "kelurahan": [
        "Banjarnegara",
        "Gunungsugih",
        "Kepuh",
        "Kubangsari",
        "Randakari",
        "Tegalratu"
      ]
    },
    {
      "id": "citangkil",
      "nama": "Citangkil",
      "pusat": "Kebonsari",
      "luasHa": 2589.81,
      "persenLuas": 15.93,
      "penduduk2020": 80053,
      "kepadatan2020": 3484,
      "karakter": "Penduduk terbanyak Kota Cilegon, industri menengah & permukiman",
      "kelurahan": [
        "Citangkil",
        "Deringo",
        "Kebonsari",
        "Lebakdenok",
        "Samangraya",
        "Tamanbaru",
        "Warnasari"
      ]
    },
    {
      "id": "pulomerak",
      "nama": "Pulomerak",
      "pusat": "Tamansari",
      "luasHa": 2569.67,
      "persenLuas": 15.81,
      "penduduk2020": 48854,
      "kepadatan2020": 2460,
      "karakter": "Gerbang penyeberangan Jawa–Sumatra (Merak), PLTU Suralaya & perbukitan",
      "kelurahan": [
        "Lebak Gede",
        "Mekarsari",
        "Suralaya",
        "Tamansari"
      ]
    },
    {
      "id": "purwakarta",
      "nama": "Purwakarta",
      "pusat": "Purwakarta",
      "luasHa": 1659.95,
      "persenLuas": 10.21,
      "penduduk2020": 42695,
      "kepadatan2020": 2792,
      "karakter": "Pusat pemerintahan & lahan pertanian pangan terbesar (206,42 Ha)",
      "kelurahan": [
        "Kebon Dalem",
        "Kotabumi",
        "Pabean",
        "Purwakarta",
        "Ramanuju",
        "Tegal Bunder"
      ]
    },
    {
      "id": "grogol",
      "nama": "Grogol",
      "pusat": "Gerogol",
      "luasHa": 2371.45,
      "persenLuas": 14.59,
      "penduduk2020": 43824,
      "kepadatan2020": 1874,
      "karakter": "Kawasan industri, hutan produksi (246,41 Ha) & Situ Rawa Arum",
      "kelurahan": [
        "Gerem",
        "Gerogol",
        "Kotasari",
        "Rawa Arum"
      ]
    },
    {
      "id": "cilegon",
      "nama": "Cilegon",
      "pusat": "Ciwaduk",
      "luasHa": 821.04,
      "persenLuas": 5.05,
      "penduduk2020": 48158,
      "kepadatan2020": 5263,
      "karakter": "Luas terkecil & terpadat ke-2, sentra permukiman perkotaan",
      "kelurahan": [
        "Bagendung",
        "Bendungan",
        "Ciwaduk",
        "Ciwedus",
        "Ketileng"
      ]
    },
    {
      "id": "jombang",
      "nama": "Jombang",
      "pusat": "Jombang Wetan",
      "luasHa": 1031.19,
      "persenLuas": 6.34,
      "penduduk2020": 68267,
      "kepadatan2020": 5911,
      "karakter": "Kepadatan tertinggi (5.911 jiwa/km²), pusat perdagangan Pasar Kranggot",
      "kelurahan": [
        "Gedong Dalem",
        "Jombang Wetan",
        "Masigit",
        "Panggung Rawi",
        "Sukmajaya"
      ]
    },
    {
      "id": "cibeber",
      "nama": "Cibeber",
      "pusat": "Kalitimbang",
      "luasHa": 1879.54,
      "persenLuas": 11.56,
      "penduduk2020": 58791,
      "kepadatan2020": 2736,
      "karakter": "Laju pertumbuhan penduduk tertinggi (5,42%/thn), koridor JLS",
      "kelurahan": [
        "Bulakan",
        "Cibeber",
        "Cikerai",
        "Kalitimbang",
        "Karangasem",
        "Kedaleman"
      ]
    }
  ],
  "opd": [
    {
      "id": "OPD-01",
      "nama": "Dinas Pekerjaan Umum dan Penataan Ruang",
      "singkatan": "DPUPR",
      "sektor": "Infrastruktur & PU",
      "p2026": {
        "operasi": 58420000000,
        "modal": 62850000000,
        "btt": 0,
        "realisasiPct": 74.2
      },
      "p2025": {
        "operasi": 54100000000,
        "modal": 71200000000,
        "btt": 0,
        "realisasiPct": 83.6
      },
      "catatan": "Prioritas: jalan kondisi mantap (92,8%), normalisasi drainase perkotaan, dan pengendalian banjir.",
      "subKegiatan": [
        {
          "nama": "Rehabilitasi & Pemeliharaan Jalan Kota (Mantap)",
          "pagu": 41200000000,
          "serapanPct": 79.4
        },
        {
          "nama": "Normalisasi Drainase & Kolam Retensi Pengendali Banjir",
          "pagu": 38900000000,
          "serapanPct": 68.1
        },
        {
          "nama": "Perluasan Jaringan SPAM / Air Minum Layak",
          "pagu": 24500000000,
          "serapanPct": 74.8
        },
        {
          "nama": "Operasional Penataan Ruang & Kesesuaian RTRW",
          "pagu": 16670000000,
          "serapanPct": 74.5
        }
      ]
    },
    {
      "id": "OPD-02",
      "nama": "Dinas Pendidikan dan Kebudayaan",
      "singkatan": "Disdikbud",
      "sektor": "Pendidikan",
      "p2026": {
        "operasi": 435600000000,
        "modal": 26400000000,
        "btt": 0,
        "realisasiPct": 84.8
      },
      "p2025": {
        "operasi": 418200000000,
        "modal": 29500000000,
        "btt": 0,
        "realisasiPct": 88.2
      },
      "catatan": "Mencakup operasional pendidikan dasar, Beasiswa Full Sarjana (RPJMD Rp 35,1 M), & honor guru honorer (Rp 33,14 M).",
      "subKegiatan": [
        {
          "nama": "Belanja Pegawai Pendidik & Sertifikasi Guru",
          "pagu": 324000000000,
          "serapanPct": 86.2
        },
        {
          "nama": "Program 5.000 Beasiswa Full Sarjana (Ref. RPJMD)",
          "pagu": 35100000000,
          "serapanPct": 82.0
        },
        {
          "nama": "Kenaikan Honor Guru Honorer (3.937 Orang)",
          "pagu": 33142000000,
          "serapanPct": 89.5
        },
        {
          "nama": "Rehabilitasi Ruang Kelas SD/SMP & Sarpras",
          "pagu": 69758000000,
          "serapanPct": 77.6
        }
      ]
    },
    {
      "id": "OPD-03",
      "nama": "Dinas Kesehatan (termasuk RSUD & Puskesmas)",
      "singkatan": "Dinkes",
      "sektor": "Kesehatan",
      "p2026": {
        "operasi": 362450000000,
        "modal": 34200000000,
        "btt": 0,
        "realisasiPct": 81.5
      },
      "p2025": {
        "operasi": 341800000000,
        "modal": 26800000000,
        "btt": 0,
        "realisasiPct": 85.4
      },
      "catatan": "Penguatan RSUD, peningkatan fasilitas 9 Puskesmas (Ref. RPJMD 2026: Rp 32,94 M), dan jaminan kesehatan warga.",
      "subKegiatan": [
        {
          "nama": "Operasional BLUD RSUD & Pelayanan Rujukan",
          "pagu": 198400000000,
          "serapanPct": 83.4
        },
        {
          "nama": "Peningkatan Fasilitas & SDM Puskesmas (Ref. RPJMD)",
          "pagu": 32942000000,
          "serapanPct": 70.8
        },
        {
          "nama": "Pembiayaan JKN/BPJS PBI & Kesehatan Masyarakat",
          "pagu": 118200000000,
          "serapanPct": 84.9
        },
        {
          "nama": "Pencegahan TB, Imunisasi & Pengadaan Alkes",
          "pagu": 47108000000,
          "serapanPct": 72.5
        }
      ]
    },
    {
      "id": "OPD-04",
      "nama": "Dinas Perumahan Rakyat dan Kawasan Permukiman",
      "singkatan": "Disperkim",
      "sektor": "Perumahan & RTH",
      "p2026": {
        "operasi": 42300000000,
        "modal": 21650000000,
        "btt": 0,
        "realisasiPct": 66.4
      },
      "p2025": {
        "operasi": 39800000000,
        "modal": 24100000000,
        "btt": 0,
        "realisasiPct": 79.1
      },
      "catatan": "Target RPJMD: 100% PSU permukiman, penanganan kawasan kumuh, taman kelurahan & fasilitas komunitas.",
      "subKegiatan": [
        {
          "nama": "PSU Permukiman & Penanganan Kawasan Kumuh",
          "pagu": 38100000000,
          "serapanPct": 65.2
        },
        {
          "nama": "Pembangunan Taman Kelurahan / RTH (Ref. RPJMD)",
          "pagu": 8500000000,
          "serapanPct": 71.0
        },
        {
          "nama": "Fasilitas Hobby & Komunitas Kecamatan",
          "pagu": 5250000000,
          "serapanPct": 62.4
        },
        {
          "nama": "Rehabilitasi RTLH & Penerangan Lingkungan",
          "pagu": 12100000000,
          "serapanPct": 68.7
        }
      ]
    },
    {
      "id": "OPD-05",
      "nama": "Dinas Perhubungan",
      "singkatan": "Dishub",
      "sektor": "Perhubungan",
      "p2026": {
        "operasi": 38750000000,
        "modal": 11420000000,
        "btt": 0,
        "realisasiPct": 78.9
      },
      "p2025": {
        "operasi": 36200000000,
        "modal": 12500000000,
        "btt": 0,
        "realisasiPct": 82.9
      },
      "catatan": "Pengelolaan Terminal Tipe C, penerangan jalan umum (PJU), rekayasa lalu lintas koridor Merak–Ciwandan.",
      "subKegiatan": [
        {
          "nama": "Pemeliharaan & Pemasangan PJU Pintar",
          "pagu": 18400000000,
          "serapanPct": 81.2
        },
        {
          "nama": "Penataan Simpul Terminal & Pengaturan Lalin",
          "pagu": 14650000000,
          "serapanPct": 76.5
        },
        {
          "nama": "Operasional Pengujian Kendaraan & Pengawasan",
          "pagu": 17120000000,
          "serapanPct": 78.5
        }
      ]
    },
    {
      "id": "OPD-06",
      "nama": "Dinas Lingkungan Hidup",
      "singkatan": "DLH",
      "sektor": "Lingkungan Hidup",
      "p2026": {
        "operasi": 52800000000,
        "modal": 8950000000,
        "btt": 0,
        "realisasiPct": 77.3
      },
      "p2025": {
        "operasi": 48900000000,
        "modal": 9800000000,
        "btt": 0,
        "realisasiPct": 84.0
      },
      "catatan": "Pengelolaan persampahan perkotaan, pemantauan kualitas udara kawasan industri, & konservasi pesisir/RTH.",
      "subKegiatan": [
        {
          "nama": "Pengangkutan Sampah & Revitalisasi TPA/TPS 3R",
          "pagu": 36500000000,
          "serapanPct": 79.0
        },
        {
          "nama": "Pemantauan Emisi & Kualitas Lingkungan Industri",
          "pagu": 11250000000,
          "serapanPct": 75.8
        },
        {
          "nama": "Penghijauan Koridor Kota & Bank Sampah",
          "pagu": 14000000000,
          "serapanPct": 74.1
        }
      ]
    },
    {
      "id": "OPD-07",
      "nama": "Dinas Sosial",
      "singkatan": "Dinsos",
      "sektor": "Sosial & Kesra",
      "p2026": {
        "operasi": 76400000000,
        "modal": 2150000000,
        "btt": 0,
        "realisasiPct": 86.1
      },
      "p2025": {
        "operasi": 72100000000,
        "modal": 2400000000,
        "btt": 0,
        "realisasiPct": 89.7
      },
      "catatan": "Mendukung penurunan angka kemiskinan (target RPJMD 2026: 3,11%) dan perlindungan sosial warga rentan.",
      "subKegiatan": [
        {
          "nama": "Bantuan Sosial, Santunan & Perlindungan Rentan",
          "pagu": 44200000000,
          "serapanPct": 88.2
        },
        {
          "nama": "Pemberdayaan Ekonomi Keluarga & Rehabilitasi",
          "pagu": 18350000000,
          "serapanPct": 82.9
        },
        {
          "nama": "Operasional Layanan & Pemutakhiran Data Kemiskinan",
          "pagu": 16000000000,
          "serapanPct": 84.0
        }
      ]
    },
    {
      "id": "OPD-08",
      "nama": "Disnaker, DKUKM & Disperindag (Konsolidasi)",
      "singkatan": "Disnaker & UKM",
      "sektor": "Ekonomi & Naker",
      "p2026": {
        "operasi": 48920000000,
        "modal": 3680000000,
        "btt": 0,
        "realisasiPct": 72.6
      },
      "p2025": {
        "operasi": 46500000000,
        "modal": 4100000000,
        "btt": 0,
        "realisasiPct": 80.5
      },
      "catatan": "Penurunan TPT (target 2026: 8,62%) melalui pelatihan 2.000 naker, pemagangan, dan Kampung UMK Batik/Kuliner.",
      "subKegiatan": [
        {
          "nama": "Pelatihan & Pemagangan Tenaga Kerja (Ref. RPJMD)",
          "pagu": 11000000000,
          "serapanPct": 75.0
        },
        {
          "nama": "Pengembangan Kampung UMK & Sentra Ekonomi",
          "pagu": 9850000000,
          "serapanPct": 68.4
        },
        {
          "nama": "Operasional Layanan Pasar & Pengawasan Perdagangan",
          "pagu": 31750000000,
          "serapanPct": 73.1
        }
      ]
    },
    {
      "id": "OPD-09",
      "nama": "Diskominfo, Statistik & Persandian",
      "singkatan": "Diskominfo",
      "sektor": "Tata Kelola & SPBE",
      "p2026": {
        "operasi": 36180000000,
        "modal": 7450000000,
        "btt": 0,
        "realisasiPct": 82.0
      },
      "p2025": {
        "operasi": 33900000000,
        "modal": 8200000000,
        "btt": 0,
        "realisasiPct": 86.3
      },
      "catatan": "Pengembangan Command Center, layanan SPBE terpadu, keterbukaan informasi publik & perluasan jaringan fiber.",
      "subKegiatan": [
        {
          "nama": "Pemeliharaan Command Center & Aplikasi SPBE",
          "pagu": 19400000000,
          "serapanPct": 84.5
        },
        {
          "nama": "Perluasan Infrastruktur Wi-Fi Ruang Publik & Fiber",
          "pagu": 13230000000,
          "serapanPct": 79.1
        },
        {
          "nama": "Statistik Sektoral, Persandian & Keterbukaan Info",
          "pagu": 11000000000,
          "serapanPct": 81.1
        }
      ]
    },
    {
      "id": "OPD-10",
      "nama": "Setda, BPKPAD, 8 Kec., 43 Kel. & OPD Lainnya",
      "singkatan": "Setda & Lainnya",
      "sektor": "Tata Kelola & Penunjang",
      "p2026": {
        "operasi": 658602260462,
        "modal": 9021148038,
        "btt": 3648334500,
        "realisasiPct": 79.4
      },
      "p2025": {
        "operasi": 642500000000,
        "modal": 11200000000,
        "btt": 4200000000,
        "realisasiPct": 84.7
      },
      "catatan": "Konsolidasi belanja penunjang pemerintahan, Honor Guru Madrasah, DKM, Honor RT/RW, Dana Lingkungan RW & Belanja Tidak Terduga (BTT resmi Perda 8/2025).",
      "subKegiatan": [
        {
          "nama": "Administrasi Pemerintahan Umum, DPRD & OPD Penunjang",
          "pagu": 609800000000,
          "serapanPct": 80.1
        },
        {
          "nama": "Honor Guru Madrasah & Stimulan DKM (Ref. RPJMD)",
          "pagu": 33192000000,
          "serapanPct": 85.4
        },
        {
          "nama": "Honor RT/RW & Dana Lingkungan RW (298 RW)",
          "pagu": 24621000000,
          "serapanPct": 77.2
        },
        {
          "nama": "Belanja Tidak Terduga / BTT (Resmi Perda 8/2025)",
          "pagu": 3648334500,
          "serapanPct": 38.5
        },
        {
          "nama": "Penyesuaian & Cadangan Operasional Konsolidasi",
          "pagu": 10408500,
          "serapanPct": 100.0
        }
      ]
    }
  ],
  "projects": [
    {
      "id": "PRJ-2026-001",
      "tahun": 2026,
      "nama": "Normalisasi Drainase Primer & Kolam Retensi Koridor Jombang",
      "opdId": "OPD-01",
      "sektor": "Infrastruktur & PU",
      "kecamatan": "Jombang",
      "kelurahan": "Jombang Wetan",
      "pagu": 14800000000,
      "fisik": 61,
      "keuangan": 82,
      "status": "Perlu Evaluasi",
      "pelaksana": "PT Baja Karya Mandiri (Simulasi)",
      "targetSelesai": "Des 2026",
      "sumber": "Prioritas Pengendalian Banjir RPJMD",
      "deskripsi": "Pekerjaan pengerukan sedimen, pemasangan box culvert, dan pembangunan kolam retensi berkapasitas mikro untuk meredam genangan pada kawasan padat perdagangan Pasar Kranggot.",
      "catatanPengawasan": "Terdeteksi deviasi keuangan +21% di atas progres fisik. Rekomendasi evaluasi kurva-S dan audit mutu dinding penahan saluran sebelum pencairan termin berikutnya.",
      "milestones": [
        {
          "judul": "Survei hidrolika & pengukuran topografi",
          "selesai": true,
          "tanggal": "Feb 2026"
        },
        {
          "judul": "Lelang & penandatanganan kontrak",
          "selesai": true,
          "tanggal": "Apr 2026"
        },
        {
          "judul": "Pekerjaan box culvert segmen A–B",
          "selesai": true,
          "tanggal": "Agu 2026"
        },
        {
          "judul": "Pengerukan kolam retensi & pintu air",
          "selesai": false,
          "tanggal": "Nov 2026"
        },
        {
          "judul": "Uji alir & serah terima sementara (PHO)",
          "selesai": false,
          "tanggal": "Des 2026"
        }
      ]
    },
    {
      "id": "PRJ-2026-002",
      "tahun": 2026,
      "nama": "Rekonstruksi Jalan Lingkar & Akses Industri Ciwandan Segmen II",
      "opdId": "OPD-01",
      "sektor": "Infrastruktur & PU",
      "kecamatan": "Ciwandan",
      "kelurahan": "Tegalratu",
      "pagu": 18500000000,
      "fisik": 84,
      "keuangan": 81,
      "status": "Dalam Pengerjaan",
      "pelaksana": "PT Banten Asphaltindo (Simulasi)",
      "targetSelesai": "Des 2026",
      "sumber": "IKD Jalan Kondisi Mantap (92,8%)",
      "deskripsi": "Peningkatan perkerasan kaku (rigid pavement) untuk menahan beban truk logistik industri berat menuju kawasan pelabuhan.",
      "catatanPengawasan": "Progres fisik melampaui serapan keuangan (+3%). Pekerjaan sesuai jadwal dengan pengaturan lalu lintas bergantian di malam hari.",
      "milestones": [
        {
          "judul": "Pembersihan & galian dasar jalan",
          "selesai": true,
          "tanggal": "Mar 2026"
        },
        {
          "judul": "Pengecoran rigid pavement jalur 1",
          "selesai": true,
          "tanggal": "Jul 2026"
        },
        {
          "judul": "Pengecoran rigid pavement jalur 2",
          "selesai": true,
          "tanggal": "Okt 2026"
        },
        {
          "judul": "Marka jalan, guardrail & bahu beton",
          "selesai": false,
          "tanggal": "Des 2026"
        }
      ]
    },
    {
      "id": "PRJ-2026-003",
      "tahun": 2026,
      "nama": "Perluasan Jaringan SPAM & Sambungan Rumah Air Minum Layak",
      "opdId": "OPD-01",
      "sektor": "Infrastruktur & PU",
      "kecamatan": "Citangkil",
      "kelurahan": "Kebonsari",
      "pagu": 12200000000,
      "fisik": 76,
      "keuangan": 74,
      "status": "Dalam Pengerjaan",
      "pelaksana": "PT Tirta Selat Sunda (Simulasi)",
      "targetSelesai": "Des 2026",
      "sumber": "IKD Akses Air Minum Layak (47,54%)",
      "deskripsi": "Pemasangan pipa distribusi HDPE sekunder dan penambahan sambungan rumah tangga di permukiman sekitar Lebakdenok–Kebonsari.",
      "catatanPengawasan": "Koordinasi penggalian bahu jalan dengan utilitas listrik berlangsung baik.",
      "milestones": [
        {
          "judul": "Pemasangan pipa transmisi utama 3,2 km",
          "selesai": true,
          "tanggal": "Jun 2026"
        },
        {
          "judul": "Uji tekan & pencucian pipa",
          "selesai": true,
          "tanggal": "Sep 2026"
        },
        {
          "judul": "Pemasangan 850 sambungan meter rumah",
          "selesai": false,
          "tanggal": "Des 2026"
        }
      ]
    },
    {
      "id": "PRJ-2026-004",
      "tahun": 2026,
      "nama": "Penyaluran 5.000 Beasiswa Full Sarjana Tahap Akhir",
      "opdId": "OPD-02",
      "sektor": "Pendidikan",
      "kecamatan": "Purwakarta",
      "kelurahan": "Purwakarta",
      "pagu": 35100000000,
      "fisik": 94,
      "keuangan": 92,
      "status": "Selesai",
      "pelaksana": "Tim Verifikasi Disdikbud (Simulasi)",
      "targetSelesai": "Nov 2026",
      "sumber": "Tabel VI-8 RPJMD (Target 5.000 Mahasiswa)",
      "deskripsi": "Program unggulan beasiswa penuh jenjang S1/D4 bagi mahasiswa berprestasi dan keluarga kurang mampu berdomisili Kota Cilegon.",
      "catatanPengawasan": "Seluruh kuota termin semester ganjil 2026 telah terverifikasi NIK/KTM dan disalurkan ke rekening perguruan tinggi mitra.",
      "milestones": [
        {
          "judul": "Pembukaan portal pendaftaran & seleksi berkas",
          "selesai": true,
          "tanggal": "Feb 2026"
        },
        {
          "judul": "Verifikasi faktual domisili & kampus",
          "selesai": true,
          "tanggal": "Mei 2026"
        },
        {
          "judul": "Penetapan SK & pencairan tahap 1",
          "selesai": true,
          "tanggal": "Jul 2026"
        },
        {
          "judul": "Pencairan tahap 2 & monitoring IPK",
          "selesai": true,
          "tanggal": "Nov 2026"
        }
      ]
    },
    {
      "id": "PRJ-2026-005",
      "tahun": 2026,
      "nama": "Rehabilitasi Ruang Kelas & Laboratorium SMP Negeri Wilayah Cibeber",
      "opdId": "OPD-02",
      "sektor": "Pendidikan",
      "kecamatan": "Cibeber",
      "kelurahan": "Kalitimbang",
      "pagu": 8450000000,
      "fisik": 100,
      "keuangan": 97,
      "status": "Selesai",
      "pelaksana": "CV Krakatau Sarana (Simulasi)",
      "targetSelesai": "Okt 2026",
      "sumber": "SPM Pendidikan & Misi 2 RPJMD",
      "deskripsi": "Perbaikan atap baja ringan, plafon akustik, lantai keramik, serta pengadaan perangkat laboratorium IPA dan TIK.",
      "catatanPengawasan": "Pekerjaan rampung tepat waktu dan telah melewati uji fungsi ruang kelas bersama komite sekolah.",
      "milestones": [
        {
          "judul": "Pembongkaran rangka lama & struktur atap",
          "selesai": true,
          "tanggal": "Apr 2026"
        },
        {
          "judul": "Pemasangan rangka baja ringan & plafon",
          "selesai": true,
          "tanggal": "Jul 2026"
        },
        {
          "judul": "Pengadaan meja kursi & perangkat lab",
          "selesai": true,
          "tanggal": "Sep 2026"
        },
        {
          "judul": "PHO & serah terima ke sekolah",
          "selesai": true,
          "tanggal": "Okt 2026"
        }
      ]
    },
    {
      "id": "PRJ-2026-006",
      "tahun": 2026,
      "nama": "Peningkatan Fasilitas, Utilitas & Alat Medis Puskesmas Pulomerak",
      "opdId": "OPD-03",
      "sektor": "Kesehatan",
      "kecamatan": "Pulomerak",
      "kelurahan": "Mekarsari",
      "pagu": 6800000000,
      "fisik": 58,
      "keuangan": 72,
      "status": "Perlu Evaluasi",
      "pelaksana": "PT Medika Nusantara Sejahtera (Simulasi)",
      "targetSelesai": "Des 2026",
      "sumber": "Tabel VI-8 RPJMD (9 Puskesmas Handal)",
      "deskripsi": "Renovasi ruang rawat inap bersalin, instalasi gas medis, genset cadangan, dan pembaruan USG serta alat laboratorium.",
      "catatanPengawasan": "Deviasi +14%: pembayaran uang muka pengadaan alkes impor sudah tercatat namun pengiriman unit tersendat di pelabuhan. Perlu percepatan jadwal instalasi.",
      "milestones": [
        {
          "judul": "Desain teknis ruang bersalin & IPAL",
          "selesai": true,
          "tanggal": "Mar 2026"
        },
        {
          "judul": "Renovasi fisik struktur dalam",
          "selesai": true,
          "tanggal": "Agu 2026"
        },
        {
          "judul": "Pengiriman & instalasi alat medis utama",
          "selesai": false,
          "tanggal": "Nov 2026"
        },
        {
          "judul": "Kalibrasi alkes & izin operasional",
          "selesai": false,
          "tanggal": "Des 2026"
        }
      ]
    },
    {
      "id": "PRJ-2026-007",
      "tahun": 2026,
      "nama": "Pengembangan Instalasi Gawat Darurat Terpadu & Digitalisasi RSUD",
      "opdId": "OPD-03",
      "sektor": "Kesehatan",
      "kecamatan": "Purwakarta",
      "kelurahan": "Pabean",
      "pagu": 19500000000,
      "fisik": 89,
      "keuangan": 86,
      "status": "Dalam Pengerjaan",
      "pelaksana": "PT Graha Konstruksi Utama (Simulasi)",
      "targetSelesai": "Des 2026",
      "sumber": "Misi 3 RPJMD (Peningkatan Kelas RSUD)",
      "deskripsi": "Perluasan zona triase IGD, ruang isolasi tekanan negatif, dan integrasi rekam medis elektronik terhubung ke antrean daring.",
      "catatanPengawasan": "Progres fisik dan keuangan berimbang dengan mutu pekerjaan memuaskan.",
      "milestones": [
        {
          "judul": "Struktur beton lantai 1–2",
          "selesai": true,
          "tanggal": "Mei 2026"
        },
        {
          "judul": "Pemasangan HVAC tekanan negatif",
          "selesai": true,
          "tanggal": "Sep 2026"
        },
        {
          "judul": "Integrasi modul SIMRS & uji coba",
          "selesai": false,
          "tanggal": "Des 2026"
        }
      ]
    },
    {
      "id": "PRJ-2026-008",
      "tahun": 2026,
      "nama": "Pembangunan Taman Kelurahan & Ruang Terbuka Publik Cilegon",
      "opdId": "OPD-04",
      "sektor": "Perumahan & RTH",
      "kecamatan": "Cilegon",
      "kelurahan": "Bagendung",
      "pagu": 2500000000,
      "fisik": 100,
      "keuangan": 96,
      "status": "Selesai",
      "pelaksana": "CV Hijau Lestari (Simulasi)",
      "targetSelesai": "Sep 2026",
      "sumber": "Tabel VI-8 RPJMD (43 RTH Publik)",
      "deskripsi": "Penataan lahan fasos/fasum menjadi taman ramah anak lengkap dengan jogging track, area baca, drainase resapan, dan lampu tenaga surya.",
      "catatanPengawasan": "Sudah dibuka untuk masyarakat dan dikelola bersama karang taruna setempat.",
      "milestones": [
        {
          "judul": "Pematangan lahan & drainase resapan",
          "selesai": true,
          "tanggal": "Apr 2026"
        },
        {
          "judul": "Konstruksi jalur lari & gazebo",
          "selesai": true,
          "tanggal": "Jul 2026"
        },
        {
          "judul": "Penanaman pohon peneduh & PJU surya",
          "selesai": true,
          "tanggal": "Sep 2026"
        }
      ]
    },
    {
      "id": "PRJ-2026-009",
      "tahun": 2026,
      "nama": "Penataan Kawasan Permukiman Kumuh & PSU Lingkungan Pesisir",
      "opdId": "OPD-04",
      "sektor": "Perumahan & RTH",
      "kecamatan": "Pulomerak",
      "kelurahan": "Tamansari",
      "pagu": 9600000000,
      "fisik": 48,
      "keuangan": 63,
      "status": "Perlu Evaluasi",
      "pelaksana": "PT Karya Pesisir Banten (Simulasi)",
      "targetSelesai": "Des 2026",
      "sumber": "IKD Kawasan Kumuh Ditangani (100%)",
      "deskripsi": "Peningkatan jalan lingkungan paving block, saluran air limbah domestik komunal, dan perbaikan sarana persampahan di pesisir Merak.",
      "catatanPengawasan": "Deviasi +15%: terkendala curah hujan dan penyesuaian titik lahan warga pada jalur pipa komunal.",
      "milestones": [
        {
          "judul": "Rembug warga & penandaan batas jalan",
          "selesai": true,
          "tanggal": "Mar 2026"
        },
        {
          "judul": "Paving block blok 1–3",
          "selesai": true,
          "tanggal": "Agu 2026"
        },
        {
          "judul": "IPAL komunal & sumur resapan",
          "selesai": false,
          "tanggal": "Nov 2026"
        },
        {
          "judul": "Finishing & pemeriksaan akhir",
          "selesai": false,
          "tanggal": "Des 2026"
        }
      ]
    },
    {
      "id": "PRJ-2026-010",
      "tahun": 2026,
      "nama": "Pemasangan 420 Titik PJU Pintar LED Koridor Grogol–Cilegon",
      "opdId": "OPD-05",
      "sektor": "Perhubungan",
      "kecamatan": "Grogol",
      "kelurahan": "Kotasari",
      "pagu": 7400000000,
      "fisik": 81,
      "keuangan": 78,
      "status": "Dalam Pengerjaan",
      "pelaksana": "PT Cahaya Elektrik Daerah (Simulasi)",
      "targetSelesai": "Des 2026",
      "sumber": "Prioritas Keselamatan Jalan Kota",
      "deskripsi": "Penggantian lampu jalan lama dengan LED hemat energi bersensor cahaya & pemantauan gangguan otomatis dari pusat kontrol.",
      "catatanPengawasan": "340 titik telah menyala normal; tersisa 80 titik persimpangan Gerem–Rawa Arum.",
      "milestones": [
        {
          "judul": "Inventarisasi tiang & pengadaan luminer",
          "selesai": true,
          "tanggal": "Apr 2026"
        },
        {
          "judul": "Pemasangan 250 titik tahap 1",
          "selesai": true,
          "tanggal": "Agu 2026"
        },
        {
          "judul": "Pemasangan 170 titik tahap 2 & telemetry",
          "selesai": false,
          "tanggal": "Des 2026"
        }
      ]
    },
    {
      "id": "PRJ-2026-011",
      "tahun": 2026,
      "nama": "Revitalisasi Fasilitas TPS 3R & Pemantauan Kualitas Udara",
      "opdId": "OPD-06",
      "sektor": "Lingkungan Hidup",
      "kecamatan": "Grogol",
      "kelurahan": "Rawa Arum",
      "pagu": 6200000000,
      "fisik": 74,
      "keuangan": 71,
      "status": "Dalam Pengerjaan",
      "pelaksana": "PT Eco Industri Banten (Simulasi)",
      "targetSelesai": "Des 2026",
      "sumber": "Mitigasi Kawasan Industri & RPJMD",
      "deskripsi": "Pembangunan mesin pencacah organik TPS 3R terpadu dan penambahan dua unit sensor kualitas udara ambien real-time dekat permukiman.",
      "catatanPengawasan": "Sensor udara sedang tahap kalibrasi bersama laboratorium lingkungan.",
      "milestones": [
        {
          "judul": "Pembangunan hanggar pemilahan TPS 3R",
          "selesai": true,
          "tanggal": "Jun 2026"
        },
        {
          "judul": "Pemasangan mesin komposter & pencacah",
          "selesai": true,
          "tanggal": "Okt 2026"
        },
        {
          "judul": "Aktivasi 2 sensor kualitas udara ambien",
          "selesai": false,
          "tanggal": "Des 2026"
        }
      ]
    },
    {
      "id": "PRJ-2026-012",
      "tahun": 2026,
      "nama": "Digitalisasi DTKS & Penyaluran Bansos Tepat Sasaran",
      "opdId": "OPD-07",
      "sektor": "Sosial & Kesra",
      "kecamatan": "Cibeber",
      "kelurahan": "Kedaleman",
      "pagu": 5800000000,
      "fisik": 96,
      "keuangan": 94,
      "status": "Selesai",
      "pelaksana": "Tim Terpadu Dinsos (Simulasi)",
      "targetSelesai": "Nov 2026",
      "sumber": "IKU Penurunan Kemiskinan (3,11%)",
      "deskripsi": "Verifikasi lapangan berbasis aplikasi geospasial dan integrasi data penerima santunan serta bantuan pangan non-tunai di 8 kecamatan.",
      "catatanPengawasan": "Tingkat kecocokan data naik signifikan pasca musyawarah kelurahan.",
      "milestones": [
        {
          "judul": "Pelatihan operator 43 kelurahan",
          "selesai": true,
          "tanggal": "Mar 2026"
        },
        {
          "judul": "Verifikasi & validasi lapangan",
          "selesai": true,
          "tanggal": "Jul 2026"
        },
        {
          "judul": "Rekonsiliasi & publikasi ringkasan",
          "selesai": true,
          "tanggal": "Nov 2026"
        }
      ]
    },
    {
      "id": "PRJ-2026-013",
      "tahun": 2026,
      "nama": "Pelatihan Vokasi Industri & Sertifikasi 2.000 Tenaga Kerja",
      "opdId": "OPD-08",
      "sektor": "Ekonomi & Naker",
      "kecamatan": "Citangkil",
      "kelurahan": "Warnasari",
      "pagu": 11000000000,
      "fisik": 79,
      "keuangan": 76,
      "status": "Dalam Pengerjaan",
      "pelaksana": "BLK & Mitra Industri (Simulasi)",
      "targetSelesai": "Des 2026",
      "sumber": "Tabel VI-8 RPJMD (Target 25rb Lap. Kerja)",
      "deskripsi": "Pelatihan pengelasan, otomasi kelistrikan, K3 petrokimia, dan literasi digital dilengkapi sertifikasi kompetensi kerja.",
      "catatanPengawasan": "1.580 peserta sudah menyelesaikan ujian kompetensi; gelombang akhir berjalan hingga Desember.",
      "milestones": [
        {
          "judul": "Gelombang 1–2 (900 peserta)",
          "selesai": true,
          "tanggal": "Jun 2026"
        },
        {
          "judul": "Gelombang 3 (680 peserta)",
          "selesai": true,
          "tanggal": "Okt 2026"
        },
        {
          "judul": "Gelombang 4 & job matching industri",
          "selesai": false,
          "tanggal": "Des 2026"
        }
      ]
    },
    {
      "id": "PRJ-2026-014",
      "tahun": 2026,
      "nama": "Pengembangan Kampung UMK Batik & Kuliner Khas Cilegon",
      "opdId": "OPD-08",
      "sektor": "Ekonomi & Naker",
      "kecamatan": "Cilegon",
      "kelurahan": "Ciwaduk",
      "pagu": 3641000000,
      "fisik": 20,
      "keuangan": 18,
      "status": "Perencanaan",
      "pelaksana": "Swakelola DKUKM (Simulasi)",
      "targetSelesai": "Des 2026",
      "sumber": "Tabel VI-8 RPJMD (2 Jenis Kampung UMK)",
      "deskripsi": "Penataan galeri display bersama, pelatihan pengemasan digital, dan katalog daring untuk perajin batik lokal serta kuliner khas.",
      "catatanPengawasan": "Tahap penetapan lokasi sentra dan penyusunan SOP pengelolaan bersama paguyuban UMK.",
      "milestones": [
        {
          "judul": "Kurasi 100 pelaku UMK binaan",
          "selesai": true,
          "tanggal": "Agu 2026"
        },
        {
          "judul": "Desain gerai & identitas kemasan",
          "selesai": false,
          "tanggal": "Okt 2026"
        },
        {
          "judul": "Peluncuran katalog & festival UMK",
          "selesai": false,
          "tanggal": "Des 2026"
        }
      ]
    },
    {
      "id": "PRJ-2026-015",
      "tahun": 2026,
      "nama": "Integrasi Satu Data Anggaran & Portal SPBE Pantau Layanan",
      "opdId": "OPD-09",
      "sektor": "Tata Kelola & SPBE",
      "kecamatan": "Purwakarta",
      "kelurahan": "Kotabumi",
      "pagu": 5400000000,
      "fisik": 88,
      "keuangan": 84,
      "status": "Dalam Pengerjaan",
      "pelaksana": "PT Digital Pemerintahan (Simulasi)",
      "targetSelesai": "Des 2026",
      "sumber": "Misi 1 & 5 RPJMD (Command Center & SPBE)",
      "deskripsi": "Pembangunan API interoperabilitas antar OPD untuk visualisasi terbuka realisasi program, pengaduan warga, dan indikator kinerja daerah.",
      "catatanPengawasan": "Uji penetrasi keamanan & integrasi SSO pegawai telah lulus.",
      "milestones": [
        {
          "judul": "Arsitektur metadata & API gateway",
          "selesai": true,
          "tanggal": "Apr 2026"
        },
        {
          "judul": "Uji coba dashboard publik & aduan",
          "selesai": true,
          "tanggal": "Sep 2026"
        },
        {
          "judul": "Bimbingan teknis admin 10 OPD",
          "selesai": false,
          "tanggal": "Des 2026"
        }
      ]
    },
    {
      "id": "PRJ-2026-016",
      "tahun": 2026,
      "nama": "Pembangunan Gedung Fasilitas Komunitas & Olahraga Cibeber",
      "opdId": "OPD-04",
      "sektor": "Perumahan & RTH",
      "kecamatan": "Ciwandan",
      "kelurahan": "Banjarnegara",
      "pagu": 5250000000,
      "fisik": 15,
      "keuangan": 12,
      "status": "Perencanaan",
      "pelaksana": "Tahap Tender Ulang (Simulasi)",
      "targetSelesai": "Q1 2027",
      "sumber": "Tabel VI-8 RPJMD (8 Fasilitas Hobby)",
      "deskripsi": "Penyediaan ruang terbuka komunitas pemuda, lapangan serbaguna ramah difabel, dan taman edukasi lingkungan.",
      "catatanPengawasan": "Menunggu finalisasi evaluasi dokumen penawaran tender ulang agar kualitas konstruksi terjamin.",
      "milestones": [
        {
          "judul": "Sertifikasi status lahan aset daerah",
          "selesai": true,
          "tanggal": "Mei 2026"
        },
        {
          "judul": "Review gambar kerja & RAB",
          "selesai": true,
          "tanggal": "Sep 2026"
        },
        {
          "judul": "Tender konstruksi & penetapan pemenang",
          "selesai": false,
          "tanggal": "Des 2026"
        }
      ]
    }
  ],
  "reports": [
    {
      "tiket": "PCG-2026-001",
      "tanggal": "2026-12-20",
      "judul": "Genangan Air Lama Surut di Depan Pasar Kranggot",
      "kategori": "Jalan / Drainase",
      "kecamatan": "Jombang",
      "kelurahan": "Jombang Wetan",
      "lokasiDetail": "Jl. SA Tirtayasa dekat gerbang timur Pasar Kranggot",
      "deskripsi": "Saat hujan deras lebih dari 30 menit, saluran di sisi timur pasar meluap hingga 25 cm karena tumpukan sedimen di mulut gorong-gorong.",
      "pelapor": "Rudi Hartono",
      "anonim": false,
      "status": "Diproses",
      "proyekId": "PRJ-2026-001",
      "dukungan": 34,
      "foto": null,
      "timeline": [
        {
          "waktu": "20 Des 2026",
          "status": "Menunggu Verifikasi",
          "catatan": "Laporan diterima sistem & nomor tiket diterbitkan."
        },
        {
          "waktu": "21 Des 2026",
          "status": "Diverifikasi",
          "catatan": "Admin memvalidasi foto lokasi dan mengaitkan dengan proyek PRJ-2026-001."
        },
        {
          "waktu": "23 Des 2026",
          "status": "Diproses",
          "catatan": "Tim teknis DPUPR menjadwalkan pengerukan sedimen darurat dan evaluasi progres kontraktor."
        }
      ]
    },
    {
      "tiket": "PCG-2026-002",
      "tanggal": "2026-12-22",
      "judul": "Enam Tiang Lampu Jalan Padam di Akses Menuju Gerem",
      "kategori": "Lampu Jalan / PJU",
      "kecamatan": "Grogol",
      "kelurahan": "Gerem",
      "lokasiDetail": "Ruas Jl. Raya Merak–Gerem Km 3,5 dekat jembatan penyeberangan",
      "deskripsi": "Sejak pekan lalu enam tiang lampu berturut-turut tidak menyala mulai pukul 18.00 WIB, membahayakan pengendara motor dan pekerja shift malam.",
      "pelapor": "Anonim (Warga)",
      "anonim": true,
      "status": "Diverifikasi",
      "proyekId": "PRJ-2026-010",
      "dukungan": 27,
      "foto": null,
      "timeline": [
        {
          "waktu": "22 Des 2026",
          "status": "Menunggu Verifikasi",
          "catatan": "Laporan masuk melalui kanal warga."
        },
        {
          "waktu": "24 Des 2026",
          "status": "Diverifikasi",
          "catatan": "Titik lampu telah dikonfirmasi berada di luar segmen PJU LED baru dan diteruskan ke Dishub."
        }
      ]
    },
    {
      "tiket": "PCG-2026-003",
      "tanggal": "2026-12-15",
      "judul": "Taman Kelurahan Bagendung Sangat Membantu, Mohon Tambahan Tempat Sampah Terpilah",
      "kategori": "RTH / Taman",
      "kecamatan": "Cilegon",
      "kelurahan": "Bagendung",
      "lokasiDetail": "Area jogging track selatan Taman Bagendung",
      "deskripsi": "Apresiasi atas selesainya pembangunan taman. Namun pada akhir pekan pengunjung cukup ramai sehingga dua tempat sampah yang ada sering penuh.",
      "pelapor": "Siti Rahmawati",
      "anonim": false,
      "status": "Selesai",
      "proyekId": "PRJ-2026-008",
      "dukungan": 19,
      "foto": null,
      "timeline": [
        {
          "waktu": "15 Des 2026",
          "status": "Menunggu Verifikasi",
          "catatan": "Aspirasi masuk ke portal."
        },
        {
          "waktu": "16 Des 2026",
          "status": "Diproses",
          "catatan": "Disperkim berkoordinasi dengan DLH untuk penambahan 4 unit tempat sampah terpilah."
        },
        {
          "waktu": "26 Des 2026",
          "status": "Selesai",
          "catatan": "Empat unit tempat sampah organik/anorganik telah terpasang di jalur selatan taman."
        }
      ]
    },
    {
      "tiket": "PCG-2026-004",
      "tanggal": "2026-12-27",
      "judul": "Antrean Ruang Bersalin & Informasi Jadwal Renovasi Puskesmas",
      "kategori": "Kesehatan",
      "kecamatan": "Pulomerak",
      "kelurahan": "Mekarsari",
      "lokasiDetail": "Halaman depan Puskesmas Pulomerak",
      "deskripsi": "Mohon dipasang papan informasi jadwal penyelesaian renovasi dan alur layanan alternatif bagi ibu hamil agar warga tidak kebingungan saat berobat.",
      "pelapor": "Nurhayati",
      "anonim": false,
      "status": "Menunggu Verifikasi",
      "proyekId": "PRJ-2026-006",
      "dukungan": 15,
      "foto": null,
      "timeline": [
        {
          "waktu": "27 Des 2026",
          "status": "Menunggu Verifikasi",
          "catatan": "Laporan baru masuk dan menunggu peninjauan admin (Simulasi)."
        }
      ]
    },
    {
      "tiket": "PCG-2026-005",
      "tanggal": "2026-12-18",
      "judul": "Debu Bekas Galian Pipa Air Bersih Belum Dibersihkan Sepenuhnya",
      "kategori": "Lingkungan / Sampah",
      "kecamatan": "Citangkil",
      "kelurahan": "Kebonsari",
      "lokasiDetail": "Gang Masjid Al-Ikhlas RT 03 / RW 02",
      "deskripsi": "Setelah pemasangan pipa HDPE, sisa tanah merah di pinggir jalan menjadi debu saat siang hari dan licin saat hujan gerimis.",
      "pelapor": "Hendra Wijaya",
      "anonim": false,
      "status": "Diproses",
      "proyekId": "PRJ-2026-003",
      "dukungan": 12,
      "foto": null,
      "timeline": [
        {
          "waktu": "18 Des 2026",
          "status": "Menunggu Verifikasi",
          "catatan": "Laporan diterima."
        },
        {
          "waktu": "19 Des 2026",
          "status": "Diverifikasi",
          "catatan": "Terkait langsung dengan proyek PRJ-2026-003."
        },
        {
          "waktu": "22 Des 2026",
          "status": "Diproses",
          "catatan": "Kontraktor diinstruksikan melakukan penyiraman & pembersihan bahu jalan setiap sore."
        }
      ]
    },
    {
      "tiket": "PCG-2026-006",
      "tanggal": "2026-12-12",
      "judul": "Usulan Akses Trotoar Landai bagi Kursi Roda Menuju Kantor Kecamatan",
      "kategori": "Layanan Publik",
      "kecamatan": "Purwakarta",
      "kelurahan": "Purwakarta",
      "lokasiDetail": "Pintu masuk utama & area parkir samping",
      "deskripsi": "Beberapa segmen ramp untuk penyandang disabilitas dan lansia cukup curam. Mohon penyesuaian kemiringan sesuai standar aksesibilitas.",
      "pelapor": "Anonim (Warga)",
      "anonim": true,
      "status": "Diverifikasi",
      "proyekId": "",
      "dukungan": 22,
      "foto": null,
      "timeline": [
        {
          "waktu": "12 Des 2026",
          "status": "Menunggu Verifikasi",
          "catatan": "Usulan warga diterima."
        },
        {
          "waktu": "14 Des 2026",
          "status": "Diverifikasi",
          "catatan": "Dicatat dalam daftar usulan Musrenbang Kecamatan Purwakarta tahun berikutnya."
        }
      ]
    },
    {
      "tiket": "PCG-2026-007",
      "tanggal": "2026-12-10",
      "judul": "Apresiasi Transparansi Pengumuman Kuota Beasiswa Full Sarjana",
      "kategori": "Pendidikan",
      "kecamatan": "Cibeber",
      "kelurahan": "Kalitimbang",
      "lokasiDetail": "Portal pengumuman pendidikan daerah",
      "deskripsi": "Proses seleksi tahun ini lebih mudah dipantau. Usul ke depan daftar kuota penerima per kecamatan juga ditampilkan secara agregat (tanpa membuka data pribadi).",
      "pelapor": "Fajar Maulana",
      "anonim": false,
      "status": "Selesai",
      "proyekId": "PRJ-2026-004",
      "dukungan": 41,
      "foto": null,
      "timeline": [
        {
          "waktu": "10 Des 2026",
          "status": "Menunggu Verifikasi",
          "catatan": "Masukan diterima."
        },
        {
          "waktu": "13 Des 2026",
          "status": "Selesai",
          "catatan": "Rekomendasi agregasi statistik per kecamatan dicatat untuk pembaruan portal 2027."
        }
      ]
    },
    {
      "tiket": "PCG-2026-008",
      "tanggal": "2026-12-26",
      "judul": "Paving Block Gang Pesisir Belum Tersambung 40 Meter",
      "kategori": "Jalan / Drainase",
      "kecamatan": "Pulomerak",
      "kelurahan": "Tamansari",
      "lokasiDetail": "Lingkungan RW 04 dekat dermaga rakyat",
      "deskripsi": "Ujung jalan gang terputus sepanjang ±40 meter dari segmen paving block baru sehingga saat rob atau hujan warga kesulitan melintas.",
      "pelapor": "Agus Salim",
      "anonim": false,
      "status": "Diverifikasi",
      "proyekId": "PRJ-2026-009",
      "dukungan": 18,
      "foto": null,
      "timeline": [
        {
          "waktu": "26 Des 2026",
          "status": "Menunggu Verifikasi",
          "catatan": "Laporan diterima."
        },
        {
          "waktu": "28 Des 2026",
          "status": "Diverifikasi",
          "catatan": "Tim teknis Disperkim akan mencocokkan batas paket pengerjaan PRJ-2026-009."
        }
      ]
    }
  ],
  "documents": [
    {
      "id": "DOC-2026-01",
      "nomor": "Perda Kota Cilegon No. 8 Tahun 2025",
      "judul": "APBD Kota Cilegon Tahun Anggaran 2026 & Lampiran I",
      "kategori": "Sumber Resmi",
      "tanggal": "31 Des 2025",
      "ukuran": "19 Halaman PDF",
      "sumberTipe": "resmi",
      "ringkasan": "Peraturan Daerah resmi penetapan APBD TA 2026 (Pendapatan Rp 1,94 T; Belanja Rp 2,00 T; Pembiayaan Netto Rp 66 M; SILPA Rp 0) disertai cetak SIPD-RI 7 Jan 2026.",
      "hash": "8a3d9f20c4e1b77a9e12d0f4a6b8c13e"
    },
    {
      "id": "DOC-2021-01",
      "nomor": "Perda Kota Cilegon No. 7 Tahun 2021",
      "judul": "RPJMD Kota Cilegon Tahun 2021–2026 (Buku I)",
      "kategori": "Sumber Resmi",
      "tanggal": "26 Agu 2021",
      "ukuran": "446 Halaman PDF",
      "sumberTipe": "rpjmd",
      "ringkasan": "Dokumen perencanaan jangka menengah memuat kondisi geografis 8 kecamatan & 43 kelurahan, historis APBD 2016–2020, proyeksi 2021–2026, Visi-Misi, Tabel VI-8, serta target IKU & IKD.",
      "hash": "c1f472e90ab5d6218493fe7b2019c8aa"
    },
    {
      "id": "DOC-2026-02",
      "nomor": "AUDIT-SIM-001/PCG/2026",
      "judul": "Catatan Rekonsiliasi Akademik: Pasal 8 ayat (7) vs Lampiran I APBD 2026",
      "kategori": "Analisis Akademik",
      "tanggal": "29 Des 2026",
      "ukuran": "Ringkasan Cetak",
      "sumberTipe": "resmi",
      "ringkasan": "Temuan selisih Rp 1.500.000.000 pada pos Belanja Bantuan Sosial antara naskah batang tubuh (Rp 11,81 M) dan Lampiran I SIPD-RI (Rp 10,31 M), serta label Pasal 8 ayat (3) Belanja Barang & Jasa.",
      "hash": "5d291b88a7f0e41c3b82d60f11e9a4c2"
    },
    {
      "id": "DOC-2026-03",
      "nomor": "SIM-SERAPAN-TW4/2026",
      "judul": "Laporan Ringkas Serapan 10 OPD & Monitoring 16 Proyek Prioritas (Simulasi)",
      "kategori": "Simulasi Akademik",
      "tanggal": "29 Des 2026",
      "ukuran": "Ringkasan Cetak",
      "sumberTipe": "simulasi",
      "ringkasan": "Simulasi alokasi 10 OPD yang dikalibrasi persis terhadap total Belanja Daerah resmi Rp 2.001.841.743.000 beserta deteksi deviasi fisik vs keuangan 3 proyek.",
      "hash": "f7e2046c9b31a8d502e74cb16a8f3d90"
    },
    {
      "id": "DOC-2026-04",
      "nomor": "SIM-ASP-2026/Q4",
      "judul": "Rekapitulasi Aspirasi & Pengaduan Warga PantauCilegon (Simulasi)",
      "kategori": "Simulasi Akademik",
      "tanggal": "29 Des 2026",
      "ukuran": "Ringkasan Cetak",
      "sumberTipe": "simulasi",
      "ringkasan": "Ringkasan tiket aduan warga lintas 8 kecamatan beserta status verifikasi, jumlah dukungan warga, dan keterkaitan proyek prioritas.",
      "hash": "39ab6d14e0f872c5b1904ea3c8d2f651"
    }
  ],
  "changelog": [
    {
      "versi": "v2.0.0",
      "tanggal": "29 Des 2026",
      "tipe": "Rilis Besar",
      "judul": "Integrasi Resmi Perda APBD TA 2026 (No. 8/2025) & RPJMD 2021–2026 (No. 7/2021)",
      "deskripsi": "Mengganti angka makro fiktif dengan data resmi APBD TA 2026 (Rp 2,00 T), menambahkan panel Proyeksi RPJMD vs Penetapan APBD 2026, catatan rekonsiliasi Pasal 8 vs Lampiran I, tabel IKU/IKD, dan 13 program prioritas Tabel VI-8."
    },
    {
      "versi": "v1.4.0",
      "tanggal": "24 Des 2026",
      "tipe": "UI & Aksesibilitas",
      "judul": "Finalisasi Living Design System & Cetakan QR TTD Elektronik Simulasi",
      "deskripsi": "Menambahkan stylesheet cetak A4 @media print, token kontras WCAG AA, dan dokumentasi interaktif design-system.html."
    },
    {
      "versi": "v1.2.0",
      "tanggal": "18 Des 2026",
      "tipe": "Fitur Baru",
      "judul": "Peta Grid 8 Kecamatan & Deteksi Deviasi Otomatis",
      "deskripsi": "Menghubungkan 43 kelurahan resmi Kota Cilegon (Kode BPS 3672) ke filter monitoring proyek dan dropdown berantai pengaduan warga."
    },
    {
      "versi": "v1.0.0",
      "tanggal": "05 Des 2026",
      "tipe": "Inisiasi",
      "judul": "Prototipe Awal PantauCilegon (Data Simulasi Akademik)",
      "deskripsi": "Rancangan arsitektur informasi 6 modul dan alur verifikasi Mode Warga ↔ Mode Admin menggunakan localStorage."
    }
  ]
};
