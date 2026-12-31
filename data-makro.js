/**
 * Data Lengkap Cheat Sheet Indikator Makro Sosial Ekonomi
 * BPS Kabupaten Bone - Edisi 2026
 *
 * Diekstrak utuh dari:
 * 1. Indikator Makro.docx (Indikator Makro Sosial Ekonomi Kabupaten Bone 2026 — 62 grafik & 60 tabel)
 * 2. Sumber Indikator Makro.docx (Cheat Sheet Agen PST — Pemetaan Indikator & Sumber Data)
 *
 * Seluruh angka serial grafik diekstrak langsung dari grafik resmi pada dokumen sumber.
 * Format angka Indonesia (koma untuk desimal, titik untuk ribuan) dipertahankan utuh.
 *
 * Teks pop-up per bagian (perbarui tiap tahun di sini):
 * - sumberSurvei + catatanUmum: pop-up "Sumber Informasi".
 * - infoGrafik: pop-up "?" di judul tiap grup grafik. "grup" harus sama persis
 *   dengan "group" pada grafiknya; "tabel" = judul tabel rujukan, "catatan" = catatan teknis.
 */
window.PST_MAKRO_DATA = {
  "meta": {
    "judul": "Indikator Makro Sosial Ekonomi",
    "wilayah": "Kabupaten Bone",
    "tahun": "2026",
    "subjudul": "Sumber Informasi",
    "isiDokumen": "Grafik dari semua tabel di spreadsheet Indikator Makro Sosial Ekonomi Kabupaten Bone 2026: kependudukan, kemiskinan, ketenagakerjaan, pembangunan manusia, pertumbuhan ekonomi, PDRB triwulanan, inflasi, pariwisata, dan produksi padi. Disusun dalam 10 bagian.",
    "catatanBaca": ["Format angka Indonesia: koma untuk desimal, titik untuk ribuan.", "Angka di grafik diambil langsung dari spreadsheet, tidak dibulatkan ulang.", "Sel kosong (…) atau bertanda - tidak digambar.", "Tanda * menandai angka sementara sesuai keterangan tiap tabel."]
  },
  "kpis": [
    {
      "id": "kpi-01",
      "topik": "Kependudukan",
      "indikator": "Jumlah penduduk",
      "satuan": "ribu jiwa",
      "nilai": "844,02",
      "periode": "2026",
      "pembanding": "801,78 (2020)",
      "trendText": "+42,24 rb (+5,27%) vs 2020",
      "trendTone": "neutral",
      "sumber": "Proyeksi Penduduk SP2020",
      "sourceChip": "SP2020 & Proyeksi",
      "bagianLabel": "Bagian 01",
      "targetId": "makro-01",
      "color": "#2563EB",
      "icon": "users"
    },
    {
      "id": "kpi-02",
      "topik": "Kemiskinan",
      "indikator": "Penduduk miskin (P0)",
      "satuan": "%",
      "nilai": "8,99%",
      "periode": "2026",
      "pembanding": "10,68% (2020)",
      "trendText": "▼ -1,69 poin vs 2020",
      "trendTone": "positive",
      "sumber": "Susenas",
      "sourceChip": "Susenas",
      "bagianLabel": "Bagian 02",
      "targetId": "makro-02",
      "color": "#EA580C",
      "icon": "shield"
    },
    {
      "id": "kpi-03",
      "topik": "Ketenagakerjaan",
      "indikator": "Tingkat Pengangguran Terbuka (TPT)",
      "satuan": "%",
      "nilai": "2,40%",
      "periode": "2026",
      "pembanding": "3,20% (2020)",
      "trendText": "▼ -0,80 poin vs 2020",
      "trendTone": "positive",
      "sumber": "Sakernas",
      "sourceChip": "Sakernas",
      "bagianLabel": "Bagian 03",
      "targetId": "makro-03",
      "color": "#0D9488",
      "icon": "briefcase"
    },
    {
      "id": "kpi-04",
      "topik": "Pembangunan Manusia",
      "indikator": "Indeks Pembangunan Manusia (IPM)",
      "satuan": "poin",
      "nilai": "72,60",
      "periode": "2026",
      "pembanding": "68,46 (2020)",
      "trendText": "▲ +4,14 poin vs 2020",
      "trendTone": "positive",
      "sumber": "Berbagai sensus dan survei",
      "sourceChip": "Kompilasi (SP & Susenas)",
      "bagianLabel": "Bagian 04",
      "targetId": "makro-04",
      "color": "#7C3AED",
      "icon": "award"
    },
    {
      "id": "kpi-05",
      "topik": "Ekonomi",
      "indikator": "Laju Pertumbuhan Ekonomi",
      "satuan": "%",
      "nilai": "6,03%",
      "periode": "2025**",
      "pembanding": "-0,25% (2020)",
      "trendText": "▲ +6,28 poin vs 2020",
      "trendTone": "positive",
      "sumber": "PDRB Kabupaten Bone",
      "sourceChip": "Neraca Wilayah",
      "bagianLabel": "Bagian 05",
      "targetId": "makro-05",
      "color": "#059669",
      "icon": "trending"
    },
    {
      "id": "kpi-06",
      "topik": "PDRB Triwulanan",
      "indikator": "PDRB ADHB Triwulan III",
      "satuan": "miliar Rp",
      "nilai": "16.827,86",
      "periode": "2026",
      "pembanding": "14.689,44 (III 2025)",
      "trendText": "▲ +14,56% vs III 2025",
      "trendTone": "positive",
      "sumber": "PDRB Triwulanan",
      "sourceChip": "Neraca Wilayah",
      "bagianLabel": "Bagian 06 dan 07",
      "targetId": "makro-07",
      "color": "#059669",
      "icon": "layers"
    },
    {
      "id": "kpi-07",
      "topik": "Inflasi",
      "indikator": "Inflasi y-on-y November",
      "satuan": "%",
      "nilai": "3,47%",
      "periode": "2026",
      "pembanding": "2,63% (Nov 2025)",
      "trendText": "▲ +0,84 poin vs Nov 2025",
      "trendTone": "warning",
      "sumber": "Survei Harga Konsumen",
      "sourceChip": "SHK (Watampone)",
      "bagianLabel": "Bagian 08",
      "targetId": "makro-08",
      "color": "#E11D48",
      "icon": "activity"
    },
    {
      "id": "kpi-08",
      "topik": "Pariwisata",
      "indikator": "Kunjungan wisatawan",
      "satuan": "kunjungan",
      "nilai": "117.824",
      "periode": "2025",
      "pembanding": "48.767 (2020)",
      "trendText": "▲ +141,6% vs 2020",
      "trendTone": "positive",
      "sumber": "Dinas Pariwisata Kab. Bone",
      "sourceChip": "Dinas Pariwisata",
      "bagianLabel": "Bagian 09",
      "targetId": "makro-09",
      "color": "#D97706",
      "icon": "compass"
    },
    {
      "id": "kpi-09",
      "topik": "Produksi Padi",
      "indikator": "Produksi padi",
      "satuan": "ton GKG",
      "nilai": "745.475",
      "periode": "2026*",
      "pembanding": "771.449 (2020)",
      "trendText": "▼ -3,37% vs 2020",
      "trendTone": "negative",
      "sumber": "Luas panen dan produksi padi",
      "sourceChip": "KSA & Ubinan",
      "bagianLabel": "Bagian 10",
      "targetId": "makro-10",
      "color": "#65A30D",
      "icon": "leaf"
    }
  ],
  "quickReference": {
    "headers": ["Topik", "Indikator Utama", "Sumber Data / Kegiatan", "Cakupan Periode Rilis"],
    "rows": [
      {
        "topik": "Kependudukan",
        "indikator": "Jumlah penduduk, LPP, Rasio JK, Kepadatan",
        "sumber": "SP2020 & Proyeksi SP2020",
        "periode": "10 tahunan (Sensus) / Tahunan (Proyeksi)",
        "targetId": "makro-01",
        "color": "#2563EB"
      },
      {
        "topik": "Kemiskinan",
        "indikator": "GK, P0, P1, P2, Gini Ratio",
        "sumber": "Susenas",
        "periode": "Tahunan (Kabupaten)",
        "targetId": "makro-02",
        "color": "#EA580C"
      },
      {
        "topik": "Ketenagakerjaan",
        "indikator": "TPT, TPAK, Profil Pekerja",
        "sumber": "Sakernas",
        "periode": "Tahunan (Kabupaten)",
        "targetId": "makro-03",
        "color": "#0D9488"
      },
      {
        "topik": "Pembangunan Manusia",
        "indikator": "IPM, UHH, HLS, RLS, PPP, IPG, IKG, IDG",
        "sumber": "Kompilasi (SP, Susenas, dll.)",
        "periode": "Tahunan",
        "targetId": "makro-04",
        "color": "#7C3AED"
      },
      {
        "topik": "Ekonomi / PDRB",
        "indikator": "ADHB, ADHK, Pertumbuhan (q-to-q, y-on-y, c-to-c)",
        "sumber": "Neraca Wilayah / Kompilasi",
        "periode": "Tahunan & Triwulanan",
        "targetId": "makro-05",
        "color": "#059669"
      },
      {
        "topik": "Inflasi",
        "indikator": "IHK, Inflasi (m-to-m, y-to-d, y-on-y), Andil",
        "sumber": "Survei Harga Konsumen (SHK)",
        "periode": "Bulanan",
        "targetId": "makro-08",
        "color": "#E11D48"
      },
      {
        "topik": "Pariwisata",
        "indikator": "TPK Hotel & Lama Menginap",
        "sumber": "Survei TPK Hotel / VHTS (BPS)",
        "periode": "Bulanan / Tahunan",
        "targetId": "makro-09",
        "color": "#D97706"
      },
      {
        "topik": "Pariwisata",
        "indikator": "Jumlah Kunjungan Wisatawan",
        "sumber": "Dinas Pariwisata Kab. Bone",
        "periode": "Tahunan",
        "targetId": "makro-09",
        "color": "#D97706"
      },
      {
        "topik": "Produksi Padi",
        "indikator": "Luas Panen, Produksi Padi (GKG) & Beras",
        "sumber": "KSA & Ubinan (Luas Panen & Produksi)",
        "periode": "Bulanan / Tahunan (Angka Sementara)",
        "targetId": "makro-10",
        "color": "#65A30D"
      }
    ]
  },
  "topik": [
    {
      "id": "makro-01",
      "nomor": "01",
      "judul": "Kependudukan",
      "color": "#2563EB",
      "icon": "users",
      "statusBadges": [
        {
          "label": "SP2020 & Proyeksi 2021–2026",
          "tone": "blue"
        }
      ],
      "kpiUtama": {
        "label": "Jumlah Penduduk (2026)",
        "nilai": "844,02 ribu jiwa",
        "pembanding": "801,78 ribu jiwa (2020)"
      },
      "periodeRilis": "10 tahunan (Sensus) / Tahunan (Proyeksi)",
      "sumberSurvei": ["Sensus Penduduk 2020 (SP2020) dan Proyeksi Penduduk hasil SP2020.", "Publikasi Proyeksi Penduduk Kabupaten/Kota Provinsi Sulawesi Selatan 2020–2035 Hasil Sensus Penduduk 2020."],
      "indikator": ["Jumlah penduduk menurut kelompok umur dan jenis kelamin (ribu jiwa).", "Laju Pertumbuhan Penduduk (LPP).", "Kepadatan penduduk.", "Rasio jenis kelamin.", "Rasio ketergantungan."],
      "catatanUmum": ["Data tahun **2020** merupakan hasil pencacahan aktual **SP2020 (kondisi September)**.", "Data tahun **2021 ke atas** (hingga 2026 di tabel) merupakan angka **Proyeksi Penduduk** (pertengahan tahun/Juni) yang bersumber dari publikasi Proyeksi Penduduk Kabupaten/Kota Provinsi Sulawesi Selatan 2020–2035 Hasil SP2020."],
      "infoGrafik": [
        {
          "grup": "Tabel 1.2 · Demografi penduduk, 2020–2026",
          "tabel": ["Tabel 1.2 — Demografi Penduduk Kabupaten Bone, 2020–2025."],
          "catatan": ["**LPP 2020** dihitung dengan membandingkan SP2020 (September) terhadap SP2010 (Mei), sedangkan **LPP 2021–2024** membandingkan proyeksi Juni terhadap SP2020 (September).", "Jika pengguna menanyakan kepadatan penduduk, perhatikan adanya perubahan referensi **luas wilayah** Kabupaten Bone: **4.559 km²** (2021 dan sebelumnya), **4.571,03 km²** (2022), dan **4.567,36 km²** (2023 dan seterusnya)."]
        },
        {
          "grup": "Tabel 1.1 · Penduduk menurut kelompok umur & jenis kelamin, 2020–2026",
          "tabel": ["Tabel 1.1 — Jumlah Penduduk Kabupaten Bone Menurut Kelompok Umur (ribu jiwa), 2020–2025 (grafik mencakup 2020–2026)."],
          "catatan": ["Catatan grafik Tabel 1.1: piramida dan total per kelompok umur memakai angka 2026; grafik jenis kelamin dan kelompok umur besar memuat 2020 sampai 2026. Tabel lengkap 2020–2026 ikut terunduh di sheet \"Tabel sumber\" lewat tombol unduh tiap grafik."]
        }
      ],
      "charts": [
        {
          "id": "ch-01-001",
          "group": "Tabel 1.2 · Demografi penduduk, 2020–2026",
          "title": "Jumlah penduduk",
          "unit": "ribu jiwa",
          "decimals": 2,
          "kind": "bar",
          "span": 2,
          "spark": true,
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025", "2026"],
          "datasets": [
            {
              "label": "Jumlah penduduk",
              "data": [801.78, 808.94, 816.01, 823.08, 830.12, 837.1, 844.02],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-01-002",
          "group": "Tabel 1.2 · Demografi penduduk, 2020–2026",
          "title": "Laju pertumbuhan penduduk",
          "unit": "%",
          "decimals": 2,
          "kind": "line",
          "span": 1,
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025", "2026"],
          "datasets": [
            {
              "label": "Laju pertumbuhan",
              "data": [1.08, 1.19, 1.01, 0.96, 0.93, 0.91, 0.86],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-01-003",
          "group": "Tabel 1.2 · Demografi penduduk, 2020–2026",
          "title": "Kepadatan penduduk",
          "unit": "jiwa/km²",
          "decimals": 0,
          "kind": "bar",
          "span": 1,
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025", "2026"],
          "datasets": [
            {
              "label": "Kepadatan",
              "data": [176, 177, 179, 180, 182, 183, 185],
              "tone": "a2"
            }
          ]
        },
        {
          "id": "ch-01-004",
          "group": "Tabel 1.2 · Demografi penduduk, 2020–2026",
          "title": "Rasio jenis kelamin",
          "unit": "L per 100 P",
          "decimals": 2,
          "kind": "line",
          "span": 2,
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025", "2026"],
          "datasets": [
            {
              "label": "Rasio JK",
              "data": [95.51, 95.4, 95.59, 95.76, 95.92, 96.1, 96.2],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-01-005",
          "better": "down",
          "group": "Tabel 1.2 · Demografi penduduk, 2020–2026",
          "title": "Rasio ketergantungan",
          "unit": "%",
          "decimals": 2,
          "kind": "line",
          "span": 2,
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025", "2026"],
          "datasets": [
            {
              "label": "Rasio ketergantungan",
              "data": [45.98, 45.9, 45.64, 45.5, 45.49, 45.62, 45.88],
              "tone": "ink"
            }
          ]
        },
        {
          "id": "ch-01-006",
          "group": "Tabel 1.1 · Penduduk menurut kelompok umur & jenis kelamin, 2020–2026",
          "title": "Piramida penduduk 2026",
          "unit": "ribu jiwa",
          "decimals": 2,
          "kind": "pyramid",
          "span": 2,
          "height": 360,
          "labels": ["75+", "70-74", "65-69", "60-64", "55-59", "50-54", "45-49", "40-44", "35-39", "30-34", "25-29", "20-24", "15-19", "10-14", "5-9", "0-4"],
          "datasets": [
            {
              "label": "Laki-laki",
              "data": [11.03, 9.8, 13.47, 16.92, 21.41, 25.03, 26.22, 26.62, 28.75, 33.99, 36.19, 37.04, 34.09, 29.18, 30.1, 34.03],
              "tone": "a"
            },
            {
              "label": "Perempuan",
              "data": [16.61, 13.24, 17.37, 20.64, 24.14, 27.15, 28.04, 28.13, 29.54, 32.93, 34.42, 35.04, 32.3, 28.7, 29.29, 32.62],
              "tone": "a2"
            }
          ],
          "table": {
            "title": "Tabel 1.1 Jumlah Penduduk Kabupaten Bone Menurut Kelompok Umur dan Jenis Kelamin (ribu jiwa), 2020–2026",
            "headers": ["Kelompok Umur", "2020 Laki-laki", "2020 Perempuan", "2020 Total", "2021 Laki-laki", "2021 Perempuan", "2021 Total", "2022 Laki-laki", "2022 Perempuan", "2022 Total", "2023 Laki-laki", "2023 Perempuan", "2023 Total", "2024 Laki-laki", "2024 Perempuan", "2024 Total", "2025 Laki-laki", "2025 Perempuan", "2025 Total", "2026 Laki-laki", "2026 Perempuan", "2026 Total"],
            "rows": [
              ["0-4", 29.24, 28.48, 57.72, 30.21, 29.28, 59.5, 31.21, 30.15, 61.35, 32.15, 30.98, 63.13, 33.04, 31.77, 64.81, 33.93, 32.51, 66.44, 34.03, 32.62, 66.65],
              ["5-9", 29.75, 29.03, 58.78, 29.07, 28.5, 57.58, 28.75, 28.22, 56.97, 28.7, 28.14, 56.84, 28.86, 28.23, 57.09, 29.09, 28.44, 57.53, 30.1, 29.29, 59.4],
              ["10-14", 35.24, 33.23, 68.47, 34.16, 32.35, 66.51, 33.01, 31.48, 64.48, 31.81, 30.61, 62.42, 30.71, 29.82, 60.53, 29.8, 29.17, 58.97, 29.18, 28.7, 57.87],
              ["15-19", 37.73, 35.94, 73.67, 37.48, 35.6, 73.08, 37.14, 35.16, 72.29, 36.63, 34.57, 71.2, 35.95, 33.88, 69.82, 35.1, 33.12, 68.22, 34.09, 32.3, 66.39],
              ["20-24", 35.91, 34.63, 70.54, 36.26, 34.81, 71.07, 36.66, 35.08, 71.73, 37, 35.29, 72.3, 37.2, 35.39, 72.6, 37.21, 35.31, 72.52, 37.04, 35.04, 72.08],
              ["25-29", 33.04, 32.5, 65.54, 33.81, 32.97, 66.78, 34.45, 33.38, 67.83, 34.95, 33.69, 68.64, 35.38, 33.95, 69.33, 35.78, 34.18, 69.96, 36.19, 34.42, 70.61],
              ["30-34", 28.21, 29.31, 57.53, 28.94, 29.74, 58.68, 29.94, 30.36, 60.3, 31.06, 31.07, 62.12, 32.17, 31.77, 63.93, 33.17, 32.41, 65.57, 33.99, 32.93, 66.92],
              ["35-39", 26.9, 28.58, 55.49, 26.88, 28.49, 55.37, 26.95, 28.48, 55.43, 27.11, 28.55, 55.66, 27.43, 28.73, 56.16, 27.97, 29.06, 57.02, 28.75, 29.54, 58.28],
              ["40-44", 26.48, 28.57, 55.05, 26.49, 28.48, 54.96, 26.52, 28.4, 54.92, 26.54, 28.31, 54.85, 26.56, 28.22, 54.79, 26.59, 28.17, 54.75, 26.62, 28.13, 54.75],
              ["45-49", 25.33, 27.38, 52.72, 25.62, 27.64, 53.26, 25.85, 27.86, 53.71, 26, 27.99, 53.99, 26.09, 28.06, 54.15, 26.17, 28.07, 54.24, 26.22, 28.04, 54.26],
              ["50-54", 21.82, 24.32, 46.14, 22.44, 24.83, 47.26, 23.09, 25.39, 48.49, 23.71, 25.94, 49.66, 24.25, 26.43, 50.69, 24.7, 26.84, 51.54, 25.03, 27.15, 52.19],
              ["55-59", 17.83, 21.26, 39.1, 18.3, 21.64, 39.93, 18.87, 22.08, 40.95, 19.49, 22.55, 42.04, 20.13, 23.06, 43.19, 20.78, 23.59, 44.36, 21.41, 24.14, 45.55],
              ["60-64", 14.96, 18.5, 33.46, 15.22, 18.83, 34.05, 15.48, 19.17, 34.65, 15.75, 19.5, 35.24, 16.06, 19.85, 35.9, 16.45, 20.22, 36.67, 16.92, 20.64, 37.56],
              ["65-69", 11.68, 14.86, 26.54, 11.92, 15.29, 27.21, 12.24, 15.74, 27.98, 12.58, 16.18, 28.76, 12.9, 16.6, 29.5, 13.2, 17, 30.2, 13.47, 17.37, 30.84],
              ["70-74", 8.86, 10.76, 19.61, 8.7, 11.4, 20.1, 8.92, 11.71, 20.63, 9.13, 12.05, 21.18, 9.34, 12.42, 21.76, 9.57, 12.81, 22.37, 9.8, 13.24, 23.04],
              ["75+", 8.68, 12.74, 21.42, 9.47, 14.14, 23.61, 9.75, 14.56, 24.31, 10.05, 15.01, 25.06, 10.36, 15.51, 25.87, 10.68, 16.06, 26.74, 11.03, 16.61, 27.64],
              ["Total", 391.68, 410.09, 801.78, 394.96, 413.98, 808.94, 398.81, 417.2, 816.01, 402.63, 420.45, 823.08, 406.43, 423.69, 830.12, 410.17, 426.94, 837.1, 413.86, 430.16, 844.02]
            ],
            "decimals": 2,
            "note": "2020: hasil Sensus Penduduk 2020 (September). 2021 dst: proyeksi penduduk hasil SP2020 (pertengahan tahun/Juni)."
          }
        },
        {
          "id": "ch-01-007",
          "sort": false,
          "group": "Tabel 1.1 · Penduduk menurut kelompok umur & jenis kelamin, 2020–2026",
          "title": "Total per kelompok umur 2026 (L + P)",
          "unit": "ribu jiwa",
          "decimals": 2,
          "kind": "hbar",
          "span": 2,
          "height": 360,
          "labels": ["75+", "70-74", "65-69", "60-64", "55-59", "50-54", "45-49", "40-44", "35-39", "30-34", "25-29", "20-24", "15-19", "10-14", "5-9", "0-4"],
          "datasets": [
            {
              "label": "Total",
              "data": [27.64, 23.04, 30.84, 37.56, 45.55, 52.19, 54.26, 54.75, 58.28, 66.92, 70.61, 72.08, 66.39, 57.87, 59.4, 66.65],
              "tone": "ink"
            }
          ],
          "table": {
            "title": "Tabel 1.1 Jumlah Penduduk Kabupaten Bone Menurut Kelompok Umur dan Jenis Kelamin (ribu jiwa), 2020–2026",
            "headers": ["Kelompok Umur", "2020 Laki-laki", "2020 Perempuan", "2020 Total", "2021 Laki-laki", "2021 Perempuan", "2021 Total", "2022 Laki-laki", "2022 Perempuan", "2022 Total", "2023 Laki-laki", "2023 Perempuan", "2023 Total", "2024 Laki-laki", "2024 Perempuan", "2024 Total", "2025 Laki-laki", "2025 Perempuan", "2025 Total", "2026 Laki-laki", "2026 Perempuan", "2026 Total"],
            "rows": [
              ["0-4", 29.24, 28.48, 57.72, 30.21, 29.28, 59.5, 31.21, 30.15, 61.35, 32.15, 30.98, 63.13, 33.04, 31.77, 64.81, 33.93, 32.51, 66.44, 34.03, 32.62, 66.65],
              ["5-9", 29.75, 29.03, 58.78, 29.07, 28.5, 57.58, 28.75, 28.22, 56.97, 28.7, 28.14, 56.84, 28.86, 28.23, 57.09, 29.09, 28.44, 57.53, 30.1, 29.29, 59.4],
              ["10-14", 35.24, 33.23, 68.47, 34.16, 32.35, 66.51, 33.01, 31.48, 64.48, 31.81, 30.61, 62.42, 30.71, 29.82, 60.53, 29.8, 29.17, 58.97, 29.18, 28.7, 57.87],
              ["15-19", 37.73, 35.94, 73.67, 37.48, 35.6, 73.08, 37.14, 35.16, 72.29, 36.63, 34.57, 71.2, 35.95, 33.88, 69.82, 35.1, 33.12, 68.22, 34.09, 32.3, 66.39],
              ["20-24", 35.91, 34.63, 70.54, 36.26, 34.81, 71.07, 36.66, 35.08, 71.73, 37, 35.29, 72.3, 37.2, 35.39, 72.6, 37.21, 35.31, 72.52, 37.04, 35.04, 72.08],
              ["25-29", 33.04, 32.5, 65.54, 33.81, 32.97, 66.78, 34.45, 33.38, 67.83, 34.95, 33.69, 68.64, 35.38, 33.95, 69.33, 35.78, 34.18, 69.96, 36.19, 34.42, 70.61],
              ["30-34", 28.21, 29.31, 57.53, 28.94, 29.74, 58.68, 29.94, 30.36, 60.3, 31.06, 31.07, 62.12, 32.17, 31.77, 63.93, 33.17, 32.41, 65.57, 33.99, 32.93, 66.92],
              ["35-39", 26.9, 28.58, 55.49, 26.88, 28.49, 55.37, 26.95, 28.48, 55.43, 27.11, 28.55, 55.66, 27.43, 28.73, 56.16, 27.97, 29.06, 57.02, 28.75, 29.54, 58.28],
              ["40-44", 26.48, 28.57, 55.05, 26.49, 28.48, 54.96, 26.52, 28.4, 54.92, 26.54, 28.31, 54.85, 26.56, 28.22, 54.79, 26.59, 28.17, 54.75, 26.62, 28.13, 54.75],
              ["45-49", 25.33, 27.38, 52.72, 25.62, 27.64, 53.26, 25.85, 27.86, 53.71, 26, 27.99, 53.99, 26.09, 28.06, 54.15, 26.17, 28.07, 54.24, 26.22, 28.04, 54.26],
              ["50-54", 21.82, 24.32, 46.14, 22.44, 24.83, 47.26, 23.09, 25.39, 48.49, 23.71, 25.94, 49.66, 24.25, 26.43, 50.69, 24.7, 26.84, 51.54, 25.03, 27.15, 52.19],
              ["55-59", 17.83, 21.26, 39.1, 18.3, 21.64, 39.93, 18.87, 22.08, 40.95, 19.49, 22.55, 42.04, 20.13, 23.06, 43.19, 20.78, 23.59, 44.36, 21.41, 24.14, 45.55],
              ["60-64", 14.96, 18.5, 33.46, 15.22, 18.83, 34.05, 15.48, 19.17, 34.65, 15.75, 19.5, 35.24, 16.06, 19.85, 35.9, 16.45, 20.22, 36.67, 16.92, 20.64, 37.56],
              ["65-69", 11.68, 14.86, 26.54, 11.92, 15.29, 27.21, 12.24, 15.74, 27.98, 12.58, 16.18, 28.76, 12.9, 16.6, 29.5, 13.2, 17, 30.2, 13.47, 17.37, 30.84],
              ["70-74", 8.86, 10.76, 19.61, 8.7, 11.4, 20.1, 8.92, 11.71, 20.63, 9.13, 12.05, 21.18, 9.34, 12.42, 21.76, 9.57, 12.81, 22.37, 9.8, 13.24, 23.04],
              ["75+", 8.68, 12.74, 21.42, 9.47, 14.14, 23.61, 9.75, 14.56, 24.31, 10.05, 15.01, 25.06, 10.36, 15.51, 25.87, 10.68, 16.06, 26.74, 11.03, 16.61, 27.64],
              ["Total", 391.68, 410.09, 801.78, 394.96, 413.98, 808.94, 398.81, 417.2, 816.01, 402.63, 420.45, 823.08, 406.43, 423.69, 830.12, 410.17, 426.94, 837.1, 413.86, 430.16, 844.02]
            ],
            "decimals": 2,
            "note": "2020: hasil Sensus Penduduk 2020 (September). 2021 dst: proyeksi penduduk hasil SP2020 (pertengahan tahun/Juni)."
          }
        },
        {
          "id": "ch-01-008",
          "group": "Tabel 1.1 · Penduduk menurut kelompok umur & jenis kelamin, 2020–2026",
          "title": "Penduduk menurut jenis kelamin",
          "unit": "ribu jiwa",
          "decimals": 2,
          "labelDecimals": 1,
          "kind": "bar",
          "stacked": true,
          "span": 2,
          "valueLabels": "total",
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025", "2026"],
          "totals": [801.78, 808.94, 816.01, 823.08, 830.12, 837.1, 844.02],
          "datasets": [
            {
              "label": "Laki-laki",
              "tone": "a",
              "data": [391.68, 394.96, 398.81, 402.63, 406.43, 410.17, 413.86]
            },
            {
              "label": "Perempuan",
              "tone": "a2",
              "data": [410.09, 413.98, 417.2, 420.45, 423.69, 426.94, 430.16]
            }
          ],
          "table": {
            "title": "Tabel 1.1 Jumlah Penduduk Kabupaten Bone Menurut Kelompok Umur dan Jenis Kelamin (ribu jiwa), 2020–2026",
            "headers": ["Kelompok Umur", "2020 Laki-laki", "2020 Perempuan", "2020 Total", "2021 Laki-laki", "2021 Perempuan", "2021 Total", "2022 Laki-laki", "2022 Perempuan", "2022 Total", "2023 Laki-laki", "2023 Perempuan", "2023 Total", "2024 Laki-laki", "2024 Perempuan", "2024 Total", "2025 Laki-laki", "2025 Perempuan", "2025 Total", "2026 Laki-laki", "2026 Perempuan", "2026 Total"],
            "rows": [
              ["0-4", 29.24, 28.48, 57.72, 30.21, 29.28, 59.5, 31.21, 30.15, 61.35, 32.15, 30.98, 63.13, 33.04, 31.77, 64.81, 33.93, 32.51, 66.44, 34.03, 32.62, 66.65],
              ["5-9", 29.75, 29.03, 58.78, 29.07, 28.5, 57.58, 28.75, 28.22, 56.97, 28.7, 28.14, 56.84, 28.86, 28.23, 57.09, 29.09, 28.44, 57.53, 30.1, 29.29, 59.4],
              ["10-14", 35.24, 33.23, 68.47, 34.16, 32.35, 66.51, 33.01, 31.48, 64.48, 31.81, 30.61, 62.42, 30.71, 29.82, 60.53, 29.8, 29.17, 58.97, 29.18, 28.7, 57.87],
              ["15-19", 37.73, 35.94, 73.67, 37.48, 35.6, 73.08, 37.14, 35.16, 72.29, 36.63, 34.57, 71.2, 35.95, 33.88, 69.82, 35.1, 33.12, 68.22, 34.09, 32.3, 66.39],
              ["20-24", 35.91, 34.63, 70.54, 36.26, 34.81, 71.07, 36.66, 35.08, 71.73, 37, 35.29, 72.3, 37.2, 35.39, 72.6, 37.21, 35.31, 72.52, 37.04, 35.04, 72.08],
              ["25-29", 33.04, 32.5, 65.54, 33.81, 32.97, 66.78, 34.45, 33.38, 67.83, 34.95, 33.69, 68.64, 35.38, 33.95, 69.33, 35.78, 34.18, 69.96, 36.19, 34.42, 70.61],
              ["30-34", 28.21, 29.31, 57.53, 28.94, 29.74, 58.68, 29.94, 30.36, 60.3, 31.06, 31.07, 62.12, 32.17, 31.77, 63.93, 33.17, 32.41, 65.57, 33.99, 32.93, 66.92],
              ["35-39", 26.9, 28.58, 55.49, 26.88, 28.49, 55.37, 26.95, 28.48, 55.43, 27.11, 28.55, 55.66, 27.43, 28.73, 56.16, 27.97, 29.06, 57.02, 28.75, 29.54, 58.28],
              ["40-44", 26.48, 28.57, 55.05, 26.49, 28.48, 54.96, 26.52, 28.4, 54.92, 26.54, 28.31, 54.85, 26.56, 28.22, 54.79, 26.59, 28.17, 54.75, 26.62, 28.13, 54.75],
              ["45-49", 25.33, 27.38, 52.72, 25.62, 27.64, 53.26, 25.85, 27.86, 53.71, 26, 27.99, 53.99, 26.09, 28.06, 54.15, 26.17, 28.07, 54.24, 26.22, 28.04, 54.26],
              ["50-54", 21.82, 24.32, 46.14, 22.44, 24.83, 47.26, 23.09, 25.39, 48.49, 23.71, 25.94, 49.66, 24.25, 26.43, 50.69, 24.7, 26.84, 51.54, 25.03, 27.15, 52.19],
              ["55-59", 17.83, 21.26, 39.1, 18.3, 21.64, 39.93, 18.87, 22.08, 40.95, 19.49, 22.55, 42.04, 20.13, 23.06, 43.19, 20.78, 23.59, 44.36, 21.41, 24.14, 45.55],
              ["60-64", 14.96, 18.5, 33.46, 15.22, 18.83, 34.05, 15.48, 19.17, 34.65, 15.75, 19.5, 35.24, 16.06, 19.85, 35.9, 16.45, 20.22, 36.67, 16.92, 20.64, 37.56],
              ["65-69", 11.68, 14.86, 26.54, 11.92, 15.29, 27.21, 12.24, 15.74, 27.98, 12.58, 16.18, 28.76, 12.9, 16.6, 29.5, 13.2, 17, 30.2, 13.47, 17.37, 30.84],
              ["70-74", 8.86, 10.76, 19.61, 8.7, 11.4, 20.1, 8.92, 11.71, 20.63, 9.13, 12.05, 21.18, 9.34, 12.42, 21.76, 9.57, 12.81, 22.37, 9.8, 13.24, 23.04],
              ["75+", 8.68, 12.74, 21.42, 9.47, 14.14, 23.61, 9.75, 14.56, 24.31, 10.05, 15.01, 25.06, 10.36, 15.51, 25.87, 10.68, 16.06, 26.74, 11.03, 16.61, 27.64],
              ["Total", 391.68, 410.09, 801.78, 394.96, 413.98, 808.94, 398.81, 417.2, 816.01, 402.63, 420.45, 823.08, 406.43, 423.69, 830.12, 410.17, 426.94, 837.1, 413.86, 430.16, 844.02]
            ],
            "decimals": 2,
            "note": "2020: hasil Sensus Penduduk 2020 (September). 2021 dst: proyeksi penduduk hasil SP2020 (pertengahan tahun/Juni)."
          }
        },
        {
          "id": "ch-01-009",
          "group": "Tabel 1.1 · Penduduk menurut kelompok umur & jenis kelamin, 2020–2026",
          "title": "Kelompok umur besar (0–14, 15–64, 65+)",
          "unit": "ribu jiwa",
          "decimals": 2,
          "labelDecimals": 1,
          "kind": "bar",
          "stacked": true,
          "span": 2,
          "valueLabels": "total",
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025", "2026"],
          "totals": [801.78, 808.94, 816.01, 823.08, 830.12, 837.1, 844.02],
          "datasets": [
            {
              "label": "0–14",
              "tone": "a3",
              "data": [184.97, 183.59, 182.8, 182.39, 182.43, 182.94, 183.92]
            },
            {
              "label": "15–64",
              "tone": "a",
              "data": [549.24, 554.44, 560.3, 565.7, 570.56, 574.85, 578.59]
            },
            {
              "label": "65+",
              "tone": "ink",
              "data": [67.57, 70.92, 72.92, 75, 77.13, 79.31, 81.52]
            }
          ],
          "note": "Dijumlahkan dari Tabel 1.1; selisih 0,01–0,02 terhadap total karena pembulatan.",
          "table": {
            "title": "Tabel 1.1 Jumlah Penduduk Kabupaten Bone Menurut Kelompok Umur dan Jenis Kelamin (ribu jiwa), 2020–2026",
            "headers": ["Kelompok Umur", "2020 Laki-laki", "2020 Perempuan", "2020 Total", "2021 Laki-laki", "2021 Perempuan", "2021 Total", "2022 Laki-laki", "2022 Perempuan", "2022 Total", "2023 Laki-laki", "2023 Perempuan", "2023 Total", "2024 Laki-laki", "2024 Perempuan", "2024 Total", "2025 Laki-laki", "2025 Perempuan", "2025 Total", "2026 Laki-laki", "2026 Perempuan", "2026 Total"],
            "rows": [
              ["0-4", 29.24, 28.48, 57.72, 30.21, 29.28, 59.5, 31.21, 30.15, 61.35, 32.15, 30.98, 63.13, 33.04, 31.77, 64.81, 33.93, 32.51, 66.44, 34.03, 32.62, 66.65],
              ["5-9", 29.75, 29.03, 58.78, 29.07, 28.5, 57.58, 28.75, 28.22, 56.97, 28.7, 28.14, 56.84, 28.86, 28.23, 57.09, 29.09, 28.44, 57.53, 30.1, 29.29, 59.4],
              ["10-14", 35.24, 33.23, 68.47, 34.16, 32.35, 66.51, 33.01, 31.48, 64.48, 31.81, 30.61, 62.42, 30.71, 29.82, 60.53, 29.8, 29.17, 58.97, 29.18, 28.7, 57.87],
              ["15-19", 37.73, 35.94, 73.67, 37.48, 35.6, 73.08, 37.14, 35.16, 72.29, 36.63, 34.57, 71.2, 35.95, 33.88, 69.82, 35.1, 33.12, 68.22, 34.09, 32.3, 66.39],
              ["20-24", 35.91, 34.63, 70.54, 36.26, 34.81, 71.07, 36.66, 35.08, 71.73, 37, 35.29, 72.3, 37.2, 35.39, 72.6, 37.21, 35.31, 72.52, 37.04, 35.04, 72.08],
              ["25-29", 33.04, 32.5, 65.54, 33.81, 32.97, 66.78, 34.45, 33.38, 67.83, 34.95, 33.69, 68.64, 35.38, 33.95, 69.33, 35.78, 34.18, 69.96, 36.19, 34.42, 70.61],
              ["30-34", 28.21, 29.31, 57.53, 28.94, 29.74, 58.68, 29.94, 30.36, 60.3, 31.06, 31.07, 62.12, 32.17, 31.77, 63.93, 33.17, 32.41, 65.57, 33.99, 32.93, 66.92],
              ["35-39", 26.9, 28.58, 55.49, 26.88, 28.49, 55.37, 26.95, 28.48, 55.43, 27.11, 28.55, 55.66, 27.43, 28.73, 56.16, 27.97, 29.06, 57.02, 28.75, 29.54, 58.28],
              ["40-44", 26.48, 28.57, 55.05, 26.49, 28.48, 54.96, 26.52, 28.4, 54.92, 26.54, 28.31, 54.85, 26.56, 28.22, 54.79, 26.59, 28.17, 54.75, 26.62, 28.13, 54.75],
              ["45-49", 25.33, 27.38, 52.72, 25.62, 27.64, 53.26, 25.85, 27.86, 53.71, 26, 27.99, 53.99, 26.09, 28.06, 54.15, 26.17, 28.07, 54.24, 26.22, 28.04, 54.26],
              ["50-54", 21.82, 24.32, 46.14, 22.44, 24.83, 47.26, 23.09, 25.39, 48.49, 23.71, 25.94, 49.66, 24.25, 26.43, 50.69, 24.7, 26.84, 51.54, 25.03, 27.15, 52.19],
              ["55-59", 17.83, 21.26, 39.1, 18.3, 21.64, 39.93, 18.87, 22.08, 40.95, 19.49, 22.55, 42.04, 20.13, 23.06, 43.19, 20.78, 23.59, 44.36, 21.41, 24.14, 45.55],
              ["60-64", 14.96, 18.5, 33.46, 15.22, 18.83, 34.05, 15.48, 19.17, 34.65, 15.75, 19.5, 35.24, 16.06, 19.85, 35.9, 16.45, 20.22, 36.67, 16.92, 20.64, 37.56],
              ["65-69", 11.68, 14.86, 26.54, 11.92, 15.29, 27.21, 12.24, 15.74, 27.98, 12.58, 16.18, 28.76, 12.9, 16.6, 29.5, 13.2, 17, 30.2, 13.47, 17.37, 30.84],
              ["70-74", 8.86, 10.76, 19.61, 8.7, 11.4, 20.1, 8.92, 11.71, 20.63, 9.13, 12.05, 21.18, 9.34, 12.42, 21.76, 9.57, 12.81, 22.37, 9.8, 13.24, 23.04],
              ["75+", 8.68, 12.74, 21.42, 9.47, 14.14, 23.61, 9.75, 14.56, 24.31, 10.05, 15.01, 25.06, 10.36, 15.51, 25.87, 10.68, 16.06, 26.74, 11.03, 16.61, 27.64],
              ["Total", 391.68, 410.09, 801.78, 394.96, 413.98, 808.94, 398.81, 417.2, 816.01, 402.63, 420.45, 823.08, 406.43, 423.69, 830.12, 410.17, 426.94, 837.1, 413.86, 430.16, 844.02]
            ],
            "decimals": 2,
            "note": "2020: hasil Sensus Penduduk 2020 (September). 2021 dst: proyeksi penduduk hasil SP2020 (pertengahan tahun/Juni)."
          }
        }
      ],
      "templatePenjelasan": "Berdasarkan Proyeksi Penduduk hasil Sensus Penduduk 2020 (SP2020), jumlah penduduk Kabupaten Bone tahun 2026 adalah 844,02 ribu jiwa (sebagai pembanding, hasil pencacahan aktual SP2020 kondisi September 2020 sebesar 801,78 ribu jiwa). Sebagai catatan teknis: data 2021 ke atas merupakan angka proyeksi pertengahan tahun (Juni) dari Publikasi Proyeksi Penduduk Kabupaten/Kota Provinsi Sulawesi Selatan 2020–2035 Hasil SP2020. Untuk penghitungan kepadatan penduduk, referensi luas wilayah Kabupaten Bone mengalami pemutakhiran yaitu 4.559 km² (2021 ke bawah), 4.571,03 km² (2022), dan 4.567,36 km² (2023 ke atas)."
    },
    {
      "id": "makro-02",
      "nomor": "02",
      "judul": "Kemiskinan & Ketimpangan",
      "color": "#EA580C",
      "icon": "shield",
      "statusBadges": [
        {
          "label": "Rilis Tahunan (Susenas Maret)",
          "tone": "blue"
        }
      ],
      "kpiUtama": {
        "label": "Penduduk Miskin (2026)",
        "nilai": "8,99%",
        "pembanding": "10,68% (2020)"
      },
      "periodeRilis": "Tahunan (Kabupaten, mengacu kondisi Susenas Maret)",
      "sumberSurvei": ["Survei Sosial Ekonomi Nasional (Susenas) — Badan Pusat Statistik.", "Publikasi Kabupaten Bone Dalam Angka 2026."],
      "indikator": ["Garis Kemiskinan (Rp/kapita/bulan).", "Jumlah dan persentase penduduk miskin (P0).", "Indeks Kedalaman Kemiskinan (P1).", "Indeks Keparahan Kemiskinan (P2).", "Gini Ratio (ketimpangan pengeluaran)."],
      "catatanUmum": ["**Susenas** merupakan survei rutin BPS yang mengumpulkan data pengeluaran/konsumsi rumah tangga.", "Untuk data tingkat kabupaten, angka kemiskinan dirilis **setahun sekali** (mengacu pada kondisi **Susenas Maret**)."],
      "infoGrafik": [
        {
          "grup": "Tabel 2.1 · Garis kemiskinan, jumlah & persentase penduduk miskin",
          "tabel": ["Tabel 2.1 — Garis Kemiskinan, Jumlah dan Persentase Penduduk Miskin Kabupaten Bone, 2020–2025 (grafik mencakup 2020–2026; 2026: GK Rp514.449, jumlah 68,75 ribu jiwa, persentase 8,99%)."],
          "catatan": []
        },
        {
          "grup": "Tabel 2.2 & Gambar 2.1 · Kedalaman, keparahan & Gini Ratio",
          "tabel": ["Tabel 2.2 — Indeks Kedalaman Kemiskinan dan Indeks Keparahan Kemiskinan Kabupaten Bone, 2020–2025.", "Gambar 2.1 — Gini Ratio Kabupaten Bone, 2020–2025 (grafik mencakup 2020–2026; 2026: 0,367)."],
          "catatan": ["Gunakan notasi resmi indikator kemiskinan: **P0** (persentase penduduk miskin), **P1** (Indeks Kedalaman Kemiskinan), dan **P2** (Indeks Keparahan Kemiskinan)."]
        }
      ],
      "charts": [
        {
          "id": "ch-02-001",
          "better": "down",
          "group": "Tabel 2.1 · Garis kemiskinan, jumlah & persentase penduduk miskin",
          "title": "Persentase penduduk miskin (P0)",
          "unit": "%",
          "decimals": 2,
          "kind": "line",
          "span": 2,
          "spark": true,
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025", "2026"],
          "datasets": [
            {
              "label": "P0",
              "data": [10.68, 10.52, 10.58, 10.53, 9.58, 9.13, 8.99],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-02-002",
          "better": "down",
          "group": "Tabel 2.1 · Garis kemiskinan, jumlah & persentase penduduk miskin",
          "title": "Jumlah penduduk miskin",
          "unit": "ribu jiwa",
          "decimals": 2,
          "kind": "bar",
          "span": 1,
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025", "2026"],
          "datasets": [
            {
              "label": "Penduduk miskin",
              "data": [81.33, 79.64, 80.34, 80.12, 73.03, 69.73, 68.75],
              "tone": "a2"
            }
          ]
        },
        {
          "id": "ch-02-003",
          "group": "Tabel 2.1 · Garis kemiskinan, jumlah & persentase penduduk miskin",
          "title": "Garis kemiskinan",
          "unit": "Rp/kapita/bulan",
          "decimals": 0,
          "kind": "bar",
          "span": 1,
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025", "2026"],
          "datasets": [
            {
              "label": "Garis kemiskinan",
              "data": [345009, 360177, 380513, 408244, 423727, 452560, 514449],
              "tone": "ink"
            }
          ]
        },
        {
          "id": "ch-02-004",
          "better": "down",
          "group": "Tabel 2.2 & Gambar 2.1 · Kedalaman, keparahan & Gini Ratio",
          "title": "Indeks kedalaman kemiskinan (P1)",
          "decimals": 2,
          "kind": "line",
          "span": 1,
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025", "2026"],
          "datasets": [
            {
              "label": "P1",
              "data": [1.59, 1.67, 1.35, 1.23, 1.14, 1.08, 1.31],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-02-005",
          "better": "down",
          "group": "Tabel 2.2 & Gambar 2.1 · Kedalaman, keparahan & Gini Ratio",
          "title": "Indeks keparahan kemiskinan (P2)",
          "decimals": 2,
          "kind": "line",
          "span": 1,
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025", "2026"],
          "datasets": [
            {
              "label": "P2",
              "data": [0.36, 0.42, 0.26, 0.26, 0.19, 0.21, 0.31],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-02-006",
          "better": "down",
          "group": "Tabel 2.2 & Gambar 2.1 · Kedalaman, keparahan & Gini Ratio",
          "title": "Gini Ratio",
          "decimals": 3,
          "kind": "line",
          "span": 2,
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025", "2026"],
          "datasets": [
            {
              "label": "Gini Ratio",
              "data": [0.404, 0.383, 0.376, 0.389, 0.386, 0.385, 0.367],
              "tone": "ink"
            }
          ]
        }
      ],
      "templatePenjelasan": "Berdasarkan Survei Sosial Ekonomi Nasional (Susenas) BPS, persentase penduduk miskin (P0) Kabupaten Bone tahun 2026 sebesar 8,99% atau 68,75 ribu jiwa dengan Garis Kemiskinan Rp514.449/kapita/bulan (menurun dibandingkan tahun 2020 sebesar 10,68% atau 81,33 ribu jiwa), sedangkan Gini Ratio 2026 sebesar 0,367. Data kemiskinan dan ketimpangan dikumpulkan melalui Susenas yang mencatat pengeluaran/konsumsi rumah tangga, dan untuk tingkat kabupaten dirilis setahun sekali mengacu pada kondisi Susenas Maret."
    },
    {
      "id": "makro-03",
      "nomor": "03",
      "judul": "Ketenagakerjaan",
      "color": "#0D9488",
      "icon": "briefcase",
      "statusBadges": [
        {
          "label": "Sakernas Agustus 2026",
          "tone": "green"
        }
      ],
      "kpiUtama": {
        "label": "Tingkat Pengangguran Terbuka / TPT (2026)",
        "nilai": "2,40%",
        "pembanding": "3,20% (2020)"
      },
      "periodeRilis": "Tahunan (Kabupaten)",
      "sumberSurvei": ["Survei Angkatan Kerja Nasional (Sakernas) — Badan Pusat Statistik.", "Publikasi Statistik Ketenagakerjaan Kabupaten Bone."],
      "indikator": ["Penduduk usia kerja (15 tahun ke atas) menurut jenis kegiatan selama seminggu yang lalu (angkatan kerja / bukan angkatan kerja) dan jenis kelamin.", "Jumlah penduduk bekerja dan pengangguran.", "Tingkat Pengangguran Terbuka (TPT) dan Tingkat Partisipasi Angkatan Kerja (TPAK).", "Profil penduduk bekerja menurut pendidikan tertinggi yang ditamatkan, lapangan pekerjaan utama, dan status pekerjaan utama."],
      "catatanUmum": ["**Sakernas** menjadi rujukan tunggal BPS untuk statistik ketenagakerjaan."],
      "infoGrafik": [
        {
          "grup": "Tabel 3.2 · TPT & TPAK menurut jenis kelamin",
          "tabel": ["Tabel 3.2 — Tingkat Pengangguran Terbuka (TPT) dan Tingkat Partisipasi Angkatan Kerja (TPAK) Kabupaten Bone Menurut Jenis Kelamin, 2020–2024 (grafik mencakup 2020–2026; 2026 hanya total)."],
          "catatan": ["Angka 2026 bersumber dari BRS Keadaan Ketenagakerjaan Kabupaten Bone Agustus 2026: TPT total **2,40%** (laki-laki **2,16%**, perempuan **2,80%**) dan TPAK total **64,76%** (laki-laki **83,16%**, perempuan **47,38%**)."]
        },
        {
          "grup": "Tabel 3.1 · Penduduk 15+ menurut kegiatan seminggu lalu (L + P)",
          "tabel": ["Tabel 3.1 — Jumlah Penduduk Berumur 15 Tahun Keatas Menurut Jenis Kegiatan Selama Seminggu yang Lalu dan Jenis Kelamin di Kabupaten Bone, 2020–2024."],
          "catatan": []
        },
        {
          "grup": "Tabel 3.3 · Penduduk bekerja menurut pendidikan tertinggi",
          "tabel": ["Tabel 3.3 — Jumlah Penduduk Berumur 15 Tahun Keatas yang Bekerja Menurut Pendidikan Tertinggi yang Ditamatkan dan Jenis Kelamin di Kabupaten Bone, 2020–2025."],
          "catatan": []
        },
        {
          "grup": "Tabel 3.4 · Penduduk bekerja menurut lapangan pekerjaan utama",
          "tabel": ["Tabel 3.4 — Jumlah Penduduk Berumur 15 Tahun Keatas yang Bekerja Menurut Lapangan Pekerjaan Utama dan Jenis Kelamin di Kabupaten Bone, 2020–2024."],
          "catatan": []
        },
        {
          "grup": "Tabel 3.5 · Penduduk bekerja menurut status pekerjaan utama",
          "tabel": ["Tabel 3.5 — Jumlah Penduduk Berumur 15 Tahun Keatas yang Bekerja Menurut Status Pekerjaan Utama dan Jenis Kelamin di Kabupaten Bone, 2020–2024."],
          "catatan": []
        }
      ],
      "charts": [
        {
          "id": "ch-03-001",
          "better": "down",
          "group": "Tabel 3.2 · TPT & TPAK menurut jenis kelamin",
          "title": "Tingkat pengangguran terbuka (TPT)",
          "unit": "%",
          "decimals": 2,
          "kind": "line",
          "span": 2,
          "spark": true,
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025", "2026"],
          "datasets": [
            {
              "label": "Laki-laki",
              "data": [3.37, 3.46, 2.22, 2.27, 1.66, 3.4, 2.16],
              "tone": "a"
            },
            {
              "label": "Perempuan",
              "data": [2.98, 5.21, 2.34, 3.94, 3.3, 1.68, 2.8],
              "tone": "a2"
            },
            {
              "label": "Total",
              "data": [3.2, 4.15, 2.27, 2.88, 2.28, 2.75, 2.4],
              "tone": "ink"
            }
          ]
        },
        {
          "id": "ch-03-002",
          "better": "up",
          "group": "Tabel 3.2 · TPT & TPAK menurut jenis kelamin",
          "title": "Tingkat partisipasi angkatan kerja (TPAK)",
          "unit": "%",
          "decimals": 2,
          "kind": "line",
          "span": 2,
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025", "2026"],
          "datasets": [
            {
              "label": "Laki-laki",
              "data": [71.85, 84.84, 84.21, 82.22, 82.44, 83, 83.16],
              "tone": "a"
            },
            {
              "label": "Perempuan",
              "data": [50.64, 48.78, 52.72, 44.38, 47.12, 46.99, 47.38],
              "tone": "a2"
            },
            {
              "label": "Total",
              "data": [60.57, 65.67, 67.48, 62.69, 64.23, 64.46, 64.76],
              "tone": "ink"
            }
          ]
        },
        {
          "id": "ch-03-003",
          "group": "Tabel 3.1 · Penduduk 15+ menurut kegiatan seminggu lalu (L + P)",
          "title": "Angkatan kerja",
          "unit": "orang",
          "decimals": 0,
          "kind": "bar",
          "stacked": true,
          "span": 1,
          "valueLabels": "total",
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025"],
          "datasets": [
            {
              "label": "Laki-laki",
              "data": [195523, 232360, 232146, 255422, 259261, 263940],
              "tone": "a"
            },
            {
              "label": "Perempuan",
              "data": [156483, 151602, 164749, 147059, 157628, 158594],
              "tone": "a2"
            }
          ]
        },
        {
          "id": "ch-03-004",
          "better": "up",
          "group": "Tabel 3.1 · Penduduk 15+ menurut kegiatan seminggu lalu (L + P)",
          "title": "Bekerja",
          "unit": "orang",
          "decimals": 0,
          "kind": "bar",
          "stacked": true,
          "span": 1,
          "valueLabels": "total",
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025"],
          "datasets": [
            {
              "label": "Laki-laki",
              "data": [188934, 224324, 226982, 249613, 254961, 254957],
              "tone": "a"
            },
            {
              "label": "Perempuan",
              "data": [151812, 143708, 160894, 141258, 152425, 155937],
              "tone": "a2"
            }
          ]
        },
        {
          "id": "ch-03-005",
          "better": "down",
          "group": "Tabel 3.1 · Penduduk 15+ menurut kegiatan seminggu lalu (L + P)",
          "title": "Pengangguran",
          "unit": "orang",
          "decimals": 0,
          "kind": "bar",
          "stacked": true,
          "span": 1,
          "valueLabels": "total",
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025"],
          "datasets": [
            {
              "label": "Laki-laki",
              "data": [6589, 8036, 5164, 5809, 4300, 8983],
              "tone": "a"
            },
            {
              "label": "Perempuan",
              "data": [4671, 7894, 3855, 5801, 5203, 2657],
              "tone": "a2"
            }
          ]
        },
        {
          "id": "ch-03-006",
          "group": "Tabel 3.1 · Penduduk 15+ menurut kegiatan seminggu lalu (L + P)",
          "title": "Penduduk 15 tahun ke atas",
          "unit": "orang",
          "decimals": 0,
          "kind": "bar",
          "stacked": true,
          "span": 1,
          "valueLabels": "total",
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025"],
          "datasets": [
            {
              "label": "Laki-laki",
              "data": [272111, 273879, 275663, 310665, 314500, 318018],
              "tone": "a"
            },
            {
              "label": "Perempuan",
              "data": [309039, 310784, 312507, 331348, 334535, 337489],
              "tone": "a2"
            }
          ]
        },
        {
          "id": "ch-03-007",
          "group": "Tabel 3.1 · Penduduk 15+ menurut kegiatan seminggu lalu (L + P)",
          "title": "Bukan angkatan kerja",
          "unit": "orang",
          "decimals": 0,
          "kind": "bar",
          "stacked": true,
          "span": 1,
          "valueLabels": "total",
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025"],
          "datasets": [
            {
              "label": "Laki-laki",
              "data": [76588, 41519, 43517, 55243, 55239, 54078],
              "tone": "a"
            },
            {
              "label": "Perempuan",
              "data": [152556, 159182, 147758, 184289, 176907, 178895],
              "tone": "a2"
            }
          ]
        },
        {
          "id": "ch-03-008",
          "group": "Tabel 3.1 · Penduduk 15+ menurut kegiatan seminggu lalu (L + P)",
          "title": "Sekolah",
          "unit": "orang",
          "decimals": 0,
          "kind": "bar",
          "stacked": true,
          "span": 1,
          "valueLabels": "total",
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025"],
          "datasets": [
            {
              "label": "Laki-laki",
              "data": [15459, 13208, 14994, 21643, 25376, 21456],
              "tone": "a"
            },
            {
              "label": "Perempuan",
              "data": [18963, 17586, 18969, 24558, 30892, 26126],
              "tone": "a2"
            }
          ]
        },
        {
          "id": "ch-03-009",
          "group": "Tabel 3.1 · Penduduk 15+ menurut kegiatan seminggu lalu (L + P)",
          "title": "Mengurus rumah tangga",
          "unit": "orang",
          "decimals": 0,
          "kind": "bar",
          "stacked": true,
          "span": 1,
          "valueLabels": "total",
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025"],
          "datasets": [
            {
              "label": "Laki-laki",
              "data": [48456, 10952, 10527, 14895, 7557, 7364],
              "tone": "a"
            },
            {
              "label": "Perempuan",
              "data": [122718, 127163, 117042, 142924, 132894, 139447],
              "tone": "a2"
            }
          ]
        },
        {
          "id": "ch-03-010",
          "group": "Tabel 3.1 · Penduduk 15+ menurut kegiatan seminggu lalu (L + P)",
          "title": "Lainnya",
          "unit": "orang",
          "decimals": 0,
          "kind": "bar",
          "stacked": true,
          "span": 1,
          "valueLabels": "total",
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025"],
          "datasets": [
            {
              "label": "Laki-laki",
              "data": [12673, 17359, 17996, 18705, 22306, 25258],
              "tone": "a"
            },
            {
              "label": "Perempuan",
              "data": [10875, 14433, 11747, 16807, 13121, 13322],
              "tone": "a2"
            }
          ]
        },
        {
          "id": "ch-03-011",
          "group": "Tabel 3.3 · Penduduk bekerja menurut pendidikan tertinggi",
          "title": "SD ke bawah",
          "unit": "orang",
          "decimals": 0,
          "kind": "bar",
          "stacked": true,
          "span": 1,
          "valueLabels": "total",
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025"],
          "datasets": [
            {
              "label": "Laki-laki",
              "data": [112005, 132757, 115738, 128445, 126032, 112201],
              "tone": "a"
            },
            {
              "label": "Perempuan",
              "data": [81907, 76205, 79559, 64301, 66548, 72361],
              "tone": "a2"
            }
          ]
        },
        {
          "id": "ch-03-012",
          "group": "Tabel 3.3 · Penduduk bekerja menurut pendidikan tertinggi",
          "title": "Tamat SMP",
          "unit": "orang",
          "decimals": 0,
          "kind": "bar",
          "stacked": true,
          "span": 1,
          "valueLabels": "total",
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025"],
          "datasets": [
            {
              "label": "Laki-laki",
              "data": [27323, 29831, 34426, 35915, 31311, 30280],
              "tone": "a"
            },
            {
              "label": "Perempuan",
              "data": [22815, 20891, 21835, 18673, 21064, 18469],
              "tone": "a2"
            }
          ]
        },
        {
          "id": "ch-03-013",
          "group": "Tabel 3.3 · Penduduk bekerja menurut pendidikan tertinggi",
          "title": "Tamat SMA",
          "unit": "orang",
          "decimals": 0,
          "kind": "bar",
          "stacked": true,
          "span": 1,
          "valueLabels": "total",
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025"],
          "datasets": [
            {
              "label": "Laki-laki",
              "data": [35319, 43139, 56911, 64515, 72834, 84554],
              "tone": "a"
            },
            {
              "label": "Perempuan",
              "data": [20323, 20507, 30595, 28246, 31697, 27704],
              "tone": "a2"
            }
          ]
        },
        {
          "id": "ch-03-014",
          "group": "Tabel 3.3 · Penduduk bekerja menurut pendidikan tertinggi",
          "title": "Tamat perguruan tinggi",
          "unit": "orang",
          "decimals": 0,
          "kind": "bar",
          "stacked": true,
          "span": 1,
          "valueLabels": "total",
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025"],
          "datasets": [
            {
              "label": "Laki-laki",
              "data": [14287, 18597, 19907, 20738, 24784, 27922],
              "tone": "a"
            },
            {
              "label": "Perempuan",
              "data": [26767, 26105, 28905, 30038, 33116, 37403],
              "tone": "a2"
            }
          ]
        },
        {
          "id": "ch-03-015",
          "group": "Tabel 3.4 · Penduduk bekerja menurut lapangan pekerjaan utama",
          "title": "Pertanian",
          "unit": "orang",
          "decimals": 0,
          "kind": "bar",
          "stacked": true,
          "span": 1,
          "valueLabels": "total",
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025"],
          "datasets": [
            {
              "label": "Laki-laki",
              "data": [129314, 147362, 144764, 150021, 150573, 133698],
              "tone": "a"
            },
            {
              "label": "Perempuan",
              "data": [64918, 60630, 73745, 54798, 58500, 57256],
              "tone": "a2"
            }
          ]
        },
        {
          "id": "ch-03-016",
          "group": "Tabel 3.4 · Penduduk bekerja menurut lapangan pekerjaan utama",
          "title": "Jasa",
          "unit": "orang",
          "decimals": 0,
          "kind": "bar",
          "stacked": true,
          "span": 1,
          "valueLabels": "total",
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025"],
          "datasets": [
            {
              "label": "Laki-laki",
              "data": [41236, 55470, 56156, 69284, 74939, 93898],
              "tone": "a"
            },
            {
              "label": "Perempuan",
              "data": [67021, 68839, 76150, 72725, 75664, 79727],
              "tone": "a2"
            }
          ]
        },
        {
          "id": "ch-03-017",
          "group": "Tabel 3.4 · Penduduk bekerja menurut lapangan pekerjaan utama",
          "title": "Manufaktur",
          "unit": "orang",
          "decimals": 0,
          "kind": "bar",
          "stacked": true,
          "span": 1,
          "valueLabels": "total",
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025"],
          "datasets": [
            {
              "label": "Laki-laki",
              "data": [18384, 21492, 26062, 30308, 29449, 27361],
              "tone": "a"
            },
            {
              "label": "Perempuan",
              "data": [19873, 14239, 10999, 13735, 18261, 18954],
              "tone": "a2"
            }
          ]
        },
        {
          "id": "ch-03-018",
          "group": "Tabel 3.4 · Penduduk bekerja menurut lapangan pekerjaan utama",
          "title": "Komposisi lapangan pekerjaan 2025",
          "unit": "orang",
          "decimals": 0,
          "kind": "hbar",
          "span": 1,
          "labels": ["Pertanian", "Jasa", "Manufaktur"],
          "datasets": [
            {
              "label": "Bekerja 2025",
              "data": [190954, 173625, 46315],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-03-019",
          "group": "Tabel 3.5 · Penduduk bekerja menurut status pekerjaan utama",
          "title": "Berusaha sendiri",
          "unit": "orang",
          "decimals": 0,
          "kind": "bar",
          "stacked": true,
          "span": 1,
          "valueLabels": "total",
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025"],
          "datasets": [
            {
              "label": "Laki-laki",
              "data": [43841, 48642, 49069, 69528, 79610, 66042],
              "tone": "a"
            },
            {
              "label": "Perempuan",
              "data": [29733, 33617, 26723, 27579, 37724, 30876],
              "tone": "a2"
            }
          ]
        },
        {
          "id": "ch-03-020",
          "group": "Tabel 3.5 · Penduduk bekerja menurut status pekerjaan utama",
          "title": "Dibantu buruh tidak tetap/tak dibayar",
          "unit": "orang",
          "decimals": 0,
          "kind": "bar",
          "stacked": true,
          "span": 1,
          "valueLabels": "total",
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025"],
          "datasets": [
            {
              "label": "Laki-laki",
              "data": [72003, 82401, 81517, 73434, 64012, 58780],
              "tone": "a"
            },
            {
              "label": "Perempuan",
              "data": [22339, 15899, 21234, 13257, 16469, 14690],
              "tone": "a2"
            }
          ]
        },
        {
          "id": "ch-03-021",
          "group": "Tabel 3.5 · Penduduk bekerja menurut status pekerjaan utama",
          "title": "Dibantu buruh tetap/dibayar",
          "unit": "orang",
          "decimals": 0,
          "kind": "bar",
          "stacked": true,
          "span": 1,
          "valueLabels": "total",
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025"],
          "datasets": [
            {
              "label": "Laki-laki",
              "data": [9649, 9688, 10789, 7046, 7700, 10490],
              "tone": "a"
            },
            {
              "label": "Perempuan",
              "data": [1278, 1685, 2448, 2123, 1387, 2034],
              "tone": "a2"
            }
          ]
        },
        {
          "id": "ch-03-022",
          "group": "Tabel 3.5 · Penduduk bekerja menurut status pekerjaan utama",
          "title": "Buruh/karyawan/pegawai",
          "unit": "orang",
          "decimals": 0,
          "kind": "bar",
          "stacked": true,
          "span": 1,
          "valueLabels": "total",
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025"],
          "datasets": [
            {
              "label": "Laki-laki",
              "data": [36454, 52244, 51863, 60329, 68948, 76555],
              "tone": "a"
            },
            {
              "label": "Perempuan",
              "data": [40309, 36574, 42872, 44455, 37732, 54612],
              "tone": "a2"
            }
          ]
        },
        {
          "id": "ch-03-023",
          "group": "Tabel 3.5 · Penduduk bekerja menurut status pekerjaan utama",
          "title": "Pekerja bebas",
          "unit": "orang",
          "decimals": 0,
          "kind": "bar",
          "stacked": true,
          "span": 1,
          "valueLabels": "total",
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025"],
          "datasets": [
            {
              "label": "Laki-laki",
              "data": [7839, 8467, 6060, 6916, 8592, 17982],
              "tone": "a"
            },
            {
              "label": "Perempuan",
              "data": [8740, 10924, 7899, 5493, 9733, 10131],
              "tone": "a2"
            }
          ]
        },
        {
          "id": "ch-03-024",
          "group": "Tabel 3.5 · Penduduk bekerja menurut status pekerjaan utama",
          "title": "Pekerja keluarga/tak dibayar",
          "unit": "orang",
          "decimals": 0,
          "kind": "bar",
          "stacked": true,
          "span": 1,
          "valueLabels": "total",
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025"],
          "datasets": [
            {
              "label": "Laki-laki",
              "data": [19148, 22882, 27684, 32360, 26099, 25108],
              "tone": "a"
            },
            {
              "label": "Perempuan",
              "data": [49413, 45009, 59718, 48351, 49380, 43594],
              "tone": "a2"
            }
          ]
        }
      ],
      "templatePenjelasan": "Berdasarkan Survei Angkatan Kerja Nasional (Sakernas) BPS, Tingkat Pengangguran Terbuka (TPT) Kabupaten Bone tahun 2026 adalah 2,40% (dibandingkan tahun 2020 sebesar 3,20%) dan TPAK 2026 sebesar 64,76%. Sakernas merupakan rujukan tunggal untuk indikator ketenagakerjaan. Menurut jenis kelamin, TPT laki-laki 2026 sebesar 2,16% dan perempuan 2,80%, sedangkan TPAK laki-laki 83,16% dan perempuan 47,38%."
    },
    {
      "id": "makro-04",
      "nomor": "04",
      "judul": "Pembangunan Manusia & Gender",
      "color": "#7C3AED",
      "icon": "award",
      "statusBadges": [
        {
          "label": "IPM 2026 Tersedia",
          "tone": "green"
        },
        {
          "label": "IDG 2025 Belum Rilis",
          "tone": "red"
        }
      ],
      "kpiUtama": {
        "label": "Indeks Pembangunan Manusia / IPM (2026)",
        "nilai": "72,60",
        "pembanding": "68,46 (2020)"
      },
      "periodeRilis": "Tahunan",
      "sumberSurvei": ["Kompilasi dari berbagai sensus, survei (terutama Susenas), dan sumber lain — Badan Pusat Statistik.", "Publikasi Kabupaten Bone Dalam Angka 2026, Publikasi Indeks Pembangunan Manusia Kabupaten Bone Tahun 2025, serta Indikator Makro Sosial Ekonomi Provinsi Sulawesi Selatan Triwulan 4 2024 & Triwulan 2 2025."],
      "indikator": ["Indeks Pembangunan Manusia (IPM).", "Komponen penyusun IPM: Umur Harapan Hidup (UHH), Harapan Lama Sekolah (HLS), Rata-rata Lama Sekolah (RLS), dan Pengeluaran per Kapita yang disesuaikan (PPP).", "Indeks Pembangunan Gender (IPG).", "Indeks Ketimpangan Gender (IKG).", "Indeks Pemberdayaan Gender (IDG)."],
      "komponenIpm": [
        {
          "kode": "UHH",
          "nama": "Umur Harapan Hidup",
          "nilai": "74,09",
          "satuan": "tahun",
          "pembanding": "72,39 (2020)",
          "delta": "+1,70 th",
          "sumber": "Sensus / Proyeksi",
          "color": "#7C3AED"
        },
        {
          "kode": "HLS",
          "nama": "Harapan Lama Sekolah",
          "nilai": "13,04",
          "satuan": "tahun",
          "pembanding": "12,88 (2020)",
          "delta": "+0,16 th",
          "sumber": "Susenas",
          "color": "#2563EB"
        },
        {
          "kode": "RLS",
          "nama": "Rata-rata Lama Sekolah",
          "nilai": "7,95",
          "satuan": "tahun",
          "pembanding": "7,15 (2020)",
          "delta": "+0,80 th",
          "sumber": "Susenas",
          "color": "#0D9488"
        },
        {
          "kode": "PPP",
          "nama": "Pengeluaran per Kapita",
          "nilai": "11.094",
          "satuan": "ribu Rp",
          "pembanding": "8.963 (2020)",
          "delta": "+2.131 rb",
          "sumber": "Susenas",
          "color": "#D97706"
        }
      ],
      "catatanUmum": ["Jika pengguna menanyakan sumber tunggal IPM, jelaskan bahwa IPM adalah **indeks komposit**: dimensi kesehatan (**UHH**) diturunkan dari data sensus/proyeksi kependudukan, sedangkan dimensi pendidikan (**HLS & RLS**) dan standar hidup layak (**PPP**) berasal dari **Susenas**."],
      "infoGrafik": [
        {
          "grup": "Gambar 4.1 · Indeks Pembangunan Manusia",
          "tabel": ["Gambar 4.1 — Indeks Pembangunan Manusia (IPM) Kabupaten Bone, 2020–2025 (grafik mencakup 2020–2026; 2026: 72,60)."],
          "catatan": []
        },
        {
          "grup": "Tabel 4.1 · Komponen penyusun IPM",
          "tabel": ["Tabel 4.1 — Komponen Penyusun IPM Kabupaten Bone, 2020–2025 (grafik mencakup 2020–2026)."],
          "catatan": []
        },
        {
          "grup": "Tabel 4.2 · IPG, IKG & IDG, 2020–2025",
          "tabel": ["Tabel 4.2 — Indeks Pembangunan Gender (IPG), Indeks Ketimpangan Gender (IKG), dan Indeks Pemberdayaan Gender (IDG) Kabupaten Bone, 2020–2025."],
          "catatan": ["Status data terbaru: **IDG 2025 tingkat kabupaten berstatus \"belum rilis\"**."]
        }
      ],
      "charts": [
        {
          "id": "ch-04-001",
          "better": "up",
          "group": "Gambar 4.1 · Indeks Pembangunan Manusia",
          "title": "IPM Kabupaten Bone",
          "decimals": 2,
          "kind": "line",
          "span": 2,
          "spark": true,
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025", "2026"],
          "datasets": [
            {
              "label": "IPM",
              "data": [68.46, 68.81, 69.43, 70.25, 70.81, 71.63, 72.6],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-04-002",
          "better": "up",
          "group": "Gambar 4.1 · Indeks Pembangunan Manusia",
          "title": "Pertumbuhan IPM",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "span": 2,
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025", "2026"],
          "datasets": [
            {
              "label": "Pertumbuhan IPM",
              "data": [null, 0.51, 0.9, 1.18, 0.8, 1.16, 1.35],
              "tone": "a2"
            }
          ]
        },
        {
          "id": "ch-04-003",
          "better": "up",
          "group": "Tabel 4.1 · Komponen penyusun IPM",
          "title": "Umur harapan hidup (UHH)",
          "unit": "tahun",
          "decimals": 2,
          "kind": "line",
          "span": 1,
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025", "2026"],
          "datasets": [
            {
              "label": "UHH",
              "data": [72.39, 72.54, 72.91, 73.2, 73.46, 73.84, 74.09],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-04-004",
          "better": "up",
          "group": "Tabel 4.1 · Komponen penyusun IPM",
          "title": "Harapan lama sekolah (HLS)",
          "unit": "tahun",
          "decimals": 2,
          "kind": "line",
          "span": 1,
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025", "2026"],
          "datasets": [
            {
              "label": "HLS",
              "data": [12.88, 12.98, 12.99, 13, 13.02, 13.03, 13.04],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-04-005",
          "better": "up",
          "group": "Tabel 4.1 · Komponen penyusun IPM",
          "title": "Rata-rata lama sekolah (RLS)",
          "unit": "tahun",
          "decimals": 2,
          "kind": "line",
          "span": 1,
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025", "2026"],
          "datasets": [
            {
              "label": "RLS",
              "data": [7.15, 7.23, 7.36, 7.54, 7.55, 7.7, 7.95],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-04-006",
          "better": "up",
          "group": "Tabel 4.1 · Komponen penyusun IPM",
          "title": "Pengeluaran per kapita (PPP)",
          "unit": "ribu Rp",
          "decimals": 0,
          "kind": "line",
          "span": 1,
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025", "2026"],
          "datasets": [
            {
              "label": "PPP",
              "data": [8963, 9030, 9277, 9682, 10084, 10538, 11094],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-04-007",
          "better": "up",
          "group": "Tabel 4.2 · IPG, IKG & IDG, 2020–2025",
          "title": "Indeks Pembangunan Gender (IPG)",
          "decimals": 2,
          "kind": "line",
          "span": 1,
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025"],
          "datasets": [
            {
              "label": "IPG",
              "data": [93, 92.8, 93.34, 93.49, 93.95, 94.41],
              "tone": "ink"
            }
          ]
        },
        {
          "id": "ch-04-008",
          "better": "down",
          "group": "Tabel 4.2 · IPG, IKG & IDG, 2020–2025",
          "title": "Indeks Ketimpangan Gender (IKG)",
          "decimals": 3,
          "kind": "line",
          "span": 1,
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025"],
          "datasets": [
            {
              "label": "IKG",
              "data": [0.537, 0.511, 0.483, 0.496, 0.501, 0.427],
              "tone": "ink"
            }
          ]
        },
        {
          "id": "ch-04-009",
          "better": "up",
          "group": "Tabel 4.2 · IPG, IKG & IDG, 2020–2025",
          "title": "Indeks Pemberdayaan Gender (IDG)",
          "decimals": 2,
          "kind": "line",
          "span": 2,
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025"],
          "datasets": [
            {
              "label": "IDG",
              "data": [56.68, 57.55, 59.09, 58.61, 63.08, null],
              "tone": "ink"
            }
          ],
          "note": "IDG 2025 kabupaten belum rilis."
        }
      ],
      "templatePenjelasan": "Indeks Pembangunan Manusia (IPM) Kabupaten Bone tahun 2026 mencapai 72,60 (meningkat dibandingkan tahun 2020 sebesar 68,46), dengan komponen penyusun 2026: UHH 74,09 tahun, HLS 13,04 tahun, RLS 7,95 tahun, dan Pengeluaran per Kapita (PPP) Rp11.094 ribu. IPM merupakan indeks komposit: dimensi kesehatan (UHH) diturunkan dari data sensus/proyeksi kependudukan, sementara dimensi pendidikan (HLS & RLS) serta standar hidup layak (PPP) bersumber dari Susenas. Untuk indikator gender, IDG 2025 tingkat kabupaten masih berstatus belum rilis."
    },
    {
      "id": "makro-05",
      "nomor": "05",
      "judul": "Pertumbuhan Ekonomi & PDRB Tahunan",
      "color": "#059669",
      "icon": "trending",
      "statusBadges": [
        {
          "label": "Angka Sangat Sementara (**)",
          "tone": "amber"
        }
      ],
      "kpiUtama": {
        "label": "Laju Pertumbuhan Ekonomi (2025**)",
        "nilai": "6,03%",
        "pembanding": "-0,25% (2020)"
      },
      "periodeRilis": "Tahunan",
      "sumberSurvei": ["Kompilasi / Neraca Wilayah BPS (berbagai sensus, survei khusus, data sekunder kementerian/lembaga, dan instansi terkait).", "Publikasi Kabupaten Bone Dalam Angka 2025, PDRB Kabupaten Bone Menurut Lapangan Usaha 2020–2025, dan PDRB Kabupaten Bone Menurut Pengeluaran 2020–2025."],
      "indikator": ["Laju Pertumbuhan Ekonomi tahunan (%).", "PDRB Atas Dasar Harga Berlaku (ADHB) dan Atas Dasar Harga Konstan 2010 (ADHK) dalam miliar rupiah.", "PDRB per kapita.", "PDRB menurut 17 kategori lapangan usaha (ADHB dan ADHK 2010).", "PDRB menurut komponen pengeluaran: PK-RT, PK-LNPRT, PK-P, PMTB, Perubahan Inventori, dan Net Ekspor (ADHB dan ADHK 2010)."],
      "catatanUmum": ["Selalu periksa dan sampaikan status **tanda bintang pada angka PDRB**: **`*` = angka sementara**, **`**` = angka sangat sementara**, **`***` = angka sangat-sangat sementara**.", "PDRB bukan berasal dari satu survei tunggal, melainkan hasil kompilasi Neraca Wilayah dari berbagai sensus, survei khusus, serta data sekunder kementerian/lembaga dan instansi terkait."],
      "infoGrafik": [
        {
          "grup": "Gambar 5.1 & Tabel 5.1 · Laju pertumbuhan & PDRB tahunan",
          "tabel": ["Gambar 5.1 — Laju Pertumbuhan Ekonomi Kabupaten Bone (Persen), 2020–2025.", "Tabel 5.1 — Produk Domestik Regional Bruto (PDRB) Kabupaten Bone, 2020–2025."],
          "catatan": ["Angka Laju Pertumbuhan Ekonomi Kabupaten Bone tahun **2025** sebesar **6,03%** berstatus **`**` (angka sangat sementara)**."]
        },
        {
          "grup": "Tabel 5.2–5.3 · PDRB menurut lapangan usaha",
          "tabel": ["Tabel 5.2 — PDRB Atas Dasar Harga Berlaku Menurut Lapangan Usaha di Kabupaten Bone (Miliar Rupiah), 2020–2025.", "Tabel 5.3 — PDRB Atas Dasar Harga Konstan 2010 Menurut Lapangan Usaha di Kabupaten Bone (Miliar Rupiah), 2020–2025."],
          "catatan": []
        },
        {
          "grup": "Tabel 5.4–5.5 · PDRB menurut pengeluaran",
          "tabel": ["Tabel 5.4 — PDRB Atas Dasar Harga Berlaku Menurut Pengeluaran di Kabupaten Bone (Miliar Rupiah), 2020–2025.", "Tabel 5.5 — PDRB Atas Dasar Harga Konstan 2010 Menurut Pengeluaran di Kabupaten Bone (Miliar Rupiah), 2020–2025."],
          "catatan": []
        }
      ],
      "charts": [
        {
          "id": "ch-05-001",
          "better": "up",
          "group": "Gambar 5.1 & Tabel 5.1 · Laju pertumbuhan & PDRB tahunan",
          "title": "Laju pertumbuhan ekonomi",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 2,
          "spark": true,
          "labels": ["2020", "2021", "2022", "2023", "2024*", "2025**"],
          "datasets": [
            {
              "label": "LPE",
              "data": [-0.25, 5.53, 5.23, 3.77, 5.56, 6.03],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-05-002",
          "better": "up",
          "group": "Gambar 5.1 & Tabel 5.1 · Laju pertumbuhan & PDRB tahunan",
          "title": "PDRB ADHB vs ADHK 2010",
          "unit": "miliar Rp",
          "decimals": 2,
          "kind": "bar",
          "span": 1,
          "labelDecimals": 0,
          "labels": ["2020", "2021", "2022", "2023", "2024*", "2025**"],
          "datasets": [
            {
              "label": "ADHB",
              "data": [36560.64, 39369.96, 43640.84, 46935.17, 50023.54, 54209.29],
              "tone": "a"
            },
            {
              "label": "ADHK",
              "data": [22053.74, 23273.87, 24491.73, 25416.03, 26830.37, 28447.38],
              "tone": "a2"
            }
          ]
        },
        {
          "id": "ch-05-003",
          "better": "up",
          "group": "Gambar 5.1 & Tabel 5.1 · Laju pertumbuhan & PDRB tahunan",
          "title": "PDRB per kapita",
          "unit": "ribu Rp",
          "decimals": 0,
          "kind": "bar",
          "span": 1,
          "labels": ["2020", "2021", "2022", "2023", "2024*", "2025**"],
          "datasets": [
            {
              "label": "ADHB",
              "data": [45684, 48668, 53481, 57024, 60261, 64758],
              "tone": "a"
            },
            {
              "label": "ADHK",
              "data": [27557, 28771, 30014, 30879, 32315, 33983],
              "tone": "a2"
            }
          ]
        },
        {
          "id": "ch-05-004",
          "group": "Tabel 5.2–5.3 · PDRB menurut lapangan usaha",
          "title": "Distribusi PDRB ADHB 2025 per kategori",
          "unit": "%",
          "decimals": 2,
          "kind": "hbar",
          "span": 2,
          "height": 360,
          "labels": ["Pertanian, Kehutanan & Perikanan", "Pertambangan & Penggalian", "Industri Pengolahan", "Listrik & Gas", "Air, Sampah, Limbah & Daur Ulang", "Konstruksi", "Perdagangan Besar & Eceran; Reparasi", "Transportasi & Pergudangan", "Akomodasi & Makan Minum", "Informasi & Komunikasi", "Jasa Keuangan & Asuransi", "Real Estat", "Jasa Perusahaan", "Adm. Pemerintahan & Jaminan Sosial", "Jasa Pendidikan", "Jasa Kesehatan & Kegiatan Sosial", "Jasa Lainnya"],
          "datasets": [
            {
              "label": "Distribusi 2025",
              "data": [49.3, 3.1, 7.3, 0.09, 0.02, 10.17, 11.45, 2.66, 0.49, 1.65, 3.01, 3.14, 0.07, 3.99, 2.18, 0.92, 0.47],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-05-005",
          "group": "Tabel 5.2–5.3 · PDRB menurut lapangan usaha",
          "title": "Pertumbuhan PDRB ADHK 2025 per kategori",
          "unit": "%",
          "decimals": 2,
          "kind": "hbar",
          "signed": true,
          "span": 2,
          "height": 360,
          "labels": ["Pertanian, Kehutanan & Perikanan", "Pertambangan & Penggalian", "Industri Pengolahan", "Listrik & Gas", "Air, Sampah, Limbah & Daur Ulang", "Konstruksi", "Perdagangan Besar & Eceran; Reparasi", "Transportasi & Pergudangan", "Akomodasi & Makan Minum", "Informasi & Komunikasi", "Jasa Keuangan & Asuransi", "Real Estat", "Jasa Perusahaan", "Adm. Pemerintahan & Jaminan Sosial", "Jasa Pendidikan", "Jasa Kesehatan & Kegiatan Sosial", "Jasa Lainnya"],
          "datasets": [
            {
              "label": "Pertumbuhan 2025",
              "data": [7.36, -0.37, 8.23, 3.19, 1.4, 2.74, 5.5, 6.51, 6.58, 4.41, 8.98, 4.6, 4.97, 1.97, 3.82, 5.91, 11.15],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-05-006",
          "better": "up",
          "group": "Tabel 5.2–5.3 · PDRB menurut lapangan usaha",
          "title": "Pertanian, Kehutanan & Perikanan",
          "unit": "miliar Rp",
          "decimals": 2,
          "labelDecimals": 0,
          "kind": "bar",
          "span": 1,
          "labels": ["2020", "2021", "2022", "2023", "2024*", "2025**"],
          "datasets": [
            {
              "label": "ADHB",
              "data": [17207.35, 18911.23, 21215, 22697.24, 24206.32, 26724.24],
              "tone": "a"
            },
            {
              "label": "ADHK",
              "data": [10207.02, 10965.84, 11524.54, 11837.18, 12573.76, 13499.54],
              "tone": "a2"
            }
          ]
        },
        {
          "id": "ch-05-007",
          "better": "up",
          "group": "Tabel 5.2–5.3 · PDRB menurut lapangan usaha",
          "title": "Perdagangan Besar & Eceran; Reparasi",
          "unit": "miliar Rp",
          "decimals": 2,
          "labelDecimals": 0,
          "kind": "bar",
          "span": 1,
          "labels": ["2020", "2021", "2022", "2023", "2024*", "2025**"],
          "datasets": [
            {
              "label": "ADHB",
              "data": [4463.79, 4598.15, 5006.31, 5374.22, 5786.26, 6204.37],
              "tone": "a"
            },
            {
              "label": "ADHK",
              "data": [2905.24, 2966.12, 3098.14, 3243.78, 3439.02, 3628.19],
              "tone": "a2"
            }
          ]
        },
        {
          "id": "ch-05-008",
          "better": "up",
          "group": "Tabel 5.2–5.3 · PDRB menurut lapangan usaha",
          "title": "Konstruksi",
          "unit": "miliar Rp",
          "decimals": 2,
          "labelDecimals": 0,
          "kind": "bar",
          "span": 1,
          "labels": ["2020", "2021", "2022", "2023", "2024*", "2025**"],
          "datasets": [
            {
              "label": "ADHB",
              "data": [3958.63, 4316.79, 4855.79, 5164.78, 5310.95, 5511.07],
              "tone": "a"
            },
            {
              "label": "ADHK",
              "data": [2201.28, 2321.68, 2462.22, 2535.64, 2589.62, 2660.52],
              "tone": "a2"
            }
          ]
        },
        {
          "id": "ch-05-009",
          "better": "up",
          "group": "Tabel 5.2–5.3 · PDRB menurut lapangan usaha",
          "title": "Industri Pengolahan",
          "unit": "miliar Rp",
          "decimals": 2,
          "labelDecimals": 0,
          "kind": "bar",
          "span": 1,
          "labels": ["2020", "2021", "2022", "2023", "2024*", "2025**"],
          "datasets": [
            {
              "label": "ADHB",
              "data": [2509.9, 2708.03, 3052.28, 3306.83, 3581.52, 3956.61],
              "tone": "a"
            },
            {
              "label": "ADHK",
              "data": [1541.61, 1625.18, 1752.2, 1833.03, 1923.86, 2082.15],
              "tone": "a2"
            }
          ]
        },
        {
          "id": "ch-05-010r",
          "group": "Tabel 5.2–5.3 · PDRB menurut lapangan usaha",
          "title": "PDRB ADHB 2020–2025 · 17 kategori",
          "unit": "miliar Rp",
          "decimals": 2,
          "labelDecimals": 0,
          "kind": "hbar",
          "trend": true,
          "better": "up",
          "span": 4,
          "labels": ["Pertanian, Kehutanan & Perikanan", "Pertambangan & Penggalian", "Industri Pengolahan", "Listrik & Gas", "Air, Sampah, Limbah & Daur Ulang", "Konstruksi", "Perdagangan Besar & Eceran; Reparasi", "Transportasi & Pergudangan", "Akomodasi & Makan Minum", "Informasi & Komunikasi", "Jasa Keuangan & Asuransi", "Real Estat", "Jasa Perusahaan", "Adm. Pemerintahan & Jaminan Sosial", "Jasa Pendidikan", "Jasa Kesehatan & Kegiatan Sosial", "Jasa Lainnya"],
          "datasets": [
            { "label": "2020", "data": [17207.35,1364.42,2509.9,28.52,11.95,3958.63,4463.79,755.52,177.78,613.89,1099.06,1275.79,21.59,1684.56,898.18,371.51,118.22] },
            { "label": "2021", "data": [18911.23,1385.06,2708.03,33.67,12.41,4316.79,4598.15,817.42,185.34,680.01,1202.47,1292.67,22.78,1773.56,911.2,392.54,126.64] },
            { "label": "2022", "data": [21215,1474.14,3052.28,39.15,13,4855.79,5006.31,957.85,212.09,782.53,1327.74,1345.82,25.98,1865.91,903.94,410.87,152.44] },
            { "label": "2023", "data": [22697.24,1650.1,3306.83,41.5,12.88,5164.78,5374.22,1222.04,232.18,815.25,1360.52,1490.01,32.52,1900.08,1021.1,418.91,195.01] },
            { "label": "2024*", "data": [24206.32,1653.26,3581.52,43.52,12.81,5310.95,5786.26,1344.11,246.82,848.8,1463.17,1601.44,34.56,2081.42,1114.79,465.61,228.16] },
            { "label": "2025**", "data": [26724.24,1679.47,3956.61,48.11,12.98,5511.07,6204.37,1443.47,266.6,896.88,1629.2,1701.77,36.98,2162.37,1181.17,497.42,256.57] }
          ]
        },
        {
          "id": "ch-05-011",
          "group": "Tabel 5.4–5.5 · PDRB menurut pengeluaran",
          "title": "Distribusi pengeluaran ADHB 2025",
          "unit": "%",
          "decimals": 2,
          "kind": "hbar",
          "span": 1,
          "labels": ["Konsumsi RT", "Konsumsi LNPRT", "Konsumsi Pemerintah", "PMTB"],
          "datasets": [
            {
              "label": "Distribusi 2025",
              "data": [57.84, 1.41, 8.6, 34.27],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-05-012",
          "group": "Tabel 5.4–5.5 · PDRB menurut pengeluaran",
          "title": "Pertumbuhan pengeluaran ADHK 2025",
          "unit": "%",
          "decimals": 2,
          "kind": "hbar",
          "signed": true,
          "span": 1,
          "labels": ["Konsumsi RT", "Konsumsi LNPRT", "Konsumsi Pemerintah", "PMTB"],
          "datasets": [
            {
              "label": "Pertumbuhan 2025",
              "data": [4.71, 1.7, -1.33, 3.47],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-05-013",
          "group": "Tabel 5.4–5.5 · PDRB menurut pengeluaran",
          "title": "Konsumsi RT, pemerintah & PMTB (ADHB)",
          "unit": "miliar Rp",
          "decimals": 2,
          "labelDecimals": 0,
          "kind": "line",
          "span": 2,
          "labels": ["2020", "2021", "2022", "2023", "2024*", "2025**"],
          "datasets": [
            {
              "label": "Konsumsi RT",
              "data": [20450.32, 21634.83, 24280.84, 26465.14, 29417.6, 31352.66],
              "tone": "a"
            },
            {
              "label": "PMTB",
              "data": [12424.3, 13694.4, 15225.43, 16183.12, 17693.69, 18576.04],
              "tone": "a2"
            },
            {
              "label": "Konsumsi Pemerintah",
              "data": [3798.29, 4135.42, 4004.11, 4216.55, 4604.23, 4660.78],
              "tone": "ink"
            }
          ]
        },
        {
          "id": "ch-05-014",
          "group": "Tabel 5.4–5.5 · PDRB menurut pengeluaran",
          "title": "Konsumsi LNPRT (ADHB)",
          "unit": "miliar Rp",
          "decimals": 2,
          "kind": "bar",
          "span": 1,
          "labels": ["2020", "2021", "2022", "2023", "2024*", "2025**"],
          "datasets": [
            {
              "label": "LNPRT",
              "data": [413.75, 415.17, 475.22, 578.86, 745.52, 763.25],
              "tone": "a2"
            }
          ]
        },
        {
          "id": "ch-05-015",
          "group": "Tabel 5.4–5.5 · PDRB menurut pengeluaran",
          "title": "Perubahan inventori & net ekspor (ADHB)",
          "unit": "miliar Rp",
          "decimals": 2,
          "labelDecimals": 0,
          "kind": "bar",
          "signed": true,
          "span": 2,
          "labels": ["2020", "2021", "2022", "2023", "2024*", "2025**"],
          "datasets": [
            {
              "label": "Perubahan inventori",
              "data": [135.38, 10.16, 12.52, -73.91, -15.85, 1],
              "tone": "a2"
            },
            {
              "label": "Net ekspor",
              "data": [-661.4, -520.01, -357.28, -434.58, -2421.66, -1144.45],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-05-016",
          "group": "Tabel 5.4–5.5 · PDRB menurut pengeluaran",
          "title": "Pengeluaran ADHK 2010",
          "unit": "miliar Rp",
          "decimals": 2,
          "labelDecimals": 0,
          "kind": "line",
          "span": 1,
          "labels": ["2020", "2021", "2022", "2023", "2024*", "2025**"],
          "datasets": [
            {
              "label": "Konsumsi RT",
              "data": [12041.58, 12614.19, 13316.24, 14069.11, 14889.85, 15591.63],
              "tone": "a"
            },
            {
              "label": "PMTB",
              "data": [7474.51, 7885.66, 8371.55, 8639.62, 8842.12, 9149.02],
              "tone": "a2"
            },
            {
              "label": "Konsumsi Pemerintah",
              "data": [2025.64, 2190.17, 2119.15, 2212.2, 2315.34, 2284.64],
              "tone": "ink"
            }
          ]
        }
      ],
      "templatePenjelasan": "Berdasarkan data PDRB BPS Kabupaten Bone (Kompilasi Neraca Wilayah), Laju Pertumbuhan Ekonomi Kabupaten Bone tahun 2025** sebesar 6,03% (sebagai pembanding tahun 2020 mengalami kontraksi -0,25%, kemudian pulih 5,53% di 2021, 5,23% di 2022, 3,77% di 2023, dan 5,56% di 2024*). Tanda bintang pada PDRB menunjukkan status angka: * = sementara, ** = sangat sementara, dan *** = sangat-sangat sementara."
    },
    {
      "id": "makro-06",
      "nomor": "06",
      "judul": "PDRB Triwulanan 2022–2025",
      "color": "#059669",
      "icon": "layers",
      "statusBadges": [
        {
          "label": "Angka Sementara (* / ** / ***)",
          "tone": "amber"
        }
      ],
      "kpiUtama": {
        "label": "PDRB ADHB Tahunan 2025***",
        "nilai": "54.209,29 miliar Rp",
        "pembanding": "43.640,84 miliar Rp (2022)"
      },
      "periodeRilis": "Triwulanan",
      "sumberSurvei": ["Kompilasi / Neraca Wilayah BPS Kabupaten Bone (PDRB Triwulanan Menurut Lapangan Usaha dan Menurut Pengeluaran, 2022–2025)."],
      "indikator": ["PDRB Triwulanan ADHB dan ADHK 2010 (miliar rupiah) menurut Lapangan Usaha & menurut Pengeluaran.", "Distribusi PDRB Triwulanan ADHB (%).", "Laju Pertumbuhan PDRB Triwulanan: q-to-q, y-on-y, dan c-to-c (%)."],
      "catatanUmum": ["Status tanda bintang PDRB Triwulanan 2022–2025: **`*` = Angka sementara**, **`**` = Angka sangat sementara**, **`***` = Angka sangat-sangat sementara**."],
      "infoGrafik": [
        {
          "grup": "PDRB triwulanan menurut lapangan usaha (miliar Rp)",
          "tabel": ["PDRB Triwulanan Menurut Lapangan Usaha (2022–2025): ADHB, ADHK, Distribusi ADHB, Laju Pertumbuhan q-to-q, y-on-y, dan c-to-c."],
          "catatan": []
        },
        {
          "grup": "Laju pertumbuhan triwulanan menurut lapangan usaha (%)",
          "tabel": ["PDRB Triwulanan Menurut Lapangan Usaha (2022–2025): ADHB, ADHK, Distribusi ADHB, Laju Pertumbuhan q-to-q, y-on-y, dan c-to-c."],
          "catatan": ["Jelaskan perbedaan tiga konsep laju pertumbuhan triwulanan (dihitung dari PDRB ADHK 2010): **q-to-q** = triwulan berjalan dibanding triwulan sebelumnya; **y-on-y** = triwulan berjalan dibanding triwulan yang sama tahun sebelumnya; **c-to-c** = kumulatif s.d. triwulan berjalan dibanding periode kumulatif yang sama tahun sebelumnya."]
        },
        {
          "grup": "PDRB triwulanan menurut pengeluaran (miliar Rp)",
          "tabel": ["PDRB Triwulanan Menurut Pengeluaran (2022–2025): ADHB, ADHK, Distribusi ADHB, Laju Pertumbuhan q-to-q, y-on-y, dan c-to-c."],
          "catatan": ["Catatan PDRB Pengeluaran: komponen **Lainnya** merupakan gabungan **PK-LNPRT + Net Ekspor (Ekspor–Impor) + Perubahan Inventori (PI)**. Karena komponen Lainnya bisa bernilai negatif, total PDRB dapat lebih kecil dari tinggi batang positif di grafik."]
        },
        {
          "grup": "Laju pertumbuhan triwulanan menurut pengeluaran (%)",
          "tabel": ["PDRB Triwulanan Menurut Pengeluaran (2022–2025): ADHB, ADHK, Distribusi ADHB, Laju Pertumbuhan q-to-q, y-on-y, dan c-to-c."],
          "catatan": ["Jelaskan perbedaan tiga konsep laju pertumbuhan triwulanan (dihitung dari PDRB ADHK 2010): **q-to-q** = triwulan berjalan dibanding triwulan sebelumnya; **y-on-y** = triwulan berjalan dibanding triwulan yang sama tahun sebelumnya; **c-to-c** = kumulatif s.d. triwulan berjalan dibanding periode kumulatif yang sama tahun sebelumnya."]
        }
      ],
      "charts": [
        {
          "id": "ch-06-001",
          "better": "up",
          "group": "PDRB triwulanan menurut lapangan usaha (miliar Rp)",
          "title": "PDRB ADHB per triwulan, 2022–2025",
          "unit": "miliar Rp",
          "decimals": 2,
          "labelDecimals": 0,
          "kind": "bar",
          "stacked": true,
          "span": 3,
          "spark": true,
          "valueLabels": "total",
          "totals": [10236.76, 10752.67, 12059, 10592.42, 11109.44, 11734.69, 12957.03, 11134, 11869.69, 13314.28, 13448.97, 11390.61, 12970.87, 13808.82, 14689.44, 12740.16],
          "labels": ["I·22", "II·22", "III·22", "IV·22", "I·23", "II·23", "III·23", "IV·23", "I·24", "II·24", "III·24", "IV·24", "I·25", "II·25", "III·25", "IV·25"],
          "datasets": [
            {
              "label": "Primer",
              "data": [5595.08, 5483.55, 6651.48, 4959.02, 5975.51, 6028.22, 7184.27, 5159.34, 6280.88, 7354.03, 7218.06, 5006.62, 7159.75, 7427.81, 8012.63, 5803.52],
              "tone": "a"
            },
            {
              "label": "Sekunder",
              "data": [1739.19, 1937.58, 2066.24, 2217.22, 1908.51, 2041.44, 2185.39, 2390.65, 2042.58, 2138.59, 2313.02, 2454.61, 2064.64, 2346.5, 2465.28, 2652.35],
              "tone": "a2"
            },
            {
              "label": "Tersier",
              "data": [2902.49, 3331.54, 3341.29, 3416.18, 3225.42, 3665.04, 3587.37, 3584.01, 3546.23, 3821.66, 3917.89, 3929.38, 3746.47, 4034.51, 4211.53, 4284.29],
              "tone": "a3"
            }
          ]
        },
        {
          "id": "ch-06-002",
          "better": "up",
          "group": "PDRB triwulanan menurut lapangan usaha (miliar Rp)",
          "title": "PDRB ADHB tahunan",
          "unit": "miliar Rp",
          "decimals": 2,
          "labelDecimals": 0,
          "kind": "bar",
          "stacked": true,
          "span": 1,
          "valueLabels": "total",
          "totals": [43640.84, 46935.17, 50023.54, 54209.29],
          "labels": ["2022", "2023*", "2024**", "2025***"],
          "datasets": [
            {
              "label": "Primer",
              "data": [22689.14, 24347.34, 25859.59, 28403.71],
              "tone": "a"
            },
            {
              "label": "Sekunder",
              "data": [7960.22, 8525.98, 8948.8, 9528.77],
              "tone": "a2"
            },
            {
              "label": "Tersier",
              "data": [12991.49, 14061.84, 15215.16, 16276.8],
              "tone": "a3"
            }
          ]
        },
        {
          "id": "ch-06-003",
          "better": "up",
          "group": "PDRB triwulanan menurut lapangan usaha (miliar Rp)",
          "title": "PDRB ADHK per triwulan, 2022–2025",
          "unit": "miliar Rp",
          "decimals": 2,
          "labelDecimals": 0,
          "kind": "bar",
          "stacked": true,
          "span": 3,
          "valueLabels": "total",
          "totals": [5853.85, 6066.3, 6735.45, 5836.14, 6112.43, 6385.6, 6950.71, 5967.29, 6306.45, 7039.94, 7281.57, 6202.41, 6939.07, 7299.05, 7650.08, 6559.18],
          "labels": ["I·22", "II·22", "III·22", "IV·22", "I·23", "II·23", "III·23", "IV·23", "I·24", "II·24", "III·24", "IV·24", "I·25", "II·25", "III·25", "IV·25"],
          "datasets": [
            {
              "label": "Primer",
              "data": [3085.54, 2960.94, 3589.44, 2608.68, 3173.21, 3133.97, 3672.68, 2596.84, 3166.22, 3707.35, 3797.55, 2644.69, 3693.84, 3779.44, 3986.88, 2778.68],
              "tone": "a"
            },
            {
              "label": "Sekunder",
              "data": [954.11, 1049.04, 1100.82, 1157.82, 996.06, 1062.95, 1132.82, 1226.07, 1046.05, 1093.17, 1178.25, 1245.85, 1050.51, 1187.73, 1240.47, 1315.2],
              "tone": "a2"
            },
            {
              "label": "Tersier",
              "data": [1814.19, 2056.32, 2045.19, 2069.63, 1943.15, 2188.68, 2145.21, 2144.38, 2094.18, 2239.43, 2305.77, 2311.87, 2194.71, 2331.88, 2422.73, 2465.3],
              "tone": "a3"
            }
          ]
        },
        {
          "id": "ch-06-004",
          "better": "up",
          "group": "PDRB triwulanan menurut lapangan usaha (miliar Rp)",
          "title": "PDRB ADHK tahunan",
          "unit": "miliar Rp",
          "decimals": 2,
          "labelDecimals": 0,
          "kind": "bar",
          "stacked": true,
          "span": 1,
          "valueLabels": "total",
          "totals": [24491.73, 25416.03, 26830.37, 28447.38],
          "labels": ["2022", "2023*", "2024**", "2025***"],
          "datasets": [
            {
              "label": "Primer",
              "data": [12244.6, 12576.71, 13315.81, 14238.84],
              "tone": "a"
            },
            {
              "label": "Sekunder",
              "data": [4261.79, 4417.9, 4563.31, 4793.91],
              "tone": "a2"
            },
            {
              "label": "Tersier",
              "data": [7985.33, 8421.42, 8951.24, 9414.63],
              "tone": "a3"
            }
          ]
        },
        {
          "id": "ch-06-005",
          "headline": false,
          "group": "PDRB triwulanan menurut lapangan usaha (miliar Rp)",
          "title": "Distribusi ADHB per triwulan",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "stacked": true,
          "span": 3,
          "valueLabels": "none",
          "labels": ["I·22", "II·22", "III·22", "IV·22", "I·23", "II·23", "III·23", "IV·23", "I·24", "II·24", "III·24", "IV·24", "I·25", "II·25", "III·25", "IV·25"],
          "datasets": [
            {
              "label": "Primer",
              "data": [54.66, 51, 55.16, 46.82, 53.79, 51.37, 55.45, 46.34, 52.92, 55.23, 53.67, 43.95, 55.2, 53.79, 54.55, 45.55],
              "tone": "a"
            },
            {
              "label": "Sekunder",
              "data": [16.99, 18.02, 17.13, 20.93, 17.18, 17.4, 16.87, 21.47, 17.21, 16.06, 17.2, 21.55, 15.92, 16.99, 16.78, 20.82],
              "tone": "a2"
            },
            {
              "label": "Tersier",
              "data": [28.35, 30.98, 27.71, 32.25, 29.03, 31.23, 27.69, 32.19, 29.88, 28.7, 29.13, 34.5, 28.88, 29.22, 28.67, 33.63],
              "tone": "a3"
            }
          ]
        },
        {
          "id": "ch-06-006",
          "headline": false,
          "group": "PDRB triwulanan menurut lapangan usaha (miliar Rp)",
          "title": "Distribusi ADHB tahunan",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "stacked": true,
          "span": 1,
          "valueLabels": "inside",
          "labels": ["2022", "2023*", "2024**", "2025***"],
          "datasets": [
            {
              "label": "Primer",
              "data": [51.99, 51.87, 51.69, 52.4],
              "tone": "a"
            },
            {
              "label": "Sekunder",
              "data": [18.24, 18.17, 17.89, 17.58],
              "tone": "a2"
            },
            {
              "label": "Tersier",
              "data": [29.77, 29.96, 30.42, 30.03],
              "tone": "a3"
            }
          ]
        },
        {
          "id": "ch-06-007",
          "better": "up",
          "group": "Laju pertumbuhan triwulanan menurut lapangan usaha (%)",
          "title": "PDRB q-to-q",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 1,
          "labels": ["I·23", "II·23", "III·23", "IV·23", "I·24", "II·24", "III·24", "IV·24", "I·25", "II·25", "III·25", "IV·25"],
          "datasets": [
            {
              "label": "PDRB q-to-q",
              "data": [4.73, 4.47, 8.85, -14.15, 5.68, 11.63, 3.43, -14.82, 11.88, 5.19, 4.81, -14.26],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-06-008",
          "better": "up",
          "group": "Laju pertumbuhan triwulanan menurut lapangan usaha (%)",
          "title": "Primer q-to-q",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 1,
          "labels": ["I·23", "II·23", "III·23", "IV·23", "I·24", "II·24", "III·24", "IV·24", "I·25", "II·25", "III·25", "IV·25"],
          "datasets": [
            {
              "label": "Primer q-to-q",
              "data": [21.64, -1.24, 17.19, -29.29, 21.93, 17.09, 2.43, -30.36, 39.67, 2.32, 5.49, -30.3],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-06-009",
          "better": "up",
          "group": "Laju pertumbuhan triwulanan menurut lapangan usaha (%)",
          "title": "Sekunder q-to-q",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 1,
          "labels": ["I·23", "II·23", "III·23", "IV·23", "I·24", "II·24", "III·24", "IV·24", "I·25", "II·25", "III·25", "IV·25"],
          "datasets": [
            {
              "label": "Sekunder q-to-q",
              "data": [-13.97, 6.71, 6.57, 8.23, -14.68, 4.5, 7.78, 5.74, -15.68, 13.06, 4.44, 6.02],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-06-010",
          "better": "up",
          "group": "Laju pertumbuhan triwulanan menurut lapangan usaha (%)",
          "title": "Tersier q-to-q",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 1,
          "labels": ["I·23", "II·23", "III·23", "IV·23", "I·24", "II·24", "III·24", "IV·24", "I·25", "II·25", "III·25", "IV·25"],
          "datasets": [
            {
              "label": "Tersier q-to-q",
              "data": [-6.11, 12.64, -1.99, -0.04, -2.34, 6.94, 2.96, 0.26, -5.07, 6.25, 3.9, 1.76],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-06-011",
          "better": "up",
          "group": "Laju pertumbuhan triwulanan menurut lapangan usaha (%)",
          "title": "PDRB y-on-y",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 1,
          "labels": ["I·23", "II·23", "III·23", "IV·23", "I·24", "II·24", "III·24", "IV·24", "I·25", "II·25", "III·25", "IV·25"],
          "datasets": [
            {
              "label": "PDRB y-on-y",
              "data": [4.42, 5.26, 3.2, 2.25, 3.17, 10.25, 4.76, 3.94, 10.03, 3.68, 5.06, 5.75],
              "tone": "a"
            }
          ],
          "note": "Tahunan: 2023* 3,77 · 2024** 5,56 · 2025*** 6,03"
        },
        {
          "id": "ch-06-012",
          "better": "up",
          "group": "Laju pertumbuhan triwulanan menurut lapangan usaha (%)",
          "title": "Primer y-on-y",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 1,
          "labels": ["I·23", "II·23", "III·23", "IV·23", "I·24", "II·24", "III·24", "IV·24", "I·25", "II·25", "III·25", "IV·25"],
          "datasets": [
            {
              "label": "Primer y-on-y",
              "data": [2.84, 5.84, 2.32, -0.45, -0.22, 18.3, 3.4, 1.84, 16.66, 1.94, 4.99, 5.07],
              "tone": "a"
            }
          ],
          "note": "Tahunan: 2023* 2,71 · 2024** 5,88 · 2025*** 6,93"
        },
        {
          "id": "ch-06-013",
          "better": "up",
          "group": "Laju pertumbuhan triwulanan menurut lapangan usaha (%)",
          "title": "Sekunder y-on-y",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 1,
          "labels": ["I·23", "II·23", "III·23", "IV·23", "I·24", "II·24", "III·24", "IV·24", "I·25", "II·25", "III·25", "IV·25"],
          "datasets": [
            {
              "label": "Sekunder y-on-y",
              "data": [4.4, 1.33, 2.91, 5.89, 5.02, 2.84, 4.01, 1.61, 0.43, 8.65, 5.28, 5.57],
              "tone": "a"
            }
          ],
          "note": "Tahunan: 2023* 3,66 · 2024** 3,29 · 2025*** 5,05"
        },
        {
          "id": "ch-06-014",
          "better": "up",
          "group": "Laju pertumbuhan triwulanan menurut lapangan usaha (%)",
          "title": "Tersier y-on-y",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 1,
          "labels": ["I·23", "II·23", "III·23", "IV·23", "I·24", "II·24", "III·24", "IV·24", "I·25", "II·25", "III·25", "IV·25"],
          "datasets": [
            {
              "label": "Tersier y-on-y",
              "data": [7.11, 6.44, 4.89, 3.61, 7.77, 2.32, 7.48, 7.81, 4.8, 4.13, 5.07, 6.64],
              "tone": "a"
            }
          ],
          "note": "Tahunan: 2023* 5,46 · 2024** 6,29 · 2025*** 5,18"
        },
        {
          "id": "ch-06-015",
          "better": "up",
          "group": "Laju pertumbuhan triwulanan menurut lapangan usaha (%)",
          "title": "PDRB c-to-c",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 1,
          "labels": ["I·23", "II·23", "III·23", "IV·23", "I·24", "II·24", "III·24", "IV·24", "I·25", "II·25", "III·25", "IV·25"],
          "datasets": [
            {
              "label": "PDRB c-to-c",
              "data": [4.42, 4.85, 4.25, 3.77, 3.17, 6.79, 6.06, 5.56, 10.03, 6.68, 6.11, 6.03],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-06-016",
          "better": "up",
          "group": "Laju pertumbuhan triwulanan menurut lapangan usaha (%)",
          "title": "Primer c-to-c",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 1,
          "labels": ["I·23", "II·23", "III·23", "IV·23", "I·24", "II·24", "III·24", "IV·24", "I·25", "II·25", "III·25", "IV·25"],
          "datasets": [
            {
              "label": "Primer c-to-c",
              "data": [2.84, 4.31, 3.57, 2.71, -0.22, 8.98, 6.93, 5.88, 16.66, 8.73, 7.39, 6.93],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-06-017",
          "better": "up",
          "group": "Laju pertumbuhan triwulanan menurut lapangan usaha (%)",
          "title": "Sekunder c-to-c",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 1,
          "labels": ["I·23", "II·23", "III·23", "IV·23", "I·24", "II·24", "III·24", "IV·24", "I·25", "II·25", "III·25", "IV·25"],
          "datasets": [
            {
              "label": "Sekunder c-to-c",
              "data": [4.4, 2.79, 2.83, 3.66, 5.02, 3.9, 3.94, 3.29, 0.43, 4.63, 4.86, 5.05],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-06-018",
          "better": "up",
          "group": "Laju pertumbuhan triwulanan menurut lapangan usaha (%)",
          "title": "Tersier c-to-c",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 1,
          "labels": ["I·23", "II·23", "III·23", "IV·23", "I·24", "II·24", "III·24", "IV·24", "I·25", "II·25", "III·25", "IV·25"],
          "datasets": [
            {
              "label": "Tersier c-to-c",
              "data": [7.11, 6.75, 6.11, 5.46, 7.77, 4.88, 5.77, 6.29, 4.8, 4.45, 4.67, 5.18],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-06-019",
          "group": "PDRB triwulanan menurut pengeluaran (miliar Rp)",
          "title": "Pengeluaran ADHB per triwulan, 2023–2025",
          "unit": "miliar Rp",
          "decimals": 2,
          "labelDecimals": 0,
          "kind": "bar",
          "stacked": true,
          "span": 3,
          "valueLabels": "total",
          "totals": [11109.44, 11734.69, 12957.03, 11134, 11869.69, 13314.28, 13448.97, 11390.61, 12970.87, 13808.82, 14689.44, 12740.16],
          "labels": ["I·23", "II·23", "III·23", "IV·23", "I·24", "II·24", "III·24", "IV·24", "I·25", "II·25", "III·25", "IV·25"],
          "datasets": [
            {
              "label": "Konsumsi RT",
              "data": [6363.34, 6602.61, 6542.53, 6956.65, 6999.5, 7534.06, 7295.43, 7588.62, 7568.21, 7989.86, 7876.67, 7917.93],
              "tone": "a"
            },
            {
              "label": "Konsumsi pemerintah",
              "data": [629.85, 1115.05, 1077.22, 1394.43, 727.72, 1193.32, 1230, 1453.18, 725.62, 1155, 1221.16, 1559],
              "tone": "ink"
            },
            {
              "label": "PMTB",
              "data": [3561.7, 3766.07, 4365.79, 4489.57, 3819.15, 4107.16, 4825.39, 4941.99, 3898.79, 4416.84, 5047, 5213.41],
              "tone": "a2"
            },
            {
              "label": "Lainnya",
              "data": [554.55, 250.96, 971.49, -1706.65, 323.32, 479.74, 98.15, -2593.19, 778.25, 247.12, 544.61, -1950.17],
              "tone": "a3"
            }
          ],
          "note": "Lainnya = PK-LNPRT + net ekspor + perubahan inventori; bisa negatif. Angka segmen yang tak tertulis di PDF dihitung dari total."
        },
        {
          "id": "ch-06-020",
          "group": "PDRB triwulanan menurut pengeluaran (miliar Rp)",
          "title": "Pengeluaran ADHB tahunan",
          "unit": "miliar Rp",
          "decimals": 2,
          "labelDecimals": 0,
          "kind": "bar",
          "stacked": true,
          "span": 1,
          "valueLabels": "total",
          "totals": [46935.17, 50023.54, 54209.29],
          "labels": ["2023*", "2024**", "2025***"],
          "datasets": [
            {
              "label": "Konsumsi RT",
              "data": [26465.14, 29417.6, 31352.66],
              "tone": "a"
            },
            {
              "label": "Konsumsi pemerintah",
              "data": [4216.55, 4604.23, 4660.78],
              "tone": "ink"
            },
            {
              "label": "PMTB",
              "data": [16183.12, 17693.69, 18576.04],
              "tone": "a2"
            },
            {
              "label": "Lainnya",
              "data": [70.36, -1691.98, -380.19],
              "tone": "a3"
            }
          ]
        },
        {
          "id": "ch-06-021",
          "group": "PDRB triwulanan menurut pengeluaran (miliar Rp)",
          "title": "Pengeluaran ADHK per triwulan, 2023–2025",
          "unit": "miliar Rp",
          "decimals": 2,
          "labelDecimals": 0,
          "kind": "bar",
          "stacked": true,
          "span": 3,
          "valueLabels": "total",
          "totals": [6112.43, 6385.6, 6950.71, 5967.29, 6306.45, 7039.94, 7281.57, 6202.41, 6939.07, 7299.05, 7650.08, 6559.18],
          "labels": ["I·23", "II·23", "III·23", "IV·23", "I·24", "II·24", "III·24", "IV·24", "I·25", "II·25", "III·25", "IV·25"],
          "datasets": [
            {
              "label": "Konsumsi RT",
              "data": [3412.37, 3538.28, 3465.21, 3653.26, 3594.08, 3765.76, 3701.81, 3828.19, 3873.93, 3931.93, 3859.48, 3926.3],
              "tone": "a"
            },
            {
              "label": "Konsumsi pemerintah",
              "data": [333.41, 573.44, 566.56, 738.79, 371.13, 600.68, 618.13, 725.41, 360.04, 564.61, 598.58, 761.41],
              "tone": "ink"
            },
            {
              "label": "PMTB",
              "data": [1901.33, 2018.29, 2344.2, 2375.8, 1981.76, 2086.72, 2340.03, 2433.61, 1977.66, 2215.42, 2424.55, 2531.38],
              "tone": "a2"
            },
            {
              "label": "Lainnya",
              "data": [465.32, 255.59, 574.74, -800.56, 359.48, 586.78, 621.6, -784.8, 727.43, 587.1, 767.47, -659.91],
              "tone": "a3"
            }
          ]
        },
        {
          "id": "ch-06-022",
          "group": "PDRB triwulanan menurut pengeluaran (miliar Rp)",
          "title": "Pengeluaran ADHK tahunan",
          "unit": "miliar Rp",
          "decimals": 2,
          "labelDecimals": 0,
          "kind": "bar",
          "stacked": true,
          "span": 1,
          "valueLabels": "total",
          "totals": [25416.03, 26830.37, 28447.38],
          "labels": ["2023*", "2024**", "2025***"],
          "datasets": [
            {
              "label": "Konsumsi RT",
              "data": [14069.11, 14889.85, 15591.63],
              "tone": "a"
            },
            {
              "label": "Konsumsi pemerintah",
              "data": [2212.2, 2315.34, 2284.64],
              "tone": "ink"
            },
            {
              "label": "PMTB",
              "data": [8639.62, 8842.12, 9149.02],
              "tone": "a2"
            },
            {
              "label": "Lainnya",
              "data": [495.1, 783.06, 1422.09],
              "tone": "a3"
            }
          ]
        },
        {
          "id": "ch-06-023",
          "headline": false,
          "group": "PDRB triwulanan menurut pengeluaran (miliar Rp)",
          "title": "Distribusi pengeluaran ADHB per triwulan",
          "unit": "%",
          "decimals": 2,
          "kind": "line",
          "span": 4,
          "labels": ["I·23", "II·23", "III·23", "IV·23", "I·24", "II·24", "III·24", "IV·24", "I·25", "II·25", "III·25", "IV·25"],
          "datasets": [
            {
              "label": "Konsumsi RT",
              "data": [57.28, 56.27, 50.49, 62.48, 58.97, 56.59, 54.25, 66.62, 58.35, 57.86, 53.62, 62.15],
              "tone": "a"
            },
            {
              "label": "PMTB",
              "data": [32.06, 32.09, 33.69, 40.32, 32.18, 30.85, 35.88, 43.39, 30.06, 31.99, 34.36, 40.92],
              "tone": "a2"
            },
            {
              "label": "Konsumsi pemerintah",
              "data": [5.67, 9.5, 8.31, 12.52, 6.13, 8.96, 9.15, 12.76, 5.59, 8.36, 8.31, 12.24],
              "tone": "ink"
            },
            {
              "label": "Lainnya",
              "data": [4.99, 2.14, 7.5, -15.33, 2.72, 3.6, 0.73, -22.77, 6, 1.79, 3.71, -15.31],
              "tone": "mute"
            }
          ]
        },
        {
          "id": "ch-06-024",
          "better": "up",
          "group": "Laju pertumbuhan triwulanan menurut pengeluaran (%)",
          "title": "Konsumsi RT q-to-q",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 1,
          "labels": ["I·23", "II·23", "III·23", "IV·23", "I·24", "II·24", "III·24", "IV·24", "I·25", "II·25", "III·25", "IV·25"],
          "datasets": [
            {
              "label": "Konsumsi RT q-to-q",
              "data": [1.97, 3.69, -2.07, 5.43, -1.62, 4.78, -1.7, 3.41, 1.19, 1.5, -1.84, 1.73],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-06-025",
          "better": "up",
          "group": "Laju pertumbuhan triwulanan menurut pengeluaran (%)",
          "title": "Konsumsi pemerintah q-to-q",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 1,
          "labels": ["I·23", "II·23", "III·23", "IV·23", "I·24", "II·24", "III·24", "IV·24", "I·25", "II·25", "III·25", "IV·25"],
          "datasets": [
            {
              "label": "Konsumsi pemerintah q-to-q",
              "data": [-54.5, 71.99, -1.2, 30.4, -49.77, 61.85, 2.9, 17.36, -50.37, 56.82, 6.02, 27.2],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-06-026",
          "better": "up",
          "group": "Laju pertumbuhan triwulanan menurut pengeluaran (%)",
          "title": "PMTB q-to-q",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 1,
          "labels": ["I·23", "II·23", "III·23", "IV·23", "I·24", "II·24", "III·24", "IV·24", "I·25", "II·25", "III·25", "IV·25"],
          "datasets": [
            {
              "label": "PMTB q-to-q",
              "data": [-16.18, 6.15, 16.15, 1.35, -16.59, 5.3, 12.14, 4, -18.74, 12.02, 9.44, 4.41],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-06-027",
          "better": "up",
          "group": "Laju pertumbuhan triwulanan menurut pengeluaran (%)",
          "title": "PDRB q-to-q",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 1,
          "labels": ["I·23", "II·23", "III·23", "IV·23", "I·24", "II·24", "III·24", "IV·24", "I·25", "II·25", "III·25", "IV·25"],
          "datasets": [
            {
              "label": "PDRB q-to-q",
              "data": [4.73, 4.47, 8.85, -14.15, 5.68, 11.63, 3.43, -14.82, 11.88, 5.19, 4.81, -14.26],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-06-028",
          "better": "up",
          "group": "Laju pertumbuhan triwulanan menurut pengeluaran (%)",
          "title": "Konsumsi RT y-on-y",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 1,
          "labels": ["I·23", "II·23", "III·23", "IV·23", "I·24", "II·24", "III·24", "IV·24", "I·25", "II·25", "III·25", "IV·25"],
          "datasets": [
            {
              "label": "Konsumsi RT y-on-y",
              "data": [6.8, 3.3, 3.46, 9.16, 5.33, 6.43, 6.83, 4.79, 7.79, 4.41, 4.26, 2.56],
              "tone": "a"
            }
          ],
          "note": "Tahunan: 2023* 5,65 · 2024** 5,83 · 2025*** 4,71"
        },
        {
          "id": "ch-06-029",
          "better": "up",
          "group": "Laju pertumbuhan triwulanan menurut pengeluaran (%)",
          "title": "Konsumsi pemerintah y-on-y",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 1,
          "labels": ["I·23", "II·23", "III·23", "IV·23", "I·24", "II·24", "III·24", "IV·24", "I·25", "II·25", "III·25", "IV·25"],
          "datasets": [
            {
              "label": "Konsumsi pemerintah y-on-y",
              "data": [17.76, 14.78, -6.15, 0.82, 11.31, 4.75, 9.1, -1.81, -2.99, -6.01, -3.16, 4.96],
              "tone": "a"
            }
          ],
          "note": "Tahunan: 2023* 4,39 · 2024** 4,66 · 2025*** -1,33"
        },
        {
          "id": "ch-06-030",
          "better": "up",
          "group": "Laju pertumbuhan triwulanan menurut pengeluaran (%)",
          "title": "PMTB y-on-y",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 1,
          "labels": ["I·23", "II·23", "III·23", "IV·23", "I·24", "II·24", "III·24", "IV·24", "I·25", "II·25", "III·25", "IV·25"],
          "datasets": [
            {
              "label": "PMTB y-on-y",
              "data": [3.62, 4.41, 0.39, 4.73, 4.23, 3.39, -0.18, 2.43, -0.21, 6.17, 3.61, 4.02],
              "tone": "a"
            }
          ],
          "note": "Tahunan: 2023* 3,2 · 2024** 2,34 · 2025*** 3,47"
        },
        {
          "id": "ch-06-031",
          "better": "up",
          "group": "Laju pertumbuhan triwulanan menurut pengeluaran (%)",
          "title": "PDRB y-on-y",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 1,
          "labels": ["I·23", "II·23", "III·23", "IV·23", "I·24", "II·24", "III·24", "IV·24", "I·25", "II·25", "III·25", "IV·25"],
          "datasets": [
            {
              "label": "PDRB y-on-y",
              "data": [4.42, 5.26, 3.2, 2.25, 3.17, 10.25, 4.76, 3.94, 10.03, 3.68, 5.06, 5.75],
              "tone": "a"
            }
          ],
          "note": "Tahunan: 2023* 3,77 · 2024** 5,56 · 2025*** 6,03"
        },
        {
          "id": "ch-06-032",
          "better": "up",
          "group": "Laju pertumbuhan triwulanan menurut pengeluaran (%)",
          "title": "Konsumsi RT c-to-c",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 1,
          "labels": ["I·23", "II·23", "III·23", "IV·23", "I·24", "II·24", "III·24", "IV·24", "I·25", "II·25", "III·25", "IV·25"],
          "datasets": [
            {
              "label": "Konsumsi RT c-to-c",
              "data": [6.8, 4.99, 4.48, 5.65, 5.33, 5.89, 6.2, 5.83, 7.79, 6.06, 5.46, 4.71],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-06-033",
          "better": "up",
          "group": "Laju pertumbuhan triwulanan menurut pengeluaran (%)",
          "title": "Konsumsi pemerintah c-to-c",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 1,
          "labels": ["I·23", "II·23", "III·23", "IV·23", "I·24", "II·24", "III·24", "IV·24", "I·25", "II·25", "III·25", "IV·25"],
          "datasets": [
            {
              "label": "Konsumsi pemerintah c-to-c",
              "data": [17.76, 15.86, 6.28, 4.39, 11.31, 7.16, 7.91, 4.66, -2.99, -4.85, -4.2, -1.33],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-06-034",
          "better": "up",
          "group": "Laju pertumbuhan triwulanan menurut pengeluaran (%)",
          "title": "PMTB c-to-c",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 1,
          "labels": ["I·23", "II·23", "III·23", "IV·23", "I·24", "II·24", "III·24", "IV·24", "I·25", "II·25", "III·25", "IV·25"],
          "datasets": [
            {
              "label": "PMTB c-to-c",
              "data": [3.62, 4.02, 2.63, 3.2, 4.23, 3.8, 2.31, 2.34, -0.21, 3.06, 3.26, 3.47],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-06-035",
          "better": "up",
          "group": "Laju pertumbuhan triwulanan menurut pengeluaran (%)",
          "title": "PDRB c-to-c",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 1,
          "labels": ["I·23", "II·23", "III·23", "IV·23", "I·24", "II·24", "III·24", "IV·24", "I·25", "II·25", "III·25", "IV·25"],
          "datasets": [
            {
              "label": "PDRB c-to-c",
              "data": [4.42, 4.85, 4.25, 3.77, 3.17, 6.79, 6.06, 5.56, 10.03, 6.68, 6.11, 6.03],
              "tone": "a"
            }
          ]
        }
      ],
      "templatePenjelasan": "Seri PDRB Triwulanan Kabupaten Bone 2022–2025 (Neraca Wilayah BPS) menyajikan ADHB, ADHK 2010, distribusi, serta laju pertumbuhan q-to-q, y-on-y, dan c-to-c menurut Lapangan Usaha dan Pengeluaran. Total PDRB ADHB tahunan meningkat dari Rp43.640,84 miliar (2022) menjadi Rp54.209,29 miliar (2025***). Definisi pertumbuhan: q-to-q (vs triwulan sebelumnya), y-on-y (vs triwulan sama tahun sebelumnya), dan c-to-c (kumulatif vs kumulatif periode sama tahun sebelumnya). Status tanda bintang: * sementara, ** sangat sementara, *** sangat-sangat sementara."
    },
    {
      "id": "makro-07",
      "nomor": "07",
      "judul": "PDRB Triwulanan 2026",
      "color": "#059669",
      "icon": "layers",
      "statusBadges": [
        {
          "label": "2026 Sangat-Sangat Sementara (***)",
          "tone": "amber"
        }
      ],
      "kpiUtama": {
        "label": "PDRB ADHB Triwulan III (2026)",
        "nilai": "16.827,86 miliar Rp",
        "pembanding": "14.689,44 miliar Rp (III 2025)"
      },
      "periodeRilis": "Triwulanan",
      "sumberSurvei": ["Kompilasi / Neraca Wilayah BPS Kabupaten Bone (PDRB Triwulanan 2026 Menurut 17 Kategori Lapangan Usaha dan Lima Komponen Pengeluaran)."],
      "indikator": ["PDRB Triwulanan ADHB dan ADHK (2010=100) dalam miliar rupiah menurut 17 Kategori Lapangan Usaha dan Lima Komponen Pengeluaran.", "Distribusi PDRB Triwulanan ADHB (%).", "Laju Pertumbuhan PDRB Triwulanan ADHK (2010=100): q-to-q, y-on-y, dan c-to-c (%).", "Sumber Pertumbuhan PDRB Triwulanan ADHK (2010=100): y-on-y dan c-to-c (%)."],
      "catatanUmum": ["Status angka pada seri PDRB Triwulanan 2026 wajib selalu disampaikan: **2026 = Angka sangat-sangat sementara (`***`)**, **2025 = Angka sangat sementara (`**`)**, dan **2024 = Angka sementara (`*`)**."],
      "infoGrafik": [
        {
          "grup": "17 kategori lapangan usaha, TW I–III 2026",
          "tabel": ["PDRB Triwulanan 2026 Menurut 17 Kategori Lapangan Usaha: ADHB, ADHK (2010=100), Distribusi, Laju Pertumbuhan (q-to-q, y-on-y, c-to-c), dan Sumber Pertumbuhan (y-on-y, c-to-c)."],
          "catatan": []
        },
        {
          "grup": "Laju & sumber pertumbuhan lapangan usaha 2026 (%)",
          "tabel": ["PDRB Triwulanan 2026 Menurut 17 Kategori Lapangan Usaha: ADHB, ADHK (2010=100), Distribusi, Laju Pertumbuhan (q-to-q, y-on-y, c-to-c), dan Sumber Pertumbuhan (y-on-y, c-to-c)."],
          "catatan": ["Konsep laju pertumbuhan menggunakan ADHK (2010=100): **q-to-q** (vs triwulan sebelumnya), **y-on-y** (vs triwulan sama tahun sebelumnya), dan **c-to-c** (kumulatif vs kumulatif periode sama tahun sebelumnya).", "Tersedia pula indikator **Sumber Pertumbuhan (y-on-y dan c-to-c)** baik untuk 17 kategori lapangan usaha maupun lima komponen pengeluaran untuk melihat sektor/komponen pendorong utama ekonomi Kabupaten Bone."]
        },
        {
          "grup": "Lima komponen pengeluaran, TW I–III 2026",
          "tabel": ["PDRB Triwulanan 2026 Menurut Lima Komponen Pengeluaran: ADHB, ADHK (2010=100), Distribusi, Laju Pertumbuhan (q-to-q, y-on-y, c-to-c), dan Sumber Pertumbuhan (y-on-y, c-to-c)."],
          "catatan": ["Konsep laju pertumbuhan menggunakan ADHK (2010=100): **q-to-q** (vs triwulan sebelumnya), **y-on-y** (vs triwulan sama tahun sebelumnya), dan **c-to-c** (kumulatif vs kumulatif periode sama tahun sebelumnya).", "Tersedia pula indikator **Sumber Pertumbuhan (y-on-y dan c-to-c)** baik untuk 17 kategori lapangan usaha maupun lima komponen pengeluaran untuk melihat sektor/komponen pendorong utama ekonomi Kabupaten Bone."]
        }
      ],
      "charts": [
        {
          "id": "ch-07-001",
          "better": "up",
          "group": "17 kategori lapangan usaha, TW I–III 2026",
          "title": "Total PDRB ADHB",
          "unit": "miliar Rp",
          "decimals": 2,
          "kind": "bar",
          "span": 1,
          "spark": true,
          "labels": ["TW I", "TW II", "TW III"],
          "datasets": [
            {
              "label": "ADHB",
              "data": [14939.89, 15603.22, 16827.86],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-07-002",
          "better": "up",
          "group": "17 kategori lapangan usaha, TW I–III 2026",
          "title": "Total PDRB ADHK 2010=100",
          "unit": "miliar Rp",
          "decimals": 2,
          "kind": "bar",
          "span": 1,
          "labels": ["TW I", "TW II", "TW III"],
          "datasets": [
            {
              "label": "ADHK",
              "data": [7483.28, 7698.27, 8049.84],
              "tone": "a2"
            }
          ]
        },
        {
          "id": "ch-07-003",
          "better": "up",
          "group": "17 kategori lapangan usaha, TW I–III 2026",
          "title": "Total pengeluaran ADHB vs ADHK",
          "unit": "miliar Rp",
          "decimals": 2,
          "labelDecimals": 0,
          "kind": "line",
          "span": 2,
          "labels": ["TW I", "TW II", "TW III"],
          "datasets": [
            {
              "label": "ADHB",
              "data": [14939.89, 15603.22, 16827.86],
              "tone": "a"
            },
            {
              "label": "ADHK",
              "data": [7483.28, 7698.27, 8049.84],
              "tone": "ink"
            }
          ]
        },
        {
          "id": "ch-07-004",
          "kind": "hbar",
          "span": 2,
          "height": 440,
          "valueLabels": "all",
          "decimals": 2,
          "group": "17 kategori lapangan usaha, TW I–III 2026",
          "title": "PDRB ADHB per kategori",
          "unit": "miliar Rp",
          "labels": ["Pertanian, Kehutanan & Perikanan", "Pertambangan & Penggalian", "Industri Pengolahan", "Listrik & Gas", "Air, Sampah, Limbah & Daur Ulang", "Konstruksi", "Perdagangan Besar & Eceran; Reparasi", "Transportasi & Pergudangan", "Akomodasi & Makan Minum", "Informasi & Komunikasi", "Jasa Keuangan & Asuransi", "Real Estat", "Jasa Perusahaan", "Adm. Pemerintahan & Jaminan Sosial", "Jasa Pendidikan", "Jasa Kesehatan & Kegiatan Sosial", "Jasa Lainnya"],
          "datasets": [
            {
              "label": "TW I",
              "data": [7910.44, 399.48, 1056.38, 12.34, 3.29, 1318.06, 1600.68, 340.77, 71.42, 218.27, 439.37, 437.26, 9.35, 644.99, 286.22, 126.54, 65.04],
              "tone": "a3"
            },
            {
              "label": "TW II",
              "data": [7810.38, 459.77, 1132.65, 13.22, 3.37, 1721.93, 1685.15, 389.22, 72.41, 221.64, 435.76, 449.91, 10.08, 661.9, 322, 143.2, 70.62],
              "tone": "a2"
            },
            {
              "label": "TW III",
              "data": [8641.39, 509.96, 1193.19, 12.91, 3.31, 1857.29, 1838.25, 390.48, 75.7, 229.84, 454.33, 470.8, 10.21, 592.27, 336.27, 139.76, 71.9],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-07-005",
          "kind": "hbar",
          "span": 2,
          "height": 440,
          "valueLabels": "all",
          "decimals": 2,
          "group": "17 kategori lapangan usaha, TW I–III 2026",
          "title": "PDRB ADHK per kategori",
          "unit": "miliar Rp",
          "labels": ["Pertanian, Kehutanan & Perikanan", "Pertambangan & Penggalian", "Industri Pengolahan", "Listrik & Gas", "Air, Sampah, Limbah & Daur Ulang", "Konstruksi", "Perdagangan Besar & Eceran; Reparasi", "Transportasi & Pergudangan", "Akomodasi & Makan Minum", "Informasi & Komunikasi", "Jasa Keuangan & Asuransi", "Real Estat", "Jasa Perusahaan", "Adm. Pemerintahan & Jaminan Sosial", "Jasa Pendidikan", "Jasa Kesehatan & Kegiatan Sosial", "Jasa Lainnya"],
          "datasets": [
            {
              "label": "TW I",
              "data": [3723.45, 173.17, 539.17, 10.32, 2.57, 619.86, 912.27, 168.72, 41.52, 194.82, 206.73, 222.26, 5, 351.08, 188.79, 86.3, 37.25],
              "tone": "a3"
            },
            {
              "label": "TW II",
              "data": [3623.73, 196.77, 568.44, 11.08, 2.64, 775.75, 953.64, 187.96, 41.58, 196.37, 201.12, 228.29, 5.33, 355.32, 212.4, 97.61, 40.24],
              "tone": "a2"
            },
            {
              "label": "TW III",
              "data": [3834.71, 214.99, 586.87, 10.95, 2.59, 816.53, 1029.84, 186.49, 43.31, 199.47, 206.21, 238.47, 5.37, 314.19, 223.74, 95.71, 40.4],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-07-006",
          "kind": "hbar",
          "span": 2,
          "height": 440,
          "valueLabels": "all",
          "decimals": 2,
          "group": "17 kategori lapangan usaha, TW I–III 2026",
          "title": "Distribusi ADHB per kategori",
          "unit": "%",
          "labels": ["Pertanian, Kehutanan & Perikanan", "Pertambangan & Penggalian", "Industri Pengolahan", "Listrik & Gas", "Air, Sampah, Limbah & Daur Ulang", "Konstruksi", "Perdagangan Besar & Eceran; Reparasi", "Transportasi & Pergudangan", "Akomodasi & Makan Minum", "Informasi & Komunikasi", "Jasa Keuangan & Asuransi", "Real Estat", "Jasa Perusahaan", "Adm. Pemerintahan & Jaminan Sosial", "Jasa Pendidikan", "Jasa Kesehatan & Kegiatan Sosial", "Jasa Lainnya"],
          "datasets": [
            {
              "label": "TW I",
              "data": [52.95, 2.67, 7.07, 0.08, 0.02, 8.82, 10.71, 2.28, 0.48, 1.46, 2.94, 2.93, 0.06, 4.32, 1.92, 0.85, 0.44],
              "tone": "a3"
            },
            {
              "label": "TW II",
              "data": [50.06, 2.95, 7.26, 0.08, 0.02, 11.04, 10.8, 2.49, 0.46, 1.42, 2.79, 2.88, 0.06, 4.24, 2.06, 0.92, 0.45],
              "tone": "a2"
            },
            {
              "label": "TW III",
              "data": [51.35, 3.03, 7.09, 0.08, 0.02, 11.04, 10.92, 2.32, 0.45, 1.37, 2.7, 2.8, 0.06, 3.52, 2, 0.83, 0.43],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-07-007",
          "kind": "hbar",
          "span": 2,
          "height": 470,
          "valueLabels": "all",
          "decimals": 2,
          "group": "Laju & sumber pertumbuhan lapangan usaha 2026 (%)",
          "title": "Pertumbuhan q-to-q",
          "unit": "%",
          "signed": true,
          "labels": ["PDRB", "Pertanian, Kehutanan & Perikanan", "Pertambangan & Penggalian", "Industri Pengolahan", "Listrik & Gas", "Air, Sampah, Limbah & Daur Ulang", "Konstruksi", "Perdagangan Besar & Eceran; Reparasi", "Transportasi & Pergudangan", "Akomodasi & Makan Minum", "Informasi & Komunikasi", "Jasa Keuangan & Asuransi", "Real Estat", "Jasa Perusahaan", "Adm. Pemerintahan & Jaminan Sosial", "Jasa Pendidikan", "Jasa Kesehatan & Kegiatan Sosial", "Jasa Lainnya"],
          "datasets": [
            {
              "label": "TW I",
              "data": [14.09, 44.17, -11.66, 0.76, 8.56, 1.9, -19.29, -3.89, -4.32, -1.04, -0.59, 2.19, 1.36, -8.38, 4.4, -10.14, -3.26, -5.01],
              "tone": "a3"
            },
            {
              "label": "TW II",
              "data": [2.87, -2.68, 13.63, 5.43, 7.37, 2.65, 25.15, 4.53, 11.41, 0.16, 0.79, -2.71, 2.71, 6.57, 1.21, 12.5, 13.11, 8.02],
              "tone": "a2"
            },
            {
              "label": "TW III",
              "data": [4.57, 5.82, 9.26, 3.24, -1.21, -1.95, 5.26, 7.99, -0.78, 4.16, 1.58, 2.53, 4.46, 0.75, -11.58, 5.34, -1.95, 0.39],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-07-008",
          "kind": "hbar",
          "span": 2,
          "height": 470,
          "valueLabels": "all",
          "decimals": 2,
          "group": "Laju & sumber pertumbuhan lapangan usaha 2026 (%)",
          "title": "Pertumbuhan y-on-y",
          "unit": "%",
          "signed": true,
          "labels": ["PDRB", "Pertanian, Kehutanan & Perikanan", "Pertambangan & Penggalian", "Industri Pengolahan", "Listrik & Gas", "Air, Sampah, Limbah & Daur Ulang", "Konstruksi", "Perdagangan Besar & Eceran; Reparasi", "Transportasi & Pergudangan", "Akomodasi & Makan Minum", "Informasi & Komunikasi", "Jasa Keuangan & Asuransi", "Real Estat", "Jasa Perusahaan", "Adm. Pemerintahan & Jaminan Sosial", "Jasa Pendidikan", "Jasa Kesehatan & Kegiatan Sosial", "Jasa Lainnya"],
          "datasets": [
            {
              "label": "TW I",
              "data": [7.84, 5.15, 13.45, 9.76, -4.28, 1.08, 13.53, 10.95, 10.83, 9.88, 6.5, 10.23, 3.46, 5.67, 18.63, 1.83, 9.76, 14.68],
              "tone": "a3"
            },
            {
              "label": "TW II",
              "data": [5.47, 0.72, 8.3, 8.54, 7.49, 1.45, 19.14, 6.15, 0.62, 8.51, 6.1, 5.68, 5.86, 6.51, 18.27, 12.16, 13.42, 10.32],
              "tone": "a2"
            },
            {
              "label": "TW III",
              "data": [5.23, 1.5, 2.91, 10.29, 4.36, 4.16, 17.42, 7.46, 4.09, 10.22, 0.54, 2.12, 9.12, 5.43, 6.48, 10.32, 11.04, 6.79],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-07-009",
          "kind": "hbar",
          "span": 2,
          "height": 470,
          "valueLabels": "all",
          "decimals": 2,
          "group": "Laju & sumber pertumbuhan lapangan usaha 2026 (%)",
          "title": "Pertumbuhan c-to-c",
          "unit": "%",
          "signed": true,
          "labels": ["PDRB", "Pertanian, Kehutanan & Perikanan", "Pertambangan & Penggalian", "Industri Pengolahan", "Listrik & Gas", "Air, Sampah, Limbah & Daur Ulang", "Konstruksi", "Perdagangan Besar & Eceran; Reparasi", "Transportasi & Pergudangan", "Akomodasi & Makan Minum", "Informasi & Komunikasi", "Jasa Keuangan & Asuransi", "Real Estat", "Jasa Perusahaan", "Adm. Pemerintahan & Jaminan Sosial", "Jasa Pendidikan", "Jasa Kesehatan & Kegiatan Sosial", "Jasa Lainnya"],
          "datasets": [
            {
              "label": "TW I",
              "data": [7.84, 5.15, 13.45, 9.76, -4.28, 1.08, 13.53, 10.95, 10.83, 9.88, 6.5, 10.23, 3.46, 5.67, 18.63, 1.83, 9.76, 14.68],
              "tone": "a3"
            },
            {
              "label": "TW II",
              "data": [6.63, 2.92, 10.65, 9.13, 1.47, 1.27, 16.58, 8.45, 5.21, 9.19, 6.3, 7.94, 4.66, 6.1, 18.45, 7.05, 11.67, 12.37],
              "tone": "a2"
            },
            {
              "label": "TW III",
              "data": [6.14, 2.43, 7.67, 9.53, 2.43, 2.21, 16.89, 8.09, 4.82, 9.54, 4.28, 5.91, 6.16, 5.87, 14.48, 8.2, 11.46, 10.39],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-07-010",
          "kind": "hbar",
          "span": 2,
          "height": 470,
          "valueLabels": "all",
          "decimals": 2,
          "group": "Laju & sumber pertumbuhan lapangan usaha 2026 (%)",
          "title": "Sumber pertumbuhan y-on-y",
          "unit": "persen poin",
          "signed": true,
          "labels": ["PDRB", "Pertanian, Kehutanan & Perikanan", "Pertambangan & Penggalian", "Industri Pengolahan", "Listrik & Gas", "Air, Sampah, Limbah & Daur Ulang", "Konstruksi", "Perdagangan Besar & Eceran; Reparasi", "Transportasi & Pergudangan", "Akomodasi & Makan Minum", "Informasi & Komunikasi", "Jasa Keuangan & Asuransi", "Real Estat", "Jasa Perusahaan", "Adm. Pemerintahan & Jaminan Sosial", "Jasa Pendidikan", "Jasa Kesehatan & Kegiatan Sosial", "Jasa Lainnya"],
          "datasets": [
            {
              "label": "TW I",
              "data": [7.84, 2.63, 0.3, 0.69, -0.01, 0, 1.06, 1.3, 0.24, 0.05, 0.17, 0.28, 0.11, 0, 0.79, 0.05, 0.11, 0.07],
              "tone": "a3"
            },
            {
              "label": "TW II",
              "data": [5.47, 0.36, 0.21, 0.61, 0.01, 0, 1.71, 0.76, 0.02, 0.04, 0.15, 0.15, 0.17, 0, 0.75, 0.32, 0.16, 0.05],
              "tone": "a2"
            },
            {
              "label": "TW III",
              "data": [5.23, 0.74, 0.08, 0.72, 0.01, 0, 1.58, 0.93, 0.1, 0.05, 0.01, 0.06, 0.26, 0, 0.25, 0.27, 0.12, 0.03],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-07-011",
          "kind": "hbar",
          "span": 2,
          "height": 470,
          "valueLabels": "all",
          "decimals": 2,
          "group": "Laju & sumber pertumbuhan lapangan usaha 2026 (%)",
          "title": "Sumber pertumbuhan c-to-c",
          "unit": "persen poin",
          "signed": true,
          "labels": ["PDRB", "Pertanian, Kehutanan & Perikanan", "Pertambangan & Penggalian", "Industri Pengolahan", "Listrik & Gas", "Air, Sampah, Limbah & Daur Ulang", "Konstruksi", "Perdagangan Besar & Eceran; Reparasi", "Transportasi & Pergudangan", "Akomodasi & Makan Minum", "Informasi & Komunikasi", "Jasa Keuangan & Asuransi", "Real Estat", "Jasa Perusahaan", "Adm. Pemerintahan & Jaminan Sosial", "Jasa Pendidikan", "Jasa Kesehatan & Kegiatan Sosial", "Jasa Lainnya"],
          "datasets": [
            {
              "label": "TW I",
              "data": [7.84, 2.63, 0.3, 0.69, -0.01, 0, 1.06, 1.3, 0.24, 0.05, 0.17, 0.28, 0.11, 0, 0.79, 0.05, 0.11, 0.07],
              "tone": "a3"
            },
            {
              "label": "TW II",
              "data": [6.63, 1.46, 0.25, 0.65, 0, 0, 1.39, 1.02, 0.12, 0.05, 0.16, 0.21, 0.14, 0, 0.77, 0.19, 0.14, 0.06],
              "tone": "a2"
            },
            {
              "label": "TW III",
              "data": [6.14, 1.21, 0.19, 0.67, 0, 0, 1.46, 0.99, 0.11, 0.05, 0.11, 0.16, 0.18, 0, 0.59, 0.22, 0.13, 0.05],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-07-012",
          "kind": "hbar",
          "span": 2,
          "height": 210,
          "valueLabels": "all",
          "decimals": 2,
          "group": "Lima komponen pengeluaran, TW I–III 2026",
          "title": "Pengeluaran ADHB",
          "unit": "miliar Rp",
          "labels": ["Konsumsi Rumah Tangga", "Konsumsi LNPRT", "Konsumsi Pemerintah", "PMTB", "Lainnya"],
          "datasets": [
            {
              "label": "TW I",
              "data": [8349.34, 202.48, 1018.11, 4308.77, 1061.19],
              "tone": "a3"
            },
            {
              "label": "TW II",
              "data": [8690.16, 212.63, 1346.47, 5328.55, 25.41],
              "tone": "a2"
            },
            {
              "label": "TW III",
              "data": [8396.91, 197.47, 1270.63, 6033.43, 929.42],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-07-013",
          "kind": "hbar",
          "span": 2,
          "height": 210,
          "valueLabels": "all",
          "decimals": 2,
          "group": "Lima komponen pengeluaran, TW I–III 2026",
          "title": "Pengeluaran ADHK 2010=100",
          "unit": "miliar Rp",
          "labels": ["Konsumsi Rumah Tangga", "Konsumsi LNPRT", "Konsumsi Pemerintah", "PMTB", "Lainnya"],
          "datasets": [
            {
              "label": "TW I",
              "data": [4104.07, 98.42, 494.92, 2110.01, 675.85],
              "tone": "a3"
            },
            {
              "label": "TW II",
              "data": [4125.61, 98.75, 638.5, 2589.38, 246.03],
              "tone": "a2"
            },
            {
              "label": "TW III",
              "data": [3986.47, 91.35, 606.99, 2692.4, 672.64],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-07-014",
          "kind": "hbar",
          "span": 2,
          "height": 210,
          "valueLabels": "all",
          "decimals": 2,
          "group": "Lima komponen pengeluaran, TW I–III 2026",
          "title": "Distribusi pengeluaran ADHB",
          "unit": "%",
          "labels": ["Konsumsi Rumah Tangga", "Konsumsi LNPRT", "Konsumsi Pemerintah", "PMTB", "Lainnya"],
          "datasets": [
            {
              "label": "TW I",
              "data": [55.89, 1.36, 6.81, 28.84, 7.1],
              "tone": "a3"
            },
            {
              "label": "TW II",
              "data": [55.69, 1.36, 8.63, 34.15, 0.16],
              "tone": "a2"
            },
            {
              "label": "TW III",
              "data": [49.9, 1.17, 7.55, 35.85, 5.52],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-07-015",
          "kind": "hbar",
          "span": 2,
          "height": 210,
          "valueLabels": "all",
          "decimals": 2,
          "group": "Lima komponen pengeluaran, TW I–III 2026",
          "title": "Pertumbuhan q-to-q",
          "unit": "%",
          "signed": true,
          "labels": ["PDRB", "Konsumsi Rumah Tangga", "Konsumsi LNPRT", "Konsumsi Pemerintah", "PMTB"],
          "datasets": [
            {
              "label": "TW I",
              "data": [14.09, 4.53, 7.96, -35, -16.65],
              "tone": "a3"
            },
            {
              "label": "TW II",
              "data": [2.87, 0.52, 0.33, 29.01, 22.72],
              "tone": "a2"
            },
            {
              "label": "TW III",
              "data": [4.57, -3.37, -7.49, -4.94, 3.98],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-07-016",
          "kind": "hbar",
          "span": 2,
          "height": 210,
          "valueLabels": "all",
          "decimals": 2,
          "group": "Lima komponen pengeluaran, TW I–III 2026",
          "title": "Pertumbuhan y-on-y",
          "unit": "%",
          "signed": true,
          "labels": ["PDRB", "Konsumsi Rumah Tangga", "Konsumsi LNPRT", "Konsumsi Pemerintah", "PMTB"],
          "datasets": [
            {
              "label": "TW I",
              "data": [7.84, 5.94, 3.53, 37.46, 6.69],
              "tone": "a3"
            },
            {
              "label": "TW II",
              "data": [5.47, 4.93, 3.56, 13.09, 16.88],
              "tone": "a2"
            },
            {
              "label": "TW III",
              "data": [5.23, 3.29, 0.42, 1.41, 11.05],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-07-017",
          "kind": "hbar",
          "span": 2,
          "height": 210,
          "valueLabels": "all",
          "decimals": 2,
          "group": "Lima komponen pengeluaran, TW I–III 2026",
          "title": "Pertumbuhan c-to-c",
          "unit": "%",
          "signed": true,
          "labels": ["PDRB", "Konsumsi Rumah Tangga", "Konsumsi LNPRT", "Konsumsi Pemerintah", "PMTB"],
          "datasets": [
            {
              "label": "TW I",
              "data": [7.84, 5.94, 3.53, 37.46, 6.69],
              "tone": "a3"
            },
            {
              "label": "TW II",
              "data": [6.63, 5.43, 3.54, 22.58, 12.07],
              "tone": "a2"
            },
            {
              "label": "TW III",
              "data": [6.14, 4.72, 2.53, 14.26, 11.7],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-07-018",
          "kind": "hbar",
          "span": 2,
          "height": 240,
          "valueLabels": "all",
          "decimals": 2,
          "group": "Lima komponen pengeluaran, TW I–III 2026",
          "title": "Sumber pertumbuhan y-on-y",
          "unit": "persen poin",
          "signed": true,
          "labels": ["PDRB", "Konsumsi Rumah Tangga", "Konsumsi LNPRT", "Konsumsi Pemerintah", "PMTB", "Lainnya"],
          "datasets": [
            {
              "label": "TW I",
              "data": [7.84, 3.32, 0.05, 1.94, 1.91, 0.63],
              "tone": "a3"
            },
            {
              "label": "TW II",
              "data": [5.47, 2.65, 0.05, 1.01, 5.12, -3.37],
              "tone": "a2"
            },
            {
              "label": "TW III",
              "data": [5.23, 1.66, 0, 0.11, 3.5, -0.05],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-07-019",
          "kind": "hbar",
          "span": 2,
          "height": 240,
          "valueLabels": "all",
          "decimals": 2,
          "group": "Lima komponen pengeluaran, TW I–III 2026",
          "title": "Sumber pertumbuhan c-to-c",
          "unit": "persen poin",
          "signed": true,
          "labels": ["PDRB", "Konsumsi Rumah Tangga", "Konsumsi LNPRT", "Konsumsi Pemerintah", "PMTB", "Lainnya"],
          "datasets": [
            {
              "label": "TW I",
              "data": [7.84, 3.32, 0.05, 1.94, 1.91, 0.63],
              "tone": "a3"
            },
            {
              "label": "TW II",
              "data": [6.63, 2.98, 0.05, 1.47, 3.56, -1.42],
              "tone": "a2"
            },
            {
              "label": "TW III",
              "data": [6.14, 2.52, 0.03, 0.99, 3.54, -0.94],
              "tone": "a"
            }
          ]
        }
      ],
      "templatePenjelasan": "Berdasarkan PDRB Triwulanan BPS Kabupaten Bone (Neraca Wilayah), PDRB ADHB tahun 2026 terus meningkat dari Rp14.939,89 miliar (Triwulan I), Rp15.603,22 miliar (Triwulan II), hingga Rp16.827,86 miliar pada Triwulan III 2026 (dibandingkan Triwulan III 2025 sebesar Rp14.689,44 miliar), dengan kategori Pertanian, Kehutanan, dan Perikanan sebagai kontributor terbesar (Rp8.641,39 miliar di Triwulan III). Status angka: 2026 sangat-sangat sementara (***), 2025 sangat sementara (**), dan 2024 sementara (*)."
    },
    {
      "id": "makro-08",
      "nomor": "08",
      "judul": "Inflasi",
      "color": "#E11D48",
      "icon": "activity",
      "statusBadges": [
        {
          "label": "Rilis Bulanan · SHK",
          "tone": "green"
        },
        {
          "label": "Tahun Dasar Baru Jan 2024",
          "tone": "amber"
        },
        {
          "label": "Verifikasi Tabel 6.5",
          "tone": "red"
        }
      ],
      "kpiUtama": {
        "label": "Inflasi y-on-y November (2026)",
        "nilai": "3,47%",
        "pembanding": "2,63% (Nov 2025)"
      },
      "periodeRilis": "Bulanan",
      "sumberSurvei": ["Survei Harga Konsumen (SHK) — Badan Pusat Statistik.", "Publikasi Inflasi Watampone dan Publikasi Kabupaten Bone Dalam Angka 2026."],
      "indikator": ["Indeks Harga Konsumen (IHK) per bulan (2020–2026).", "Inflasi bulanan (m-to-m), inflasi tahun kalender (y-to-d), dan inflasi tahunan (y-on-y).", "Inflasi menurut kelompok/subkelompok pengeluaran.", "Andil/sumbangan komoditas dominan pendorong dan penahan inflasi (y-on-y dan m-to-m) di Watampone."],
      "catatanUmum": ["Data inflasi yang dicatat di Kabupaten Bone direpresentasikan oleh pemantauan harga di **Watampone**."],
      "infoGrafik": [
        {
          "grup": "Gambar 6.1 & Tabel 6.1–6.4 · Inflasi & IHK",
          "tabel": ["Gambar 6.1 — Inflasi Tahunan Kabupaten Bone, 2020–2025.", "Tabel 6.1 — Indeks Harga Konsumen (IHK) per Bulan Kabupaten Bone, 2020–2026 (Des 2023: 115,77 → Jan 2024 seri baru: 104,35 → Okt 2026: 111,98).", "Tabel 6.2 — Inflasi Bulanan (m-to-m) Kabupaten Bone, 2020–2026.", "Tabel 6.3 — Inflasi Tahun Kalender (y-to-d) Kabupaten Bone, 2020–2026.", "Tabel 6.4 — Inflasi Tahunan (y-on-y) Kabupaten Bone, 2020–2026."],
          "catatan": ["Ingatkan pengguna akan **pergantian tahun dasar IHK pada Januari 2024**: nilai indeks tampak turun dari **115,77** ke **104,35** **bukan karena deflasi ekstrem**, melainkan karena pergantian seri/tahun dasar baru."]
        },
        {
          "grup": "Tabel 6.2 · Inflasi bulanan (m-to-m), 2020–2026",
          "tabel": ["Tabel 6.2 — Inflasi Bulanan (m-to-m) Kabupaten Bone, 2020–2026."],
          "catatan": ["Catatan website: pada `bonekab.bps.go.id`, tabel dinamis untuk Inflasi Bulanan (m-to-m / Tabel 6.2) hanya tersedia sampai tahun 2024; untuk seri hingga 2026 rujuk Publikasi Inflasi Watampone / BRS."]
        },
        {
          "grup": "Tabel 6.5 · Inflasi y-to-d menurut kelompok pengeluaran, 2026",
          "tabel": ["Tabel 6.5 — Inflasi Tahun Kalender (y-to-d) Kabupaten Bone menurut kelompok/subkelompok pengeluaran tahun 2026 (perlu verifikasi judul vs angka UMUM y-on-y)."],
          "catatan": ["**Catatan verifikasi Tabel 6.5 (Wajib Perhatian Agen PST):** Judul Tabel 6.5 adalah *Inflasi Tahun Kalender (y-to-d) Kabupaten Bone menurut kelompok/subkelompok pengeluaran tahun 2026*, namun **angka UMUM di tabel ini sama persis dengan inflasi y-on-y 2026 (Tabel 6.4)**. Judul atau isinya perlu dicek lagi di spreadsheet sumber sebelum dikutip sebagai y-to-d."]
        },
        {
          "grup": "Andil komoditas dominan, November 2026 (persen poin)",
          "tabel": ["Andil/sumbangan komoditas dominan terhadap inflasi y-on-y & m-to-m di Watampone pada November 2026 (BRS No. 16/12/7311, 1 Desember 2026)."],
          "catatan": []
        }
      ],
      "charts": [
        {
          "id": "ch-08-001",
          "better": "down",
          "group": "Gambar 6.1 & Tabel 6.1–6.4 · Inflasi & IHK",
          "title": "Inflasi y-on-y bulanan, Jan 2020–Nov 2026",
          "unit": "%",
          "decimals": 2,
          "kind": "line",
          "span": 3,
          "spark": true,
          "labels": ["Jan 20", "Feb 20", "Mar 20", "Apr 20", "Mei 20", "Jun 20", "Jul 20", "Agu 20", "Sep 20", "Okt 20", "Nov 20", "Des 20", "Jan 21", "Feb 21", "Mar 21", "Apr 21", "Mei 21", "Jun 21", "Jul 21", "Agu 21", "Sep 21", "Okt 21", "Nov 21", "Des 21", "Jan 22", "Feb 22", "Mar 22", "Apr 22", "Mei 22", "Jun 22", "Jul 22", "Agu 22", "Sep 22", "Okt 22", "Nov 22", "Des 22", "Jan 23", "Feb 23", "Mar 23", "Apr 23", "Mei 23", "Jun 23", "Jul 23", "Agu 23", "Sep 23", "Okt 23", "Nov 23", "Des 23", "Jan 24", "Feb 24", "Mar 24", "Apr 24", "Mei 24", "Jun 24", "Jul 24", "Agu 24", "Sep 24", "Okt 24", "Nov 24", "Des 24", "Jan 25", "Feb 25", "Mar 25", "Apr 25", "Mei 25", "Jun 25", "Jul 25", "Agu 25", "Sep 25", "Okt 25", "Nov 25", "Des 25", "Jan 26", "Feb 26", "Mar 26", "Apr 26", "Mei 26", "Jun 26", "Jul 26", "Agu 26", "Sep 26", "Okt 26", "Nov 26"],
          "datasets": [
            {
              "label": "Inflasi y-on-y",
              "tone": "a",
              "data": [1.65, 2.48, 2.76, 2.49, 1.99, 1.63, 2.01, 1.08, 1.05, 1.64, 1.7, 1.89, 1.52, 1.81, 0.51, 2.28, 2.42, 2.37, 1.89, 1.81, 2.06, 1.45, 1.38, 2.26, 2.61, 2.22, 3.45, 3.88, 4.34, 5.34, 6.02, 5.57, 6.62, 6.21, 6.03, 5.52, 5.67, 5.45, 4.87, 3.87, 3.34, 2.16, 1.68, 2.29, 1.61, 2.43, 2.79, 2.84, 2.31, 2.8, 2.56, 2.7, 2.49, 2.45, 2.13, 2.02, 1.53, 1.33, 1.49, 1.11, 0.29, -1.08, 0.56, 1.55, 1.55, 1.64, 2.87, 2.93, 3.11, 3.28, 2.63, 2.81, 4.33, 5.87, 4.7, 3.54, 3.53, 3.76, 2.5, 2.71, 3.34, 3.63, 3.47]
            }
          ],
          "note": "Puncak 6,62% (Sep 2022), terendah −1,08% (Feb 2025). Jan 2024: tahun dasar IHK berganti.",
          "height": 190,
          "valueLabels": "last",
          "table": {
            "title": "Tabel 6.4 Inflasi Tahunan (y-on-y) Kabupaten Bone (persen), 2020–2026",
            "decimals": 2,
            "headers": ["Bulan", "2020", "2021", "2022", "2023", "2024", "2025", "2026"],
            "rows": [
              ["Januari", 1.65, 1.52, 2.61, 5.67, 2.31, 0.29, 4.33],
              ["Februari", 2.48, 1.81, 2.22, 5.45, 2.8, -1.08, 5.87],
              ["Maret", 2.76, 0.51, 3.45, 4.87, 2.56, 0.56, 4.7],
              ["April", 2.49, 2.28, 3.88, 3.87, 2.7, 1.55, 3.54],
              ["Mei", 1.99, 2.42, 4.34, 3.34, 2.49, 1.55, 3.53],
              ["Juni", 1.63, 2.37, 5.34, 2.16, 2.45, 1.64, 3.76],
              ["Juli", 2.01, 1.89, 6.02, 1.68, 2.13, 2.87, 2.5],
              ["Agustus", 1.08, 1.81, 5.57, 2.29, 2.02, 2.93, 2.71],
              ["September", 1.05, 2.06, 6.62, 1.61, 1.53, 3.11, 3.34],
              ["Oktober", 1.64, 1.45, 6.21, 2.43, 1.33, 3.28, 3.63],
              ["November", 1.7, 1.38, 6.03, 2.79, 1.49, 2.63, 3.47],
              ["Desember", 1.89, 2.26, 5.52, 2.84, 1.11, 2.81, null]
            ]
          }
        },
        {
          "id": "ch-08-002",
          "better": "down",
          "group": "Gambar 6.1 & Tabel 6.1–6.4 · Inflasi & IHK",
          "title": "Inflasi tahunan (Desember)",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "span": 1,
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025"],
          "datasets": [
            {
              "label": "Inflasi tahunan",
              "data": [1.89, 2.26, 5.52, 2.84, 1.11, 2.81],
              "tone": "a2"
            }
          ],
          "table": {
            "title": "Tabel 6.3 Inflasi Tahun Kalender (y-to-d) Kabupaten Bone (persen), 2020–2026",
            "decimals": 2,
            "headers": ["Bulan", "2020", "2021", "2022", "2023", "2024", "2025", "2026"],
            "rows": [
              ["Januari", 0.45, 0.08, 0.41, 0.55, 0.26, -0.56, 0.91],
              ["Februari", 0.68, 0.6, 0.56, 0.5, 0.64, -1.54, 1.39],
              ["Maret", 0.7, 1.7, 1.68, 1.05, 0.91, 0.36, 2.2],
              ["April", 0.91, 1.3, 2.91, 1.3, 1.43, 1.87, 2.59],
              ["Mei", 1.13, 1.66, 3.72, 1.58, 1.42, 1.86, 2.57],
              ["Juni", 1.28, 1.75, 4.82, 1.47, 1.29, 1.81, 2.75],
              ["Juli", 1.63, 1.63, 5.36, 1.53, 1, 2.76, 2.44],
              ["Agustus", 1.44, 1.35, 4.63, 1.43, 0.72, 2.53, 2.42],
              ["September", 1.12, 1.28, 5.6, 1.68, 0.51, 2.49, 3.01],
              ["Oktober", 1.52, 1.08, 4.99, 1.91, 0.53, 2.68, 3.49],
              ["November", 1.68, 1.17, 4.89, 2.18, 0.89, 2.4, 3.06],
              ["Desember", 1.89, 2.26, 5.52, 2.84, 1.11, 2.81, null]
            ]
          }
        },
        {
          "id": "ch-08-003",
          "group": "Gambar 6.1 & Tabel 6.1–6.4 · Inflasi & IHK",
          "title": "IHK bulanan, Jan 2020–Nov 2026",
          "decimals": 2,
          "kind": "line",
          "span": 4,
          "labels": ["Jan 20", "Feb 20", "Mar 20", "Apr 20", "Mei 20", "Jun 20", "Jul 20", "Agu 20", "Sep 20", "Okt 20", "Nov 20", "Des 20", "Jan 21", "Feb 21", "Mar 21", "Apr 21", "Mei 21", "Jun 21", "Jul 21", "Agu 21", "Sep 21", "Okt 21", "Nov 21", "Des 21", "Jan 22", "Feb 22", "Mar 22", "Apr 22", "Mei 22", "Jun 22", "Jul 22", "Agu 22", "Sep 22", "Okt 22", "Nov 22", "Des 22", "Jan 23", "Feb 23", "Mar 23", "Apr 23", "Mei 23", "Jun 23", "Jul 23", "Agu 23", "Sep 23", "Okt 23", "Nov 23", "Des 23", "Jan 24", "Feb 24", "Mar 24", "Apr 24", "Mei 24", "Jun 24", "Jul 24", "Agu 24", "Sep 24", "Okt 24", "Nov 24", "Des 24", "Jan 25", "Feb 25", "Mar 25", "Apr 25", "Mei 25", "Jun 25", "Jul 25", "Agu 25", "Sep 25", "Okt 25", "Nov 25", "Des 25", "Jan 26", "Feb 26", "Mar 26", "Apr 26", "Mei 26", "Jun 26", "Jul 26", "Agu 26", "Sep 26", "Okt 26", "Nov 26"],
          "datasets": [
            {
              "label": "IHK seri baru (mulai Jan 2024)",
              "tone": "a",
              "data": [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 104.35, 104.75, 105.03, 105.57, 105.56, 105.42, 105.12, 104.83, 104.61, 104.63, 105.01, 105.24, 104.65, 103.62, 105.62, 107.21, 107.2, 107.15, 108.14, 107.9, 107.86, 108.06, 107.77, 108.2, 109.18, 109.7, 110.58, 111, 110.98, 111.18, 110.84, 110.82, 111.46, 111.98, 111.51]
            },
            {
              "label": "IHK seri lama (s.d. Des 2023)",
              "tone": "mute",
              "data": [102.84, 103.08, 103.1, 103.32, 103.54, 103.69, 104.05, 103.85, 103.53, 103.94, 104.1, 104.32, 104.4, 104.95, 104.85, 105.68, 106.05, 106.15, 106.02, 105.73, 105.66, 105.45, 105.54, 106.68, 107.12, 107.28, 108.47, 109.78, 110.65, 111.82, 112.4, 111.62, 112.65, 112, 111.9, 112.57, 113.19, 113.13, 113.75, 114.03, 114.35, 114.23, 114.29, 114.18, 114.46, 114.72, 115.02, 115.77, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null]
            }
          ],
          "note": "Jan 2024 tahun dasar IHK berganti, jadi seri lama dan baru tidak disambung.",
          "unit": "indeks",
          "height": 190,
          "valueLabels": "last",
          "table": {
            "title": "Tabel 6.1 Indeks Harga Konsumen (IHK) per Bulan Kabupaten Bone, 2020–2026",
            "decimals": 2,
            "note": "Mulai Januari 2024 IHK memakai tahun dasar baru, sehingga tidak dapat dibandingkan langsung dengan seri sebelumnya.",
            "headers": ["Bulan", "2020", "2021", "2022", "2023", "2024", "2025", "2026"],
            "rows": [
              ["Januari", 102.84, 104.4, 107.12, 113.19, 104.35, 104.65, 109.18],
              ["Februari", 103.08, 104.95, 107.28, 113.13, 104.75, 103.62, 109.7],
              ["Maret", 103.1, 104.85, 108.47, 113.75, 105.03, 105.62, 110.58],
              ["April", 103.32, 105.68, 109.78, 114.03, 105.57, 107.21, 111],
              ["Mei", 103.54, 106.05, 110.65, 114.35, 105.56, 107.2, 110.98],
              ["Juni", 103.69, 106.15, 111.82, 114.23, 105.42, 107.15, 111.18],
              ["Juli", 104.05, 106.02, 112.4, 114.29, 105.12, 108.14, 110.84],
              ["Agustus", 103.85, 105.73, 111.62, 114.18, 104.83, 107.9, 110.82],
              ["September", 103.53, 105.66, 112.65, 114.46, 104.61, 107.86, 111.46],
              ["Oktober", 103.94, 105.45, 112, 114.72, 104.63, 108.06, 111.98],
              ["November", 104.1, 105.54, 111.9, 115.02, 105.01, 107.77, 111.51],
              ["Desember", 104.32, 106.68, 112.57, 115.77, 105.24, 108.2, null]
            ]
          }
        },
        {
          "id": "ch-08-004",
          "better": "down",
          "group": "Gambar 6.1 & Tabel 6.1–6.4 · Inflasi & IHK",
          "title": "Inflasi y-to-d 2024–2026",
          "unit": "%",
          "decimals": 2,
          "kind": "line",
          "span": 2,
          "labels": ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"],
          "datasets": [
            {
              "label": "2026",
              "tone": "a",
              "data": [0.91, 1.39, 2.2, 2.59, 2.57, 2.75, 2.44, 2.42, 3.01, 3.49, 3.06, null]
            },
            {
              "label": "2025",
              "tone": "a2",
              "data": [-0.56, -1.54, 0.36, 1.87, 1.86, 1.81, 2.76, 2.53, 2.49, 2.68, 2.4, 2.81]
            },
            {
              "label": "2024",
              "tone": "mute",
              "data": [0.26, 0.64, 0.91, 1.43, 1.42, 1.29, 1, 0.72, 0.51, 0.53, 0.89, 1.11]
            }
          ],
          "valueLabels": "last",
          "table": {
            "title": "Tabel 6.3 Inflasi Tahun Kalender (y-to-d) Kabupaten Bone (persen), 2020–2026",
            "decimals": 2,
            "headers": ["Bulan", "2020", "2021", "2022", "2023", "2024", "2025", "2026"],
            "rows": [
              ["Januari", 0.45, 0.08, 0.41, 0.55, 0.26, -0.56, 0.91],
              ["Februari", 0.68, 0.6, 0.56, 0.5, 0.64, -1.54, 1.39],
              ["Maret", 0.7, 1.7, 1.68, 1.05, 0.91, 0.36, 2.2],
              ["April", 0.91, 1.3, 2.91, 1.3, 1.43, 1.87, 2.59],
              ["Mei", 1.13, 1.66, 3.72, 1.58, 1.42, 1.86, 2.57],
              ["Juni", 1.28, 1.75, 4.82, 1.47, 1.29, 1.81, 2.75],
              ["Juli", 1.63, 1.63, 5.36, 1.53, 1, 2.76, 2.44],
              ["Agustus", 1.44, 1.35, 4.63, 1.43, 0.72, 2.53, 2.42],
              ["September", 1.12, 1.28, 5.6, 1.68, 0.51, 2.49, 3.01],
              ["Oktober", 1.52, 1.08, 4.99, 1.91, 0.53, 2.68, 3.49],
              ["November", 1.68, 1.17, 4.89, 2.18, 0.89, 2.4, 3.06],
              ["Desember", 1.89, 2.26, 5.52, 2.84, 1.11, 2.81, null]
            ]
          }
        },
        {
          "id": "ch-08-005",
          "better": "down",
          "group": "Gambar 6.1 & Tabel 6.1–6.4 · Inflasi & IHK",
          "title": "Inflasi m-to-m 2026",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 2,
          "labels": ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov"],
          "datasets": [
            {
              "label": "m-to-m 2026",
              "data": [0.91, 0.48, 0.8, 0.38, -0.02, 0.18, -0.31, -0.02, 0.58, 0.47, -0.42],
              "tone": "a"
            }
          ],
          "table": {
            "title": "Tabel 6.2 Inflasi Bulanan (m-to-m) Kabupaten Bone (persen), 2020–2026",
            "decimals": 2,
            "headers": ["Bulan", "2020", "2021", "2022", "2023", "2024", "2025", "2026"],
            "rows": [
              ["Januari", 0.45, 0.08, 0.41, 0.55, 0.26, -0.56, 0.91],
              ["Februari", 0.23, 0.53, 0.15, -0.05, 0.38, -0.98, 0.48],
              ["Maret", 0.02, -0.1, 1.11, 0.55, 0.27, 1.93, 0.8],
              ["April", 0.21, 0.79, 1.21, 0.25, 0.51, 1.51, 0.38],
              ["Mei", 0.21, 0.35, 0.79, 0.28, -0.01, -0.01, -0.02],
              ["Juni", 0.14, 0.09, 1.06, -0.1, -0.13, -0.05, 0.18],
              ["Juli", 0.35, -0.12, 0.52, 0.05, -0.28, 0.92, -0.31],
              ["Agustus", -0.19, -0.27, -0.69, -0.1, -0.28, -0.22, -0.02],
              ["September", -0.31, -0.07, 0.92, 0.25, -0.21, -0.04, 0.58],
              ["Oktober", 0.4, -0.2, -0.58, 0.23, 0.02, 0.19, 0.47],
              ["November", 0.15, 0.09, -0.09, 0.26, 0.36, -0.27, -0.42],
              ["Desember", 0.21, 1.08, 0.6, 0.65, 0.22, 0.4, null]
            ]
          }
        },
        {
          "id": "ch-08-006",
          "headline": false,
          "group": "Tabel 6.2 · Inflasi bulanan (m-to-m), 2020–2026",
          "title": "m-to-m 2020",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 1,
          "height": 120,
          "sameScale": "mtm",
          "labels": ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
          "datasets": [
            {
              "label": "m-to-m 2020",
              "data": [0.45, 0.23, 0.02, 0.21, 0.21, 0.14, 0.35, -0.19, -0.31, 0.4, 0.15, 0.21],
              "tone": "a"
            }
          ],
          "table": {
            "title": "Tabel 6.2 Inflasi Bulanan (m-to-m) Kabupaten Bone (persen), 2020–2026",
            "decimals": 2,
            "headers": ["Bulan", "2020", "2021", "2022", "2023", "2024", "2025", "2026"],
            "rows": [
              ["Januari", 0.45, 0.08, 0.41, 0.55, 0.26, -0.56, 0.91],
              ["Februari", 0.23, 0.53, 0.15, -0.05, 0.38, -0.98, 0.48],
              ["Maret", 0.02, -0.1, 1.11, 0.55, 0.27, 1.93, 0.8],
              ["April", 0.21, 0.79, 1.21, 0.25, 0.51, 1.51, 0.38],
              ["Mei", 0.21, 0.35, 0.79, 0.28, -0.01, -0.01, -0.02],
              ["Juni", 0.14, 0.09, 1.06, -0.1, -0.13, -0.05, 0.18],
              ["Juli", 0.35, -0.12, 0.52, 0.05, -0.28, 0.92, -0.31],
              ["Agustus", -0.19, -0.27, -0.69, -0.1, -0.28, -0.22, -0.02],
              ["September", -0.31, -0.07, 0.92, 0.25, -0.21, -0.04, 0.58],
              ["Oktober", 0.4, -0.2, -0.58, 0.23, 0.02, 0.19, 0.47],
              ["November", 0.15, 0.09, -0.09, 0.26, 0.36, -0.27, -0.42],
              ["Desember", 0.21, 1.08, 0.6, 0.65, 0.22, 0.4, null]
            ]
          }
        },
        {
          "id": "ch-08-007",
          "headline": false,
          "group": "Tabel 6.2 · Inflasi bulanan (m-to-m), 2020–2026",
          "title": "m-to-m 2021",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 1,
          "height": 120,
          "sameScale": "mtm",
          "labels": ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
          "datasets": [
            {
              "label": "m-to-m 2021",
              "data": [0.08, 0.53, -0.1, 0.79, 0.35, 0.09, -0.12, -0.27, -0.07, -0.2, 0.09, 1.08],
              "tone": "a"
            }
          ],
          "table": {
            "title": "Tabel 6.2 Inflasi Bulanan (m-to-m) Kabupaten Bone (persen), 2020–2026",
            "decimals": 2,
            "headers": ["Bulan", "2020", "2021", "2022", "2023", "2024", "2025", "2026"],
            "rows": [
              ["Januari", 0.45, 0.08, 0.41, 0.55, 0.26, -0.56, 0.91],
              ["Februari", 0.23, 0.53, 0.15, -0.05, 0.38, -0.98, 0.48],
              ["Maret", 0.02, -0.1, 1.11, 0.55, 0.27, 1.93, 0.8],
              ["April", 0.21, 0.79, 1.21, 0.25, 0.51, 1.51, 0.38],
              ["Mei", 0.21, 0.35, 0.79, 0.28, -0.01, -0.01, -0.02],
              ["Juni", 0.14, 0.09, 1.06, -0.1, -0.13, -0.05, 0.18],
              ["Juli", 0.35, -0.12, 0.52, 0.05, -0.28, 0.92, -0.31],
              ["Agustus", -0.19, -0.27, -0.69, -0.1, -0.28, -0.22, -0.02],
              ["September", -0.31, -0.07, 0.92, 0.25, -0.21, -0.04, 0.58],
              ["Oktober", 0.4, -0.2, -0.58, 0.23, 0.02, 0.19, 0.47],
              ["November", 0.15, 0.09, -0.09, 0.26, 0.36, -0.27, -0.42],
              ["Desember", 0.21, 1.08, 0.6, 0.65, 0.22, 0.4, null]
            ]
          }
        },
        {
          "id": "ch-08-008",
          "headline": false,
          "group": "Tabel 6.2 · Inflasi bulanan (m-to-m), 2020–2026",
          "title": "m-to-m 2022",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 1,
          "height": 120,
          "sameScale": "mtm",
          "labels": ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
          "datasets": [
            {
              "label": "m-to-m 2022",
              "data": [0.41, 0.15, 1.11, 1.21, 0.79, 1.06, 0.52, -0.69, 0.92, -0.58, -0.09, 0.6],
              "tone": "a"
            }
          ],
          "table": {
            "title": "Tabel 6.2 Inflasi Bulanan (m-to-m) Kabupaten Bone (persen), 2020–2026",
            "decimals": 2,
            "headers": ["Bulan", "2020", "2021", "2022", "2023", "2024", "2025", "2026"],
            "rows": [
              ["Januari", 0.45, 0.08, 0.41, 0.55, 0.26, -0.56, 0.91],
              ["Februari", 0.23, 0.53, 0.15, -0.05, 0.38, -0.98, 0.48],
              ["Maret", 0.02, -0.1, 1.11, 0.55, 0.27, 1.93, 0.8],
              ["April", 0.21, 0.79, 1.21, 0.25, 0.51, 1.51, 0.38],
              ["Mei", 0.21, 0.35, 0.79, 0.28, -0.01, -0.01, -0.02],
              ["Juni", 0.14, 0.09, 1.06, -0.1, -0.13, -0.05, 0.18],
              ["Juli", 0.35, -0.12, 0.52, 0.05, -0.28, 0.92, -0.31],
              ["Agustus", -0.19, -0.27, -0.69, -0.1, -0.28, -0.22, -0.02],
              ["September", -0.31, -0.07, 0.92, 0.25, -0.21, -0.04, 0.58],
              ["Oktober", 0.4, -0.2, -0.58, 0.23, 0.02, 0.19, 0.47],
              ["November", 0.15, 0.09, -0.09, 0.26, 0.36, -0.27, -0.42],
              ["Desember", 0.21, 1.08, 0.6, 0.65, 0.22, 0.4, null]
            ]
          }
        },
        {
          "id": "ch-08-009",
          "headline": false,
          "group": "Tabel 6.2 · Inflasi bulanan (m-to-m), 2020–2026",
          "title": "m-to-m 2023",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 1,
          "height": 120,
          "sameScale": "mtm",
          "labels": ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
          "datasets": [
            {
              "label": "m-to-m 2023",
              "data": [0.55, -0.05, 0.55, 0.25, 0.28, -0.1, 0.05, -0.1, 0.25, 0.23, 0.26, 0.65],
              "tone": "a"
            }
          ],
          "table": {
            "title": "Tabel 6.2 Inflasi Bulanan (m-to-m) Kabupaten Bone (persen), 2020–2026",
            "decimals": 2,
            "headers": ["Bulan", "2020", "2021", "2022", "2023", "2024", "2025", "2026"],
            "rows": [
              ["Januari", 0.45, 0.08, 0.41, 0.55, 0.26, -0.56, 0.91],
              ["Februari", 0.23, 0.53, 0.15, -0.05, 0.38, -0.98, 0.48],
              ["Maret", 0.02, -0.1, 1.11, 0.55, 0.27, 1.93, 0.8],
              ["April", 0.21, 0.79, 1.21, 0.25, 0.51, 1.51, 0.38],
              ["Mei", 0.21, 0.35, 0.79, 0.28, -0.01, -0.01, -0.02],
              ["Juni", 0.14, 0.09, 1.06, -0.1, -0.13, -0.05, 0.18],
              ["Juli", 0.35, -0.12, 0.52, 0.05, -0.28, 0.92, -0.31],
              ["Agustus", -0.19, -0.27, -0.69, -0.1, -0.28, -0.22, -0.02],
              ["September", -0.31, -0.07, 0.92, 0.25, -0.21, -0.04, 0.58],
              ["Oktober", 0.4, -0.2, -0.58, 0.23, 0.02, 0.19, 0.47],
              ["November", 0.15, 0.09, -0.09, 0.26, 0.36, -0.27, -0.42],
              ["Desember", 0.21, 1.08, 0.6, 0.65, 0.22, 0.4, null]
            ]
          }
        },
        {
          "id": "ch-08-010",
          "headline": false,
          "group": "Tabel 6.2 · Inflasi bulanan (m-to-m), 2020–2026",
          "title": "m-to-m 2024",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 1,
          "height": 120,
          "sameScale": "mtm",
          "labels": ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
          "datasets": [
            {
              "label": "m-to-m 2024",
              "data": [0.26, 0.38, 0.27, 0.51, -0.01, -0.13, -0.28, -0.28, -0.21, 0.02, 0.36, 0.22],
              "tone": "a"
            }
          ],
          "table": {
            "title": "Tabel 6.2 Inflasi Bulanan (m-to-m) Kabupaten Bone (persen), 2020–2026",
            "decimals": 2,
            "headers": ["Bulan", "2020", "2021", "2022", "2023", "2024", "2025", "2026"],
            "rows": [
              ["Januari", 0.45, 0.08, 0.41, 0.55, 0.26, -0.56, 0.91],
              ["Februari", 0.23, 0.53, 0.15, -0.05, 0.38, -0.98, 0.48],
              ["Maret", 0.02, -0.1, 1.11, 0.55, 0.27, 1.93, 0.8],
              ["April", 0.21, 0.79, 1.21, 0.25, 0.51, 1.51, 0.38],
              ["Mei", 0.21, 0.35, 0.79, 0.28, -0.01, -0.01, -0.02],
              ["Juni", 0.14, 0.09, 1.06, -0.1, -0.13, -0.05, 0.18],
              ["Juli", 0.35, -0.12, 0.52, 0.05, -0.28, 0.92, -0.31],
              ["Agustus", -0.19, -0.27, -0.69, -0.1, -0.28, -0.22, -0.02],
              ["September", -0.31, -0.07, 0.92, 0.25, -0.21, -0.04, 0.58],
              ["Oktober", 0.4, -0.2, -0.58, 0.23, 0.02, 0.19, 0.47],
              ["November", 0.15, 0.09, -0.09, 0.26, 0.36, -0.27, -0.42],
              ["Desember", 0.21, 1.08, 0.6, 0.65, 0.22, 0.4, null]
            ]
          }
        },
        {
          "id": "ch-08-011",
          "headline": false,
          "group": "Tabel 6.2 · Inflasi bulanan (m-to-m), 2020–2026",
          "title": "m-to-m 2025",
          "unit": "%",
          "decimals": 2,
          "kind": "bar",
          "signed": true,
          "span": 1,
          "height": 120,
          "sameScale": "mtm",
          "labels": ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
          "datasets": [
            {
              "label": "m-to-m 2025",
              "data": [-0.56, -0.98, 1.93, 1.51, -0.01, -0.05, 0.92, -0.22, -0.04, 0.19, -0.27, 0.4],
              "tone": "a"
            }
          ],
          "table": {
            "title": "Tabel 6.2 Inflasi Bulanan (m-to-m) Kabupaten Bone (persen), 2020–2026",
            "decimals": 2,
            "headers": ["Bulan", "2020", "2021", "2022", "2023", "2024", "2025", "2026"],
            "rows": [
              ["Januari", 0.45, 0.08, 0.41, 0.55, 0.26, -0.56, 0.91],
              ["Februari", 0.23, 0.53, 0.15, -0.05, 0.38, -0.98, 0.48],
              ["Maret", 0.02, -0.1, 1.11, 0.55, 0.27, 1.93, 0.8],
              ["April", 0.21, 0.79, 1.21, 0.25, 0.51, 1.51, 0.38],
              ["Mei", 0.21, 0.35, 0.79, 0.28, -0.01, -0.01, -0.02],
              ["Juni", 0.14, 0.09, 1.06, -0.1, -0.13, -0.05, 0.18],
              ["Juli", 0.35, -0.12, 0.52, 0.05, -0.28, 0.92, -0.31],
              ["Agustus", -0.19, -0.27, -0.69, -0.1, -0.28, -0.22, -0.02],
              ["September", -0.31, -0.07, 0.92, 0.25, -0.21, -0.04, 0.58],
              ["Oktober", 0.4, -0.2, -0.58, 0.23, 0.02, 0.19, 0.47],
              ["November", 0.15, 0.09, -0.09, 0.26, 0.36, -0.27, -0.42],
              ["Desember", 0.21, 1.08, 0.6, 0.65, 0.22, 0.4, null]
            ]
          }
        },
        {
          "id": "ch-08-012",
          "group": "Tabel 6.5 · Inflasi y-to-d menurut kelompok pengeluaran, 2026",
          "title": "y-to-d per kelompok, Oktober 2026",
          "unit": "%",
          "decimals": 2,
          "kind": "hbar",
          "signed": true,
          "span": 2,
          "height": 330,
          "labels": ["Umum", "Makanan, minuman & tembakau", "Pakaian & alas kaki", "Perumahan, air, listrik & BBRT", "Perlengkapan & pemeliharaan RT", "Kesehatan", "Transportasi", "Informasi, komunikasi & jasa keuangan", "Rekreasi, olahraga & budaya", "Pendidikan", "Penyediaan makanan & minuman/restoran", "Perawatan pribadi & jasa lainnya"],
          "datasets": [
            {
              "label": "Okt 2026",
              "data": [3.49, 6.98, 1.25, 1.19, 1.34, 0.18, 2.04, 0.27, 2.86, 0.74, 2.36, 2.07],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-08-013",
          "better": "down",
          "group": "Tabel 6.5 · Inflasi y-to-d menurut kelompok pengeluaran, 2026",
          "title": "Inflasi y-on-y 2026 · kelompok penggerak",
          "unit": "%",
          "decimals": 2,
          "kind": "line",
          "span": 2,
          "height": 330,
          "valueLabels": "last",
          "labels": ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt"],
          "datasets": [
            {
              "label": "Umum",
              "data": [4.33, 5.87, 4.7, 3.54, 3.53, 3.76, 2.5, 2.71, 3.34, 3.63],
              "tone": "ink"
            },
            {
              "label": "Makanan, minuman & tembakau",
              "data": [3.95, 5.82, 5.56, 6.01, 6.12, 6.49, 3.11, 3.81, 5.6, 6.9],
              "tone": "a"
            },
            {
              "label": "Perumahan, air, listrik & BBRT",
              "data": [12.25, 21.58, 11.23, 0.62, 0.72, 0.6, 0.48, 0.57, 1.12, 1.19],
              "tone": "a2"
            },
            {
              "label": "Perawatan pribadi & jasa lainnya",
              "data": [16.45, 16.02, 14.6, 11.35, 9.82, 9.48, 8.52, 7.67, 6.44, 3.73],
              "tone": "mute"
            },
            {
              "label": "Transportasi",
              "data": [0.79, 0.71, 0.63, 0.55, 0.74, 1.52, 1.86, 1.87, 1.87, 2.15],
              "tone": "a3"
            }
          ],
          "note": "Seluruh angka inflasi y-on-y. Oktober dari BRS No. 14/11/7311 (Tabel 1); angka per kelompok November belum tersedia."
        },
        {
          "id": "ch-08-014",
          "group": "Tabel 6.5 · Inflasi y-to-d menurut kelompok pengeluaran, 2026",
          "title": "Subkelompok, Oktober 2026",
          "unit": "%",
          "decimals": 2,
          "kind": "hbar",
          "signed": true,
          "span": 4,
          "height": 520,
          "labels": ["Jasa lainnya", "Layanan rekreasi & olahraga", "Makanan", "Minuman tidak beralkohol", "Tekstil rumah tangga", "Pendidikan dasar & PAUD", "Pembelian kendaraan", "Barang rekreasi & olahraga", "Perawatan pribadi lainnya", "Furnitur & karpet", "Jasa pelayanan makanan & minuman", "Pengoperasian transportasi pribadi", "Koran, buku & perlengkapan sekolah", "Listrik & bahan bakar RT", "Pakaian", "Perawatan pribadi", "Rokok & tembakau", "Sewa & kontrak rumah", "Peralatan informasi & komunikasi", "Barang pecah belah", "Pendidikan lainnya", "Peralatan rumah tangga", "Jasa angkutan penumpang", "Obat & produk kesehatan", "Pemeliharaan rutin RT", "Pendidikan menengah", "Alas kaki", "Pemeliharaan & keamanan perumahan"],
          "datasets": [
            {
              "label": "Okt 2026",
              "data": [17.16, 8.45, 8.22, 5.35, 4.85, 3.31, 2.66, 2.6, 2.5, 2.46, 2.36, 1.7, 1.66, 1.53, 1.52, 1.45, 1.27, 1.27, 1.18, 1.01, 0.87, 0.86, 0.67, 0.43, 0.4, 0.24, 0.19, -0.08],
              "tone": "a"
            }
          ],
          "note": "Subkelompok bernilai 0,00 tidak ditampilkan."
        },
        {
          "id": "ch-08-017",
          "group": "Andil inflasi y-on-y per kelompok pengeluaran, November 2026 (persen poin)",
          "title": "Andil inflasi y-on-y per kelompok, November 2026",
          "unit": "persen poin",
          "decimals": 2,
          "kind": "hbar",
          "span": 2,
          "height": 330,
          "labels": ["Umum", "Makanan, minuman & tembakau", "Pakaian & alas kaki", "Perumahan, air, listrik & BBRT", "Perlengkapan & pemeliharaan RT", "Kesehatan", "Transportasi", "Informasi, komunikasi & jasa keuangan", "Rekreasi, olahraga & budaya", "Pendidikan", "Penyediaan makanan & minuman/restoran", "Perawatan pribadi & jasa lainnya"],
          "datasets": [
            {
              "label": "Andil y-on-y Nov 2026",
              "data": [3.47, 2.61, 0.1, 0.1, 0.07, 0.01, 0.25, 0.02, 0.03, 0.02, 0.14, 0.12],
              "tone": "a"
            }
          ],
          "note": "Andil (sumbangan) tiap kelompok terhadap inflasi y-on-y umum 3,47%, bukan tingkat inflasi kelompok. Sumber: BRS No. 16/12/7311."
        },
        {
          "id": "ch-08-015",
          "group": "Andil komoditas dominan, November 2026 (persen poin)",
          "title": "Andil y-on-y · pendorong & penahan",
          "unit": "persen poin",
          "decimals": 2,
          "kind": "hbar",
          "signed": true,
          "span": 2,
          "height": 400,
          "labels": ["Tomat", "Ikan Layang / Ikan Benggol", "Cabai Rawit", "Minyak Goreng", "Ikan Cakalang / Ikan Sisik", "Bayam", "Wortel", "Cabai Merah", "Sepeda Motor", "Kangkung", "Ikan Belanak", "Tahu Mentah", "Minyak Rambut", "Anggur", "Tempe", "Bawang Merah", "Beras", "Telur Ayam Ras"],
          "datasets": [
            {
              "label": "Andil y-on-y",
              "data": [0.33, 0.3, 0.23, 0.22, 0.14, 0.13, 0.11, 0.1, 0.09, 0.09, -0.01, -0.01, -0.01, -0.01, -0.01, -0.02, -0.02, -0.07],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-08-016",
          "group": "Andil komoditas dominan, November 2026 (persen poin)",
          "title": "Andil m-to-m · pendorong & penahan",
          "unit": "persen poin",
          "decimals": 2,
          "kind": "hbar",
          "signed": true,
          "span": 2,
          "height": 400,
          "labels": ["Tomat", "Bayam", "Kangkung", "Wortel", "Mie Kering Instan", "Sigaret Kretek Mesin (SKM)", "Kacang Panjang", "Telur Ayam Ras", "Bahan Bakar Rumah Tangga", "Daging Ayam Ras", "Beras", "Ikan Kembung / Gembung / Banyar", "Cabai Rawit", "Cabai Merah", "Ikan Cakalang / Ikan Sisik", "Ikan Bandeng / Ikan Bolu", "Emas Perhiasan"],
          "datasets": [
            {
              "label": "Andil m-to-m",
              "data": [0.08, 0.02, 0.02, 0.02, 0.02, 0.02, 0.02, -0.03, -0.04, -0.04, -0.04, -0.04, -0.05, -0.05, -0.06, -0.11, -0.13],
              "tone": "a"
            }
          ]
        }
      ],
      "templatePenjelasan": "Berdasarkan Survei Harga Konsumen (SHK) BPS, inflasi tahunan (y-on-y) Kabupaten Bone (diwakili pemantauan harga di Watampone) pada November 2026 sebesar 3,47% (dibandingkan November 2025 sebesar 2,63%). Sebagai catatan teknis penting: pada Januari 2024 terjadi perubahan tahun dasar IHK sehingga angka indeks tampak turun dari 115,77 (Des 2023) ke 104,35 (Jan 2024)—hal ini bukan deflasi ekstrem melainkan pergantian seri tahun dasar baru."
    },
    {
      "id": "makro-09",
      "nomor": "09",
      "judul": "Pariwisata",
      "color": "#D97706",
      "icon": "compass",
      "statusBadges": [
        {
          "label": "Kunjungan 2025 Tersedia",
          "tone": "green"
        },
        {
          "label": "TPK Hotel Berbintang 2025 Tidak Bisa Rilis",
          "tone": "red"
        }
      ],
      "kpiUtama": {
        "label": "Kunjungan Wisatawan (2025)",
        "nilai": "117.824",
        "pembanding": "48.767 (2020)"
      },
      "periodeRilis": "Bulanan / Tahunan (TPK Hotel) & Tahunan (Kunjungan Wisatawan)",
      "sumberSurvei": ["BPS — Survei Tingkat Penghunian Kamar Hotel (VHTS): menghasilkan TPK hotel berbintang/nonbintang/gabungan serta Rata-rata Lama Menginap Tamu (RLMT) asing dan domestik (data diperoleh dari tabel tim stat jasa 7311).", "Kompilasi Produk Administrasi — Dinas Pariwisata Kabupaten Bone: menghasilkan jumlah kunjungan wisatawan (lokal, domestik, mancanegara), juga dimuat dalam Publikasi Kabupaten Bone Dalam Angka 2026."],
      "indikator": ["Persentase Tingkat Penghunian Kamar (TPK) Hotel dan Akomodasi Lainnya (berbintang, nonbintang, gabungan).", "Rata-rata Lama Menginap (RLMT) Tamu Asing dan Tamu Domestik (hari).", "Jumlah Kunjungan Wisatawan (lokal, domestik, mancanegara)."],
      "catatanUmum": ["Sumber data pariwisata **terbagi dua**: data okupansi hotel (TPK & RLMT) berasal dari **Survei TPK Hotel (VHTS) BPS**, sedangkan data **jumlah kunjungan wisatawan** berasal dari **Dinas Pariwisata Kabupaten Bone** (dimuat pula di Kabupaten Bone Dalam Angka 2026)."],
      "infoGrafik": [
        {
          "grup": "Tabel 7.2 · Kunjungan wisatawan",
          "tabel": ["Tabel 7.2 — Jumlah Kunjungan Wisatawan di Kabupaten Bone, 2020–2025 (2025: 70.657 lokal, 47.105 domestik, 62 mancanegara; total 117.824)."],
          "catatan": ["Jika pengguna meminta data jumlah kunjungan wisatawan secara rinci/terbaru, arahkan juga ke rujukan **Dinas Pariwisata Kabupaten Bone**."]
        },
        {
          "grup": "Gambar 7.1 & Tabel 7.1 · Hotel & lama menginap",
          "tabel": ["Gambar 7.1 — Persentase Tingkat Penghunian Kamar Hotel dan Akomodasi Lainnya di Kabupaten Bone, 2020–2025.", "Tabel 7.1 — Rata-rata Lama Menginap Tamu Asing dan Tamu Domestik di Kabupaten Bone (hari), 2020–2025."],
          "catatan": ["Status data terbaru: **TPK hotel berbintang tahun 2025 berstatus \"tidak bisa rilis\"**."]
        }
      ],
      "charts": [
        {
          "id": "ch-09-001",
          "better": "up",
          "group": "Tabel 7.2 · Kunjungan wisatawan",
          "title": "Jumlah kunjungan wisatawan",
          "unit": "orang",
          "decimals": 0,
          "kind": "bar",
          "stacked": true,
          "span": 3,
          "spark": true,
          "valueLabels": "total",
          "totals": [48767, 54391, 45145, 58802, 83957, 117824],
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025"],
          "datasets": [
            {
              "label": "Lokal",
              "data": [29215, 32605, 27060, 35220, 62760, 70657],
              "tone": "a"
            },
            {
              "label": "Domestik",
              "data": [19476, 21737, 18040, 23480, 21168, 47105],
              "tone": "a2"
            },
            {
              "label": "Mancanegara",
              "data": [76, 49, 45, 102, 29, 62],
              "tone": "ink"
            }
          ]
        },
        {
          "id": "ch-09-002",
          "better": "up",
          "group": "Tabel 7.2 · Kunjungan wisatawan",
          "title": "Wisatawan mancanegara",
          "unit": "orang",
          "decimals": 0,
          "kind": "bar",
          "span": 1,
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025"],
          "datasets": [
            {
              "label": "Mancanegara",
              "data": [76, 49, 45, 102, 29, 62],
              "tone": "ink"
            }
          ]
        },
        {
          "id": "ch-09-003",
          "better": "up",
          "group": "Gambar 7.1 & Tabel 7.1 · Hotel & lama menginap",
          "title": "Tingkat penghunian kamar (TPK)",
          "unit": "%",
          "decimals": 2,
          "kind": "line",
          "span": 2,
          "labels": ["2021", "2022", "2023", "2024", "2025"],
          "datasets": [
            {
              "label": "Hotel berbintang",
              "data": [16.69, 28.39, 30.59, 28.53, null],
              "tone": "a"
            },
            {
              "label": "Hotel non bintang",
              "data": [13.13, 26.69, 23.5, 21.21, 20.77],
              "tone": "a2"
            },
            {
              "label": "Gabungan",
              "data": [null, null, null, null, 23.59],
              "tone": "ink"
            }
          ],
          "note": "2025: hotel berbintang tidak bisa rilis; gabungan hanya tersedia 2025."
        },
        {
          "id": "ch-09-004",
          "group": "Gambar 7.1 & Tabel 7.1 · Hotel & lama menginap",
          "title": "Rata-rata lama menginap",
          "unit": "hari",
          "decimals": 2,
          "kind": "bar",
          "span": 2,
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025"],
          "datasets": [
            {
              "label": "Tamu asing",
              "data": [2, null, null, 1, 1.14, 1],
              "tone": "a"
            },
            {
              "label": "Tamu domestik",
              "data": [1.12, 1.43, 1.06, 1.03, 1.14, 1.1],
              "tone": "a2"
            }
          ],
          "note": "Tanda - berarti tidak ada tamu asing tercatat di survei hotel pada 2021 dan 2022, jadi tidak digambar."
        }
      ],
      "templatePenjelasan": "Jumlah kunjungan wisatawan di Kabupaten Bone tahun 2025 tercatat sebanyak 117.824 kunjungan (70.657 lokal, 47.105 domestik, dan 62 mancanegara; meningkat dari 48.767 kunjungan pada 2020), bersumber dari Dinas Pariwisata Kabupaten Bone yang turut dimuat di Publikasi Kabupaten Bone Dalam Angka 2026. Sementara itu, data Tingkat Penghunian Kamar (TPK) hotel dan Rata-rata Lama Menginap Tamu (RLMT) bersumber dari Survei TPK Hotel (VHTS) BPS, dengan catatan khusus bahwa TPK hotel berbintang tahun 2025 berstatus tidak bisa rilis."
    },
    {
      "id": "makro-10",
      "nomor": "10",
      "judul": "Produksi Padi & Lahan Pertanian",
      "color": "#65A30D",
      "icon": "leaf",
      "statusBadges": [
        {
          "label": "KSA & Ubinan · Publik",
          "tone": "green"
        },
        {
          "label": "2026* Angka Sementara",
          "tone": "amber"
        }
      ],
      "kpiUtama": {
        "label": "Produksi Padi (2026*)",
        "nilai": "745.475 ton GKG",
        "pembanding": "771.449 ton GKG (2020)"
      },
      "periodeRilis": "Bulanan / Tahunan (Angka Sementara)",
      "sumberSurvei": ["Survei Kerangka Sampel Area (KSA) BPS untuk luas panen padi.", "Survei Ubinan BPS untuk produktivitas padi (dipadukan dengan KSA menghasilkan produksi padi dalam ton GKG dan konversi beras).", "Luas Lahan Baku Sawah (LBS) umumnya bersumber dari penetapan Kementerian ATR/BPN bersama instansi terkait."],
      "indikator": ["Luas Lahan Baku Sawah (hektare).", "Luas Panen Padi (hektare).", "Produksi Padi (ton Gabah Kering Giling / GKG).", "Produksi Beras (ton beras)."],
      "catatanUmum": ["Jelaskan perbedaan tiga sumber data pertanian padi: **luas panen** dari **KSA**, **produktivitas** dari **Survei Ubinan** (yang dikalikan untuk memperoleh produksi GKG dan dikonversi ke beras), sedangkan **Luas Lahan Baku Sawah (LBS)** bersumber dari penetapan **Kementerian ATR/BPN** bersama instansi terkait."],
      "infoGrafik": [
        {
          "grup": "Luas lahan baku sawah, luas panen & produksi",
          "tabel": ["Luas Lahan Baku Sawah Kabupaten Bone (Hektare).", "Luas Panen Padi, Produksi Padi dan Produksi Beras Kabupaten Bone (2020–2026*; 2026* = angka sementara)."],
          "catatan": ["Perhatikan tanda **`*`** pada angka tahun **2026** (luas panen **153.648 ha**, produksi padi **745.475 ton GKG**, produksi beras **427.780 ton**) yang menandakan status **angka sementara**."]
        }
      ],
      "charts": [
        {
          "id": "ch-10-001",
          "better": "up",
          "group": "Luas lahan baku sawah, luas panen & produksi",
          "title": "Produksi padi",
          "unit": "ton GKG",
          "decimals": 0,
          "kind": "bar",
          "span": 2,
          "spark": true,
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025", "2026*"],
          "datasets": [
            {
              "label": "Produksi padi",
              "data": [771449, 808285, 915980, 847495, 754643, 893811, 745475],
              "tone": "a"
            }
          ]
        },
        {
          "id": "ch-10-002",
          "better": "up",
          "group": "Luas lahan baku sawah, luas panen & produksi",
          "title": "Produksi beras",
          "unit": "ton",
          "decimals": 0,
          "kind": "bar",
          "span": 2,
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025", "2026*"],
          "datasets": [
            {
              "label": "Produksi beras",
              "data": [442685, 463823, 525622, 486323, 433041, 512901, 427780],
              "tone": "a2"
            }
          ],
          "note": "Seluruh seri memakai faktor konversi gabah ke beras terbaru (publikasi Luas Panen dan Produksi Padi 2026); angka 2020–2024 dihitung ulang dari produksi GKG."
        },
        {
          "id": "ch-10-003",
          "better": "up",
          "group": "Luas lahan baku sawah, luas panen & produksi",
          "title": "Luas panen padi",
          "unit": "hektare",
          "decimals": 0,
          "kind": "bar",
          "span": 2,
          "labels": ["2020", "2021", "2022", "2023", "2024", "2025", "2026*"],
          "datasets": [
            {
              "label": "Luas panen",
              "data": [164096, 165260, 186093, 170329, 157900, 183673, 153648],
              "tone": "ink"
            }
          ]
        },
        {
          "id": "ch-10-004",
          "better": "up",
          "group": "Luas lahan baku sawah, luas panen & produksi",
          "title": "Luas lahan baku sawah",
          "unit": "hektare",
          "decimals": 0,
          "kind": "tile",
          "span": 2,
          "labels": ["2019", "2024"],
          "datasets": [
            {
              "label": "Lahan baku sawah",
              "data": [105154, 119278],
              "tone": "a"
            }
          ]
        }
      ],
      "templatePenjelasan": "Produksi padi Kabupaten Bone tahun 2026* tercatat sebesar 745.475 ton GKG dengan luas panen 153.648 hektare dan produksi beras 427.780 ton (pembanding 2020: produksi padi 771.449 ton GKG, luas panen 164.096 ha), dengan catatan tanda (*) menandakan angka sementara. Data ini dihasilkan BPS melalui perpaduan Survei Kerangka Sampel Area (KSA) untuk luas panen dan Survei Ubinan untuk produktivitas, sedangkan data Luas Lahan Baku Sawah (LBS) bersumber dari penetapan Kementerian ATR/BPN bersama instansi terkait."
    }
  ]
};
