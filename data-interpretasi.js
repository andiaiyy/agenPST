// Interpretasi per grafik Indikator Makro: arti (definisi), tafsir (interpretasi), src (kode sumber).
window.PST_MAKRO_TAFSIR = {
  sumber: {
    DATA: "Angka pada grafik ini (diolah)",
    KONSEP: "Konsep dan definisi BPS",
    SD: "Statistik Daerah Kabupaten Bone 2026, BPS Kabupaten Bone",
    IPM: "BRS No. 15/11/7311, Indeks Pembangunan Manusia Kabupaten Bone 2026 (23 November 2026)",
    PDRB: "BRS No. 04/03/7311, Pertumbuhan Ekonomi Kabupaten Bone 2025 (5 Maret 2026)",
    TW3: "BRS No. 17/12/7311, Pertumbuhan Ekonomi Kabupaten Bone Triwulan III-2026 (7 Desember 2026)",
    TPT: "BRS No. 18/12/7311, Keadaan Ketenagakerjaan Kabupaten Bone Agustus 2026 (15 Desember 2026)",
    INF: "BRS Perkembangan Indeks Harga Konsumen Watampone Oktober 2026 (2 November 2026)",
    PADI: "Luas Panen dan Produksi Padi di Kabupaten Bone 2026 (Angka Sementara), BPS Kabupaten Bone",
    BDA: "Kabupaten Bone Dalam Angka 2026, BPS Kabupaten Bone",
    IMSE25: "Indikator Makro Sosial Ekonomi Kabupaten Bone 2025, BPS Kabupaten Bone",
    PDRBLU: "PDRB Kabupaten Bone Menurut Lapangan Usaha 2021–2025, BPS Kabupaten Bone",
    PDRBP: "PDRB Kabupaten Bone Menurut Pengeluaran 2021–2025, BPS Kabupaten Bone",
    INF25: "Inflasi Watampone 2025, BPS Kabupaten Bone",
    INF11: "BRS No. 16/12/7311, Perkembangan Indeks Harga Konsumen Watampone November 2026 (1 Desember 2026)",
    IDG: "Tabel Indeks Pemberdayaan Gender (IDG) menurut kabupaten/kota, BPS Provinsi Sulawesi Selatan"
  },
  // Halaman resmi tiap rujukan (BRS dan publikasi di bonekab.bps.go.id); DATA tidak bertautan
  tautan: {
    KONSEP: "https://sirusa.web.bps.go.id/metadata/",
    SD: "https://bonekab.bps.go.id/id/publication/2026/12/21/0635d3e05c29b35c241368de/statistik-daerah-kabupaten-bone-2026.html",
    IPM: "https://bonekab.bps.go.id/id/pressrelease/2026/11/23/184749/indeks-pembangunan-manusia--ipm--kabupaten-bone-tahun-2026-mencapai-72-60.html",
    PDRB: "https://bonekab.bps.go.id/id/pressrelease/2026/03/05/177546/pertumbuhan-ekonomi-kabupaten-bone-tahun-2025-mencapai-6-03-persen.html",
    TW3: "https://bonekab.bps.go.id/id/pressrelease/2026/12/07/191011/pertumbuhan-ekonomi-kabupaten-bone-triwulan-iii-2026-mencapai-5-23-persen--y-on-y-.html",
    TPT: "https://bonekab.bps.go.id/id/pressrelease/2026/12/15/191331/agustus-2026--tingkat-pengangguran-terbuka--tpt--kabupaten-bone-sebesar-2-40-persen.html",
    INF: "https://bonekab.bps.go.id/id/pressrelease/2026/11/02/173708/pada-oktober-2026-terjadi-inflasi-year-on-year--y-on-y--watampone-sebesar-3-63--persen-dengan-indeks-harga-konsumen--ihk--sebesar-111-98.html",
    PADI: "https://bonekab.bps.go.id/id/publication/2026/12/21/bf3af2bcec4362378a470bdf/luas-panen-dan-produksi-padi-kabupaten-bone-2026--angka-sementara-.html",
    BDA: "https://bonekab.bps.go.id/id/publication/2026/02/27/1a2fc40956ffc9670e1b4534/kabupaten-bone-dalam-angka-2026.html",
    IMSE25: "https://bonekab.bps.go.id/id/publication/2026/09/25/345318b921561e79b6d1f085/indikator-makro-sosial-ekonomi-kabupaten-bone-2025.html",
    PDRBLU: "https://bonekab.bps.go.id/id/publication/2026/04/06/dae092fbac7a3c59cf05cc62/produk-domestik-regional-bruto-kabupaten-bone-menurut-lapangan-usaha-2021-2025.html",
    PDRBP: "https://bonekab.bps.go.id/id/publication/2026/04/30/113ebeca88e3ca88f68237ca/produk-domestik-regional-bruto-kabupaten-bone-menurut-pengeluaran-2021-2025.html",
    INF25: "https://bonekab.bps.go.id/id/publication/2026/06/02/6a0baeec2c8f1e47b82f560f/inflasi-watampone-2025.html",
    INF11: "https://bonekab.bps.go.id/id/pressrelease/2026/12/01/173886/pada-november-2026-terjadi-inflasi-year-on-year--y-on-y--watampone-sebesar-3-47--persen-dengan-indeks-harga-konsumen--ihk--sebesar-111-51.html",
    IDG: "https://sulsel.bps.go.id/id/statistics-table/2/MTY4MCMy/indeks-pemberdayaan-gender--idg-.html"
  },
  charts: {
    // 01 Kependudukan
    "ch-01-001": {
      arti: "Banyaknya penduduk yang tinggal di Kabupaten Bone, dalam ribu jiwa (2020 hasil SP2020, 2021 ke atas hasil proyeksi).",
      tafsir: "Penduduk Bone bertambah dari 801,78 ribu (2020) menjadi 844,02 ribu jiwa (2026), naik sekitar 42 ribu jiwa atau 5,3% dalam enam tahun. Bone adalah daerah berpenduduk terbanyak kedua di Sulawesi Selatan setelah Kota Makassar, sekitar 8,8% penduduk provinsi (2025).",
      src: ["DATA", "SD"]
    },
    "ch-01-002": {
      arti: "Rata-rata persentase pertambahan penduduk per tahun.",
      tafsir: "Laju pada grafik adalah rata-rata pertumbuhan per tahun sejak SP2020 (September 2020), sehingga tampak turun dari 1,19% (2021) menjadi 0,86% (2026). Dihitung dari tahun ke tahun, pertumbuhan penduduk hampir datar: 0,89% (2021) sampai 0,83% (2026), atau bertambah sekitar 7 ribu jiwa per tahun. Pada 2024–2025 penduduk Bone tumbuh 0,84%, lebih lambat dari Sulawesi Selatan (1,05%).",
      src: ["DATA", "IMSE25", "BDA"]
    },
    "ch-01-003": {
      arti: "Jumlah penduduk per kilometer persegi luas wilayah (luas Bone 4.559 km²).",
      tafsir: "Kepadatan naik dari 176 menjadi 185 jiwa/km² (2020–2026) karena penduduk bertambah sementara luas wilayah tetap. Antarkecamatan bedanya sangat jauh: Tanete Riattang paling padat (2.252 jiwa/km²), sedangkan Bontocani paling jarang (39 jiwa/km²) pada 2025.",
      src: ["DATA", "SD", "BDA"]
    },
    "ch-01-004": {
      arti: "Banyaknya penduduk laki-laki untuk setiap 100 penduduk perempuan.",
      tafsir: "Nilai 96,20 (2026) berarti ada sekitar 96 laki-laki untuk setiap 100 perempuan. Rasio naik perlahan dari 95,51 (2020), sehingga selisih jumlah perempuan dan laki-laki menyempit dari 18,4 ribu menjadi 16,3 ribu jiwa. Menurut umur (2025), laki-laki lebih banyak pada usia 20–34 tahun (rasio 104,2), sedangkan pada usia 65 tahun ke atas perempuan jauh lebih banyak (rasio 72,9).",
      src: ["DATA", "IMSE25"]
    },
    "ch-01-005": {
      arti: "Perbandingan penduduk usia nonproduktif (0–14 dan 65 tahun ke atas) terhadap penduduk usia produktif (15–64 tahun), per 100 orang.",
      tafsir: "Nilai 45,88 (2026) berarti setiap 100 penduduk usia produktif menanggung sekitar 46 penduduk nonproduktif. Rasio sempat turun sampai 45,49 (2024), lalu naik lagi karena penduduk lansia bertambah cepat (67,57 ribu pada 2020 menjadi 81,52 ribu pada 2026), sementara jumlah anak relatif tetap.",
      src: ["DATA"]
    },
    "ch-01-006": {
      arti: "Sebaran penduduk 2026 menurut kelompok umur lima tahunan dan jenis kelamin.",
      tafsir: "Kelompok terbesar adalah usia 20–24 tahun (72,08 ribu), disusul 25–29 tahun (70,61 ribu). Sekitar 68,6% penduduk berada di usia produktif, peluang bonus demografi bila tersedia cukup lapangan kerja, sementara bagian puncak yang makin lebar menandakan penduduk mulai menua.",
      src: ["DATA"]
    },
    "ch-01-007": {
      arti: "Jumlah penduduk (laki-laki ditambah perempuan) per kelompok umur, 2026.",
      tafsir: "Usia 20–24 tahun paling banyak (72,08 ribu), yaitu usia masuk dunia kerja atau pendidikan tinggi. Penduduk berumur 60 tahun ke atas sudah mencapai sekitar 119 ribu jiwa, kelompok yang membutuhkan layanan kesehatan dan perlindungan sosial.",
      src: ["DATA"]
    },
    "ch-01-008": {
      arti: "Jumlah penduduk laki-laki dan perempuan per tahun.",
      tafsir: "Perempuan selalu lebih banyak: 430,16 ribu berbanding 413,86 ribu laki-laki (2026). Sejak 2020 penduduk laki-laki tumbuh sedikit lebih cepat (5,7%) dibanding perempuan (4,9%).",
      src: ["DATA"]
    },
    "ch-01-009": {
      arti: "Penduduk menurut kelompok umur besar: anak (0–14), usia produktif (15–64), dan lansia (65+).",
      tafsir: "Usia produktif bertambah dari 549,24 ribu menjadi 578,59 ribu, lansia dari 67,57 ribu menjadi 81,52 ribu (naik 20,6%), sedangkan anak-anak stabil di kisaran 182–185 ribu. Lansia adalah kelompok yang tumbuh paling cepat; pada 2025 penduduk berumur 60 tahun ke atas sudah 13,85% dari total penduduk.",
      src: ["DATA", "IMSE25"]
    },

    // 02 Kemiskinan & Ketimpangan
    "ch-02-001": {
      arti: "Persentase penduduk yang rata-rata pengeluaran per kapita per bulannya di bawah garis kemiskinan (P0, Susenas Maret).",
      tafsir: "Persentase penduduk miskin turun dari 10,68% (2020) menjadi 8,99% (2026), terendah dalam periode ini. Penurunan terbesar terjadi pada 2024 (turun 0,95 poin); setelah itu melambat, hanya turun 0,14 poin pada 2026. Pada 2025 persentase penduduk miskin Bone (9,13%) masih di atas Sulawesi Selatan (7,60%), tertinggi ke-9 dari 24 kabupaten/kota.",
      src: ["DATA", "KONSEP", "BDA"]
    },
    "ch-02-002": {
      arti: "Banyaknya penduduk dengan pengeluaran per kapita di bawah garis kemiskinan.",
      tafsir: "Jumlah penduduk miskin berkurang sekitar 12,6 ribu jiwa, dari 81,33 ribu (2020) menjadi 68,75 ribu (2026). Karena penduduk Bone besar, jumlah absolutnya tetap tinggi: pada 2025 Bone tercatat sebagai daerah dengan penduduk miskin terbanyak kedua di Sulawesi Selatan (69,73 ribu) setelah Kota Makassar.",
      src: ["DATA", "SD"]
    },
    "ch-02-003": {
      arti: "Batas pengeluaran minimum per kapita per bulan untuk memenuhi kebutuhan dasar makanan dan bukan makanan; penduduk di bawahnya tergolong miskin.",
      tafsir: "Garis kemiskinan naik dari Rp345.009 (2020) menjadi Rp514.449 (2026). Lonjakan terbesar terjadi pada 2026, naik 13,7% dari Rp452.560, jauh di atas inflasi umum Watampone (4,70% y-on-y Maret 2026). Artinya biaya kebutuhan dasar naik tajam, sehingga rumah tangga di sekitar garis kemiskinan makin rentan.",
      src: ["DATA", "KONSEP"]
    },
    "ch-02-004": {
      arti: "Rata-rata jarak pengeluaran penduduk miskin terhadap garis kemiskinan (P1); makin tinggi, makin jauh penduduk miskin dari garis kemiskinan.",
      tafsir: "P1 turun terus sampai 1,08 (2025), tetapi naik menjadi 1,31 pada 2026. Jadi meskipun jumlah penduduk miskin berkurang, mereka yang masih miskin justru makin jauh di bawah garis kemiskinan, kemungkinan terkait naiknya garis kemiskinan sebesar 13,7% pada tahun yang sama.",
      src: ["DATA", "KONSEP"]
    },
    "ch-02-005": {
      arti: "Gambaran ketimpangan pengeluaran di antara sesama penduduk miskin (P2); makin tinggi, makin timpang.",
      tafsir: "P2 naik dari 0,21 (2025) menjadi 0,31 (2026), searah dengan P1. Ketimpangan di antara penduduk miskin melebar, sehingga program penanggulangan kemiskinan perlu lebih menyasar kelompok yang paling miskin.",
      src: ["DATA", "KONSEP"]
    },
    "ch-02-006": {
      arti: "Ukuran ketimpangan pengeluaran penduduk, dari 0 (merata sempurna) sampai 1 (timpang sempurna).",
      tafsir: "Gini Ratio turun dari 0,404 (2020) menjadi 0,367 (2026), terendah dalam periode ini dan tergolong ketimpangan sedang. Pemerataan pengeluaran membaik secara umum, tetapi kelompok termiskin tertinggal (lihat P1 dan P2 yang naik pada 2026).",
      src: ["DATA", "KONSEP"]
    },

    // 03 Ketenagakerjaan
    "ch-03-001": {
      arti: "Persentase pengangguran terhadap angkatan kerja (Sakernas Agustus).",
      tafsir: "TPT Agustus 2026 sebesar 2,40%, turun 0,35 poin dari 2025; dari setiap 100 angkatan kerja sekitar 2 orang menganggur (10,29 ribu orang). Menurut BRS, TPT laki-laki turun menjadi 2,16% (−1,24 poin), sedangkan TPT perempuan naik menjadi 2,80% (+1,13 poin), sehingga TPT perempuan kembali lebih tinggi dari laki-laki seperti pada 2021–2024.",
      src: ["TPT", "DATA"]
    },
    "ch-03-002": {
      arti: "Persentase angkatan kerja (bekerja dan pengangguran) terhadap penduduk usia kerja 15 tahun ke atas.",
      tafsir: "TPAK Agustus 2026 sebesar 64,76%, naik 0,30 poin. Kesenjangan gender sangat lebar: TPAK laki-laki 83,16% berbanding perempuan 47,38% (BRS Agustus 2026), karena sebagian besar perempuan di luar angkatan kerja berkegiatan mengurus rumah tangga.",
      src: ["TPT", "DATA"]
    },
    "ch-03-003": {
      arti: "Penduduk usia kerja yang bekerja, punya pekerjaan tetapi sementara tidak bekerja, atau menganggur.",
      tafsir: "Angkatan kerja 2025 berjumlah 422,53 ribu orang dan naik menjadi 428,29 ribu pada Agustus 2026. Sekitar 62% angkatan kerja adalah laki-laki; angkatan kerja perempuan relatif tidak bertambah, berkisar 147–165 ribu sejak 2020.",
      src: ["DATA", "TPT"]
    },
    "ch-03-004": {
      arti: "Penduduk yang dalam seminggu terakhir bekerja paling sedikit 1 jam berturut-turut untuk memperoleh pendapatan.",
      tafsir: "Penduduk bekerja 410,89 ribu orang (2025) dan naik menjadi 418,00 ribu pada Agustus 2026 (bertambah 7,1 ribu). Pada 2024–2025 pekerja laki-laki tidak bertambah (sekitar 255 ribu), sedangkan pekerja perempuan bertambah 3,5 ribu.",
      src: ["DATA", "TPT"]
    },
    "ch-03-005": {
      arti: "Angkatan kerja yang tidak bekerja tetapi sedang mencari pekerjaan, mempersiapkan usaha, putus asa, atau sudah diterima kerja tetapi belum mulai.",
      tafsir: "Pengangguran 2025 sebanyak 11,64 ribu orang; pengangguran laki-laki melonjak dari 4,30 ribu (2024) menjadi 8,98 ribu, sementara perempuan turun menjadi 2,66 ribu. Pada Agustus 2026 jumlah pengangguran turun menjadi 10,29 ribu orang.",
      src: ["DATA", "TPT"]
    },
    "ch-03-006": {
      arti: "Penduduk usia kerja (15 tahun ke atas), dasar perhitungan TPAK.",
      tafsir: "Penduduk usia kerja 655,51 ribu (2025) dan 661,40 ribu (Agustus 2026). Lonjakan dari 588 ribu (2022) menjadi 642 ribu (2023) jauh lebih besar dari pertambahan penduduk biasa, sehingga perbandingan sebelum dan sesudah 2023 perlu hati-hati.",
      src: ["DATA", "TPT"]
    },
    "ch-03-007": {
      arti: "Penduduk usia kerja yang tidak bekerja dan tidak mencari kerja, yaitu bersekolah, mengurus rumah tangga, atau kegiatan lain.",
      tafsir: "Bukan angkatan kerja 2025 berjumlah 232,97 ribu orang, dan 77% di antaranya perempuan (178,90 ribu). Pola ini yang membuat TPAK perempuan rendah. Pada Agustus 2026 jumlahnya 233,11 ribu.",
      src: ["DATA", "TPT"]
    },
    "ch-03-008": {
      arti: "Penduduk bukan angkatan kerja yang kegiatan utamanya bersekolah.",
      tafsir: "Berjumlah 47,58 ribu orang (2025), turun dari 56,27 ribu (2024). Perempuan yang masih bersekolah lebih banyak daripada laki-laki, sejalan dengan lebih banyaknya pekerja perempuan lulusan perguruan tinggi.",
      src: ["DATA"]
    },
    "ch-03-009": {
      arti: "Penduduk bukan angkatan kerja yang kegiatan utamanya mengurus rumah tangga.",
      tafsir: "Berjumlah 146,81 ribu orang (2025) dan 95% di antaranya perempuan (139,45 ribu). Ini kelompok terbesar di luar angkatan kerja sekaligus potensi tenaga kerja perempuan yang belum terserap.",
      src: ["DATA"]
    },
    "ch-03-010": {
      arti: "Penduduk bukan angkatan kerja dengan kegiatan selain sekolah dan mengurus rumah tangga (misalnya pensiun, lanjut usia, atau keterbatasan fisik).",
      tafsir: "Berjumlah 38,58 ribu orang (2025), didominasi laki-laki (25,26 ribu), dan terus naik dari 23,55 ribu (2020), searah dengan bertambahnya penduduk lansia.",
      src: ["DATA"]
    },
    "ch-03-011": {
      arti: "Penduduk bekerja dengan pendidikan tertinggi SD ke bawah (tidak sekolah, tidak/belum tamat SD, dan tamat SD).",
      tafsir: "Sebanyak 184,56 ribu pekerja (44,9%) berpendidikan SD ke bawah pada 2025, kelompok pendidikan terbesar. Hal ini sejalan dengan dominasi sektor pertanian dan menjadi tantangan bagi peningkatan produktivitas tenaga kerja.",
      src: ["DATA", "SD"]
    },
    "ch-03-012": {
      arti: "Penduduk bekerja dengan pendidikan tertinggi tamat SMP.",
      tafsir: "Berjumlah 48,75 ribu pekerja (11,9%) pada 2025 dan relatif tidak berubah sejak 2020.",
      src: ["DATA"]
    },
    "ch-03-013": {
      arti: "Penduduk bekerja dengan pendidikan tertinggi tamat SMA/sederajat.",
      tafsir: "Berjumlah 112,26 ribu pekerja (27,3%) pada 2025, dua kali lipat dari 2020 (55,64 ribu), kelompok yang tumbuh paling cepat. Pertambahannya didominasi laki-laki (84,55 ribu).",
      src: ["DATA"]
    },
    "ch-03-014": {
      arti: "Penduduk bekerja dengan pendidikan tertinggi perguruan tinggi (diploma ke atas).",
      tafsir: "Berjumlah 65,33 ribu pekerja (15,9%) pada 2025, naik dari 41,05 ribu (2020). Pekerja perempuan lulusan perguruan tinggi lebih banyak (37,40 ribu) daripada laki-laki (27,92 ribu), artinya pekerja perempuan rata-rata lebih berpendidikan.",
      src: ["DATA"]
    },
    "ch-03-015": {
      arti: "Penduduk bekerja di lapangan usaha pertanian, kehutanan, dan perikanan.",
      tafsir: "Berjumlah 190,95 ribu orang (46,5% pekerja) pada 2025, turun dari 209,07 ribu (2024). Pada Agustus 2026 naik lagi menjadi 197,50 ribu (47,25%). Pertanian tetap penyerap tenaga kerja terbesar, sejalan dengan porsinya 49,30% dalam PDRB.",
      src: ["DATA", "TPT", "PDRB"]
    },
    "ch-03-016": {
      arti: "Penduduk bekerja di sektor jasa (perdagangan, transportasi, akomodasi, pendidikan, pemerintahan, dan jasa lainnya).",
      tafsir: "Berjumlah 173,63 ribu orang (42,3%) pada 2025, naik pesat dari 108,26 ribu (2020), terutama pekerja laki-laki (41,24 ribu menjadi 93,90 ribu). Pada Agustus 2026 porsinya 42,62%.",
      src: ["DATA", "TPT"]
    },
    "ch-03-017": {
      arti: "Penduduk bekerja di sektor manufaktur (industri pengolahan dan sektor sekunder lain).",
      tafsir: "Berjumlah 46,32 ribu orang (11,3%) pada 2025, naik dari 38,26 ribu (2020). Pada Agustus 2026 porsinya 10,14%, menandakan industri belum menjadi penyerap tenaga kerja utama.",
      src: ["DATA", "TPT"]
    },
    "ch-03-018": {
      arti: "Penduduk bekerja tahun 2025 menurut tiga lapangan pekerjaan utama.",
      tafsir: "Pertanian 46,5%, jasa 42,3%, dan manufaktur 11,3%. Porsi jasa terus mendekati pertanian, tanda peralihan bertahap. BRS Agustus 2026 mencatat 47,25% / 42,62% / 10,14%, tetapi BRS sudah memakai KBLI 2025 sehingga perbandingan antartahun per sektor perlu hati-hati.",
      src: ["DATA", "TPT"]
    },
    "ch-03-019": {
      arti: "Penduduk bekerja dengan status berusaha sendiri tanpa dibantu orang lain.",
      tafsir: "Berjumlah 96,92 ribu orang (2025), turun dari 117,33 ribu (2024) setelah naik terus sejak 2022.",
      src: ["DATA"]
    },
    "ch-03-020": {
      arti: "Penduduk yang berusaha dibantu buruh tidak tetap atau pekerja tidak dibayar (umumnya petani yang dibantu anggota keluarga atau buruh lepas).",
      tafsir: "Berjumlah 73,47 ribu orang (2025) dan terus turun dari 94,34 ribu (2020), seiring berkurangnya pekerja pertanian.",
      src: ["DATA"]
    },
    "ch-03-021": {
      arti: "Penduduk yang berusaha dibantu buruh tetap atau buruh dibayar (pemberi kerja).",
      tafsir: "Berjumlah 12,52 ribu orang (3,0% pekerja) pada 2025 dan turun menjadi 7,57 ribu (1,81%) pada Agustus 2026. Jumlah pemberi kerja yang kecil menunjukkan usaha di Bone mayoritas berskala mikro.",
      src: ["DATA", "TPT"]
    },
    "ch-03-022": {
      arti: "Penduduk yang bekerja pada orang lain atau instansi dengan menerima upah atau gaji tetap.",
      tafsir: "Berjumlah 131,17 ribu orang (31,9%) pada 2025, naik tajam dari 106,68 ribu (2024). BRS Agustus 2026 mencatat porsinya naik lagi menjadi 37,21% (155,54 ribu orang, +5,29 poin), sehingga pekerja formal meningkat dari 28,42% (2024) menjadi 39,02% (+4,05 poin dalam setahun). Buruh bertambah 24,37 ribu orang, jauh lebih banyak dari tambahan seluruh penduduk bekerja (7,11 ribu), sementara pekerja bebas berkurang 11,86 ribu dan pemberi kerja dengan buruh tetap berkurang 4,95 ribu; jadi kenaikan ini lebih banyak berasal dari pergeseran status daripada lapangan kerja baru. BRS tidak menyebut penyebabnya; porsi pekerja di sektor jasa ikut naik dari 36,97% (2024) menjadi 42,62% (2026).",
      src: ["DATA", "TPT"]
    },
    "ch-03-023": {
      arti: "Penduduk yang bekerja pada orang lain tanpa majikan tetap dengan upah harian atau borongan (pertanian maupun nonpertanian).",
      tafsir: "Berjumlah 28,11 ribu orang (2025), melonjak dari 18,33 ribu (2024). Pada Agustus 2026 turun menjadi 16,25 ribu orang (3,89%, −2,95 poin), sejalan dengan bertambahnya buruh/karyawan.",
      src: ["DATA", "TPT"]
    },
    "ch-03-024": {
      arti: "Anggota keluarga yang membantu usaha rumah tangga tanpa menerima upah.",
      tafsir: "Berjumlah 68,70 ribu orang (2025), dan 63% di antaranya perempuan (43,59 ribu). Banyak perempuan bekerja sebagai pekerja keluarga, terutama di usaha tani keluarga. Bersama pekerja bebas dan berusaha sendiri, kelompok ini membentuk pekerja informal yang masih 60,98% (Agustus 2026).",
      src: ["DATA", "TPT"]
    },

    // 04 Pembangunan Manusia & Gender
    "ch-04-001": {
      arti: "Indeks gabungan capaian pembangunan manusia dari tiga dimensi: umur panjang dan hidup sehat, pengetahuan, dan standar hidup layak.",
      tafsir: "IPM 2026 sebesar 72,60, naik 0,97 poin dan masuk kategori tinggi (70–80). Pertumbuhannya tertinggi se-Sulawesi Selatan, tetapi levelnya masih di bawah IPM provinsi (76,66): Bone tetap di peringkat 23 dari 24 kabupaten/kota, hanya di atas Jeneponto (71,12). Selisih dengan Sulawesi Selatan menyempit dari 4,29 poin (2025) menjadi 4,06 poin (2026).",
      src: ["IPM", "SD"]
    },
    "ch-04-002": {
      arti: "Persentase kenaikan IPM dibanding tahun sebelumnya.",
      tafsir: "Pertumbuhan IPM 2026 sebesar 1,35%, tertinggi dalam periode ini dan tertinggi dari 24 kabupaten/kota di Sulawesi Selatan; rata-rata 2022–2026 sebesar 1,08% per tahun. Laju ini lebih cepat dari Sulawesi Selatan (0,97%), artinya Bone sedang mengejar ketertinggalan.",
      src: ["IPM", "DATA"]
    },
    "ch-04-003": {
      arti: "Perkiraan rata-rata lama hidup (tahun) bayi yang lahir pada tahun tersebut.",
      tafsir: "UHH 2026 mencapai 74,09 tahun, naik 0,25 tahun. Sejak 2020 (72,39) bertambah 1,70 tahun, mencerminkan perbaikan kesehatan yang konsisten. Ini komponen IPM yang paling dekat dengan provinsi: hanya 0,28 tahun di bawah Sulawesi Selatan (74,37), peringkat 17 dari 24 kabupaten/kota.",
      src: ["IPM", "DATA"]
    },
    "ch-04-004": {
      arti: "Lama sekolah (tahun) yang diharapkan akan dirasakan anak usia 7 tahun di masa mendatang.",
      tafsir: "HLS 2026 sebesar 13,04 tahun (naik 0,01), setara tamat SMA ditambah sekitar satu tahun. Angka ini di bawah Sulawesi Selatan (13,57 tahun), peringkat 20 dari 24 kabupaten/kota. Kenaikannya paling lambat di antara komponen IPM, sekitar 0,01 tahun per tahun sejak 2021.",
      src: ["IPM", "DATA"]
    },
    "ch-04-005": {
      arti: "Rata-rata jumlah tahun pendidikan formal yang telah dijalani penduduk berumur 25 tahun ke atas.",
      tafsir: "RLS 2026 sebesar 7,95 tahun, naik 0,25 tahun (tumbuh 3,25%, komponen IPM dengan pertumbuhan tertinggi). Meski begitu, rata-rata penduduk dewasa baru bersekolah sampai kelas 8 (kelas 2 SMP). RLS adalah komponen yang paling tertinggal dari provinsi: 1,24 tahun di bawah Sulawesi Selatan (9,19 tahun), peringkat 21 dari 24 kabupaten/kota.",
      src: ["IPM"]
    },
    "ch-04-006": {
      arti: "Pengeluaran riil per kapita per tahun yang disesuaikan dengan paritas daya beli, dalam ribu rupiah.",
      tafsir: "Pengeluaran per kapita 2026 sebesar Rp11,09 juta per tahun, naik Rp556 ribu (5,28%). Bersama RLS, komponen ini menjadi pendorong utama kenaikan IPM 2026, tetapi juga yang tertinggal jauh dari provinsi: baru 83% dari Sulawesi Selatan (Rp13,29 juta), peringkat 21 dari 24 kabupaten/kota.",
      src: ["IPM"]
    },
    "ch-04-007": {
      arti: "Perbandingan IPM perempuan terhadap IPM laki-laki (dikali 100); nilai 100 berarti setara.",
      tafsir: "IPG naik dari 93,00 (2020) menjadi 94,41 (2025). Capaian pembangunan manusia perempuan makin mendekati laki-laki, tetapi masih tertinggal sekitar 5,6 poin.",
      src: ["DATA", "KONSEP"]
    },
    "ch-04-008": {
      arti: "Ukuran ketimpangan gender dalam kesehatan reproduksi, pemberdayaan, dan pasar tenaga kerja; 0 berarti setara, 1 berarti sangat timpang.",
      tafsir: "IKG turun tajam dari 0,501 (2024) menjadi 0,427 (2025), terendah dalam periode ini, menandakan ketimpangan gender berkurang.",
      src: ["DATA", "KONSEP"]
    },
    "ch-04-009": {
      arti: "Ukuran peran aktif perempuan dalam politik dan ekonomi: keterwakilan di parlemen, tenaga profesional, dan sumbangan pendapatan.",
      tafsir: "IDG naik 4,47 poin menjadi 63,08 pada 2024, tertinggi dalam periode ini. Data 2025 belum tersedia.",
      src: ["DATA", "KONSEP", "IDG"]
    },

    // 05 Pertumbuhan Ekonomi & PDRB Tahunan
    "ch-05-001": {
      arti: "Pertumbuhan PDRB atas dasar harga konstan 2010 dibanding tahun sebelumnya (* angka sementara, ** angka sangat sementara).",
      tafsir: "Ekonomi Bone tumbuh 6,03% pada 2025, tertinggi sejak 2020 dan di atas Sulawesi Selatan (5,43%); Bone tercepat ke-8 dari 24 kabupaten/kota (tertinggi Sidenreng Rappang 7,71%). Pertanian menjadi motor utama dengan sumbangan 3,45 poin, didukung cuaca normal yang membuat produksi padi naik 18,44% dan jagung 10,13%.",
      src: ["PDRB", "PDRBLU", "SD"]
    },
    "ch-05-002": {
      arti: "ADHB = nilai tambah pada harga berlaku (menggambarkan besar dan struktur ekonomi); ADHK 2010 = nilai tambah pada harga tetap 2010 (untuk mengukur pertumbuhan riil).",
      tafsir: "PDRB ADHB 2025 mencapai Rp54,21 triliun dan ADHK Rp28,45 triliun. Selisih keduanya yang terus melebar mencerminkan kenaikan harga sejak tahun dasar 2010.",
      src: ["PDRB", "DATA"]
    },
    "ch-05-003": {
      arti: "PDRB dibagi jumlah penduduk pertengahan tahun.",
      tafsir: "PDRB per kapita ADHB 2025 sebesar Rp64,76 juta, naik dari Rp45,68 juta (2020); secara riil (ADHK) naik 5,2%. Angka ini adalah rata-rata nilai tambah per penduduk, bukan pendapatan yang benar-benar diterima penduduk.",
      src: ["PDRB", "DATA"]
    },
    "ch-05-004": {
      arti: "Porsi setiap lapangan usaha dalam PDRB ADHB 2025.",
      tafsir: "Pertanian, Kehutanan, dan Perikanan menyumbang 49,30%, hampir separuh ekonomi Bone. Empat kategori terbesar (Pertanian, Perdagangan 11,45%, Konstruksi 10,17%, Industri 7,30%) mencakup 78,21% PDRB, sehingga ekonomi Bone sangat dipengaruhi musim dan hasil panen.",
      src: ["PDRB"]
    },
    "ch-05-005": {
      arti: "Pertumbuhan riil (ADHK) setiap lapangan usaha tahun 2025.",
      tafsir: "Tertinggi Jasa Lainnya (11,15%), seiring perjalanan wisatawan nusantara yang bertambah 20,19%, disusul Jasa Keuangan (8,98%), Industri Pengolahan (8,23%), dan Pertanian (7,36%). Hanya Pertambangan yang terkontraksi (−0,37%) karena tambang batu bara di Lamuru tutup dan pajak mineral bukan logam menurun. Karena porsinya besar, Pertanian menyumbang 3,45 poin dari pertumbuhan 6,03%.",
      src: ["PDRB", "PDRBLU"]
    },
    "ch-05-006": {
      arti: "Nilai tambah lapangan usaha Pertanian, Kehutanan, dan Perikanan (ADHB dan ADHK).",
      tafsir: "Nilai tambahnya mencapai Rp26,72 triliun (ADHB) pada 2025 dan tumbuh riil 7,36%, naik dari 6,22% pada 2024. Selain padi, Bone memiliki 249 ribu ekor sapi potong dan produksi perikanan 716 ribu ton (2025).",
      src: ["PDRB", "DATA", "BDA"]
    },
    "ch-05-007": {
      arti: "Nilai tambah lapangan usaha Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor.",
      tafsir: "Lapangan usaha terbesar kedua, Rp6,20 triliun (ADHB) pada 2025, tumbuh riil 5,50%, sejalan dengan konsumsi rumah tangga yang tumbuh 4,71%.",
      src: ["PDRB", "DATA"]
    },
    "ch-05-008": {
      arti: "Nilai tambah lapangan usaha Konstruksi.",
      tafsir: "Bernilai Rp5,51 triliun (ADHB) pada 2025, tetapi pertumbuhan riilnya hanya 2,74%. Pada 2026 konstruksi melonjak dan menjadi motor pertumbuhan (y-on-y sekitar 17,4% pada triwulan III-2026).",
      src: ["PDRB", "TW3"]
    },
    "ch-05-009": {
      arti: "Nilai tambah lapangan usaha Industri Pengolahan.",
      tafsir: "Bernilai Rp3,96 triliun (ADHB) pada 2025 dan tumbuh riil 8,23%, pertumbuhan tertinggi sejak 2020; porsinya dalam PDRB 7,30%.",
      src: ["PDRB", "DATA"]
    },
    "ch-05-010r": {
      arti: "Nilai PDRB ADHB untuk 17 kategori lapangan usaha, 2020–2025.",
      tafsir: "Semua kategori naik secara nominal, tetapi Pertanian jauh di atas kategori lain (Rp17,21 triliun pada 2020 menjadi Rp26,72 triliun pada 2025), disusul Perdagangan dan Konstruksi.",
      src: ["DATA"]
    },
    "ch-05-011": {
      arti: "Porsi setiap komponen pengeluaran dalam PDRB ADHB 2025.",
      tafsir: "Konsumsi rumah tangga 57,84% dan PMTB (investasi fisik) 34,27% menjadi penggerak utama, konsumsi pemerintah 8,60%. Jumlah komponen melebihi 100% karena net ekspor atas dasar harga berlaku negatif (sekitar −2,1% PDRB).",
      src: ["PDRB", "DATA"]
    },
    "ch-05-012": {
      arti: "Pertumbuhan riil (ADHK) setiap komponen pengeluaran tahun 2025.",
      tafsir: "Konsumsi rumah tangga tumbuh 4,71%, PMTB 3,47%, dan LNPRT 1,70%, sedangkan konsumsi pemerintah terkontraksi 1,33%, satu-satunya komponen yang turun, antara lain karena program efisiensi anggaran pemerintah pusat selama 2025.",
      src: ["PDRB", "PDRBP"]
    },
    "ch-05-013": {
      arti: "Nilai konsumsi rumah tangga, PMTB, dan konsumsi pemerintah atas dasar harga berlaku.",
      tafsir: "Konsumsi rumah tangga naik dari Rp20,45 triliun (2020) menjadi Rp31,35 triliun (2025) dan PMTB dari Rp12,42 triliun menjadi Rp18,58 triliun, sementara konsumsi pemerintah tertahan di sekitar Rp4,6 triliun sejak 2024.",
      src: ["DATA"]
    },
    "ch-05-014": {
      arti: "Pengeluaran konsumsi lembaga nonprofit yang melayani rumah tangga (organisasi kemasyarakatan, partai politik, lembaga keagamaan).",
      tafsir: "Naik dari Rp413,75 miliar (2020) menjadi Rp763,25 miliar (2025). Lonjakan 2024 (naik 28,8%) bertepatan dengan tahapan Pemilu dan Pilkada 2024.",
      src: ["DATA"]
    },
    "ch-05-015": {
      arti: "Perubahan inventori = perubahan stok barang; net ekspor = ekspor dikurangi impor, termasuk perdagangan antardaerah.",
      tafsir: "Atas dasar harga berlaku net ekspor selalu negatif, terdalam pada 2024 (−Rp2,42 triliun) lalu menyempit menjadi −Rp1,14 triliun (2025). Atas dasar harga konstan, net ekspor 2025 justru positif (Rp1.049 miliar), jadi angka negatif ini perlu dibaca hati-hati. Pada 2025 Bone antara lain mengirim 2.787 ekor sapi ke luar daerah.",
      src: ["DATA", "PDRBP", "BDA"]
    },
    "ch-05-016": {
      arti: "Nilai komponen pengeluaran atas dasar harga konstan 2010 (pertumbuhan riil).",
      tafsir: "Pada 2025 konsumsi rumah tangga riil Rp15,59 triliun (tumbuh 4,71%), PMTB Rp9,15 triliun (3,47%), dan konsumsi pemerintah Rp2,28 triliun (turun 1,33%).",
      src: ["DATA", "PDRB"]
    },

    // 06 PDRB Triwulanan 2022–2025
    "ch-06-001": {
      arti: "PDRB ADHB per triwulan menurut tiga sektor: primer (pertanian, pertambangan), sekunder (industri, listrik, air, konstruksi), tersier (jasa-jasa).",
      tafsir: "Polanya sangat musiman: sektor primer melonjak di triwulan I dan turun tajam di triwulan IV mengikuti siklus panen padi, sedangkan sektor tersier jauh lebih stabil.",
      src: ["DATA", "KONSEP"]
    },
    "ch-06-002": {
      arti: "PDRB ADHB tahunan menurut sektor primer, sekunder, dan tersier.",
      tafsir: "Pada 2025 sektor primer bernilai Rp28,40 triliun, tersier Rp16,28 triliun, dan sekunder Rp9,53 triliun; sektor primer lebih besar dari gabungan dua sektor lainnya.",
      src: ["DATA"]
    },
    "ch-06-003": {
      arti: "PDRB ADHK per triwulan menurut tiga sektor (volume riil, tanpa pengaruh harga).",
      tafsir: "Pola musiman yang sama juga terlihat secara riil, jadi naik-turunnya PDRB antartriwulan disebabkan volume produksi (panen), bukan harga.",
      src: ["DATA"]
    },
    "ch-06-004": {
      arti: "PDRB ADHK tahunan menurut tiga sektor.",
      tafsir: "Pada 2025 sektor primer tumbuh riil 6,93% (Rp14,24 triliun), tersier 5,18%, dan sekunder 5,05%.",
      src: ["DATA"]
    },
    "ch-06-005": {
      arti: "Porsi sektor primer, sekunder, dan tersier dalam PDRB ADHB setiap triwulan.",
      tafsir: "Porsi sektor primer naik turun setiap triwulan mengikuti panen: tinggi di triwulan I dan rendah di triwulan IV, saat porsi sektor sekunder dan tersier membesar.",
      src: ["DATA"]
    },
    "ch-06-006": {
      arti: "Porsi tiga sektor dalam PDRB ADHB tahunan.",
      tafsir: "Struktur ekonomi relatif tetap: primer 52,40%, tersier 30,03%, sekunder 17,58% (2025). Porsi primer sempat turun pada 2022–2024 lalu naik lagi pada 2025, jadi pergeseran ke sektor jasa belum terlihat.",
      src: ["DATA"]
    },
    "ch-06-007": {
      arti: "Pertumbuhan PDRB ADHK dibanding triwulan sebelumnya (q-to-q).",
      tafsir: "Selalu negatif di triwulan IV (sekitar −14%) dan positif di triwulan I–III. Ini pola musim tanam dan panen, bukan tanda pelemahan ekonomi; untuk menilai kinerja gunakan y-on-y atau c-to-c.",
      src: ["DATA"]
    },
    "ch-06-008": {
      arti: "Pertumbuhan q-to-q sektor primer.",
      tafsir: "Ayunannya paling ekstrem: turun sekitar 30% setiap triwulan IV dan melonjak 22–40% di triwulan I, mengikuti siklus panen padi.",
      src: ["DATA"]
    },
    "ch-06-009": {
      arti: "Pertumbuhan q-to-q sektor sekunder.",
      tafsir: "Polanya kebalikan sektor primer: turun 14–16% setiap triwulan I lalu naik di triwulan II–IV, sejalan dengan kegiatan konstruksi yang menumpuk menjelang akhir tahun anggaran.",
      src: ["DATA"]
    },
    "ch-06-010": {
      arti: "Pertumbuhan q-to-q sektor tersier.",
      tafsir: "Turun di triwulan I dan naik paling tinggi di triwulan II (6–13%); fluktuasinya jauh lebih kecil dibanding sektor primer.",
      src: ["DATA"]
    },
    "ch-06-011": {
      arti: "Pertumbuhan PDRB ADHK dibanding triwulan yang sama tahun sebelumnya (y-on-y).",
      tafsir: "Berkisar 2,25–10,25%. Lonjakan pada triwulan II-2024 (10,25%) dan triwulan I-2025 (10,03%) terjadi karena puncak panen bergeser antartriwulan; triwulan IV-2025 tumbuh 5,75%.",
      src: ["DATA"]
    },
    "ch-06-012": {
      arti: "Pertumbuhan y-on-y sektor primer.",
      tafsir: "Paling fluktuatif (−0,45% sampai 18,30%), sangat bergantung pada waktu dan hasil panen; pada triwulan IV-2025 tumbuh 5,07%.",
      src: ["DATA"]
    },
    "ch-06-013": {
      arti: "Pertumbuhan y-on-y sektor sekunder.",
      tafsir: "Berkisar 0,43–8,65%; menguat sejak triwulan II-2025 dan tumbuh 5,57% pada triwulan IV-2025.",
      src: ["DATA"]
    },
    "ch-06-014": {
      arti: "Pertumbuhan y-on-y sektor tersier.",
      tafsir: "Paling stabil (2,32–7,81%, rata-rata sekitar 5,7%), sehingga sektor jasa berperan sebagai penyangga ketika sektor primer melambat.",
      src: ["DATA"]
    },
    "ch-06-015": {
      arti: "Pertumbuhan kumulatif sejak triwulan I dibanding periode yang sama tahun sebelumnya (c-to-c); nilai triwulan IV sama dengan pertumbuhan tahunan.",
      tafsir: "Nilai triwulan IV menunjukkan pertumbuhan tahunan: 3,77% (2023), 5,56% (2024), dan 6,03% (2025), terus meningkat.",
      src: ["DATA"]
    },
    "ch-06-016": {
      arti: "Pertumbuhan c-to-c sektor primer.",
      tafsir: "Sektor primer tumbuh 6,93% sepanjang 2025, tertinggi di antara tiga sektor.",
      src: ["DATA"]
    },
    "ch-06-017": {
      arti: "Pertumbuhan c-to-c sektor sekunder.",
      tafsir: "Sektor sekunder tumbuh 5,05% sepanjang 2025.",
      src: ["DATA"]
    },
    "ch-06-018": {
      arti: "Pertumbuhan c-to-c sektor tersier.",
      tafsir: "Sektor tersier tumbuh 5,18% sepanjang 2025, melambat dibanding 2024 (6,29%).",
      src: ["DATA"]
    },
    "ch-06-019": {
      arti: "PDRB ADHB menurut komponen pengeluaran per triwulan.",
      tafsir: "Konsumsi rumah tangga terbesar di setiap triwulan; PMTB dan konsumsi pemerintah memuncak di triwulan IV, saat realisasi proyek dan anggaran menumpuk.",
      src: ["DATA"]
    },
    "ch-06-020": {
      arti: "PDRB ADHB menurut komponen pengeluaran per tahun.",
      tafsir: "Pada 2025 konsumsi rumah tangga Rp31,35 triliun, PMTB Rp18,58 triliun, konsumsi pemerintah Rp4,66 triliun, dan komponen lainnya −Rp0,38 triliun.",
      src: ["DATA"]
    },
    "ch-06-021": {
      arti: "PDRB ADHK menurut komponen pengeluaran per triwulan.",
      tafsir: "Secara riil pola musimannya sama: konsumsi rumah tangga stabil, sedangkan PMTB dan konsumsi pemerintah rendah di triwulan I dan tinggi di triwulan IV.",
      src: ["DATA"]
    },
    "ch-06-022": {
      arti: "PDRB ADHK menurut komponen pengeluaran per tahun.",
      tafsir: "Pada 2025 konsumsi rumah tangga riil Rp15,59 triliun, PMTB Rp9,15 triliun, dan konsumsi pemerintah Rp2,28 triliun.",
      src: ["DATA"]
    },
    "ch-06-023": {
      arti: "Porsi setiap komponen pengeluaran dalam PDRB ADHB per triwulan.",
      tafsir: "Di setiap triwulan IV porsi konsumsi rumah tangga, PMTB, dan pemerintah naik, sementara komponen lainnya (net ekspor dan inventori) turun tajam sampai −15% hingga −23%, bertepatan dengan rendahnya produksi sektor primer di akhir tahun.",
      src: ["DATA"]
    },
    "ch-06-024": {
      arti: "Pertumbuhan q-to-q konsumsi rumah tangga.",
      tafsir: "Bergerak dalam rentang kecil (−2,07% sampai 5,43%); cenderung turun di triwulan III dan naik di triwulan IV.",
      src: ["DATA"]
    },
    "ch-06-025": {
      arti: "Pertumbuhan q-to-q konsumsi pemerintah.",
      tafsir: "Ayunannya ekstrem: anjlok sekitar 50% di setiap triwulan I lalu melonjak 57–72% di triwulan II, mengikuti siklus realisasi APBN dan APBD yang rendah di awal tahun.",
      src: ["DATA"]
    },
    "ch-06-026": {
      arti: "Pertumbuhan q-to-q PMTB (investasi fisik).",
      tafsir: "Selalu turun 16–19% di triwulan I lalu naik di triwulan II–III, mengikuti kalender proyek pembangunan.",
      src: ["DATA"]
    },
    "ch-06-027": {
      arti: "Pertumbuhan PDRB q-to-q, ditampilkan sebagai pembanding komponen pengeluaran.",
      tafsir: "Turun sekitar 14% setiap triwulan IV karena musim, jadi bandingkan dengan pola komponen pengeluaran di sebelahnya.",
      src: ["DATA"]
    },
    "ch-06-028": {
      arti: "Pertumbuhan y-on-y konsumsi rumah tangga.",
      tafsir: "Melambat sepanjang 2025, dari 7,79% (triwulan I) menjadi 2,56% (triwulan IV), terendah dalam periode ini.",
      src: ["DATA"]
    },
    "ch-06-029": {
      arti: "Pertumbuhan y-on-y konsumsi pemerintah.",
      tafsir: "Terkontraksi pada tiga triwulan pertama 2025 (−2,99%, −6,01%, −3,16%), sejalan dengan program efisiensi anggaran pemerintah pusat tahun 2025, lalu tumbuh 4,96% di triwulan IV.",
      src: ["DATA", "PDRBP"]
    },
    "ch-06-030": {
      arti: "Pertumbuhan y-on-y PMTB.",
      tafsir: "Sepanjang 2025 berkisar −0,21% sampai 6,17%; triwulan IV-2025 tumbuh 4,02%.",
      src: ["DATA"]
    },
    "ch-06-031": {
      arti: "Pertumbuhan PDRB y-on-y, ditampilkan sebagai pembanding komponen pengeluaran.",
      tafsir: "Triwulan IV-2025 tumbuh 5,75%, lebih tinggi dari komponen konsumsi rumah tangga (2,56%) dan PMTB (4,02%).",
      src: ["DATA"]
    },
    "ch-06-032": {
      arti: "Pertumbuhan c-to-c konsumsi rumah tangga.",
      tafsir: "Sepanjang 2025 tumbuh 4,71%, melambat dari 5,83% (2024).",
      src: ["DATA"]
    },
    "ch-06-033": {
      arti: "Pertumbuhan c-to-c konsumsi pemerintah.",
      tafsir: "Sepanjang 2025 terkontraksi 1,33%, berbalik dari pertumbuhan 4,66% pada 2024.",
      src: ["DATA"]
    },
    "ch-06-034": {
      arti: "Pertumbuhan c-to-c PMTB.",
      tafsir: "Sepanjang 2025 tumbuh 3,47%, sedikit lebih tinggi dari 2024 (2,34%).",
      src: ["DATA"]
    },
    "ch-06-035": {
      arti: "Pertumbuhan PDRB c-to-c, ditampilkan sebagai pembanding komponen pengeluaran.",
      tafsir: "Pertumbuhan tahunan 2025 sebesar 6,03%, lebih tinggi dari pertumbuhan semua komponen pengeluaran domestik.",
      src: ["DATA"]
    },

    // 07 PDRB Triwulanan 2026
    "ch-07-001": {
      arti: "Total PDRB atas dasar harga berlaku per triwulan 2026.",
      tafsir: "PDRB ADHB naik dari Rp14,94 triliun (triwulan I) menjadi Rp16,83 triliun (triwulan III-2026).",
      src: ["DATA", "TW3"]
    },
    "ch-07-002": {
      arti: "Total PDRB atas dasar harga konstan 2010 per triwulan 2026.",
      tafsir: "PDRB ADHK triwulan III-2026 sebesar Rp8,05 triliun, tumbuh 4,57% dibanding triwulan II.",
      src: ["DATA", "TW3"]
    },
    "ch-07-003": {
      arti: "Total PDRB dari sisi pengeluaran, ADHB dan ADHK, per triwulan 2026.",
      tafsir: "Nilai berlaku sekitar dua kali nilai konstan; selisih ini menggambarkan kenaikan harga sejak tahun dasar 2010. Keduanya naik setiap triwulan.",
      src: ["DATA"]
    },
    "ch-07-004": {
      arti: "PDRB ADHB per lapangan usaha, triwulan I–III 2026.",
      tafsir: "Pertanian tetap terbesar (Rp8,64 triliun di triwulan III). Konstruksi naik dari Rp1,32 triliun (triwulan I) menjadi Rp1,86 triliun (triwulan III), melampaui Perdagangan (Rp1,84 triliun).",
      src: ["DATA"]
    },
    "ch-07-005": {
      arti: "PDRB ADHK per lapangan usaha, triwulan I–III 2026 (volume riil).",
      tafsir: "Secara riil, Konstruksi naik 32% dari triwulan I ke triwulan III, kenaikan terbesar di antara lapangan usaha utama.",
      src: ["DATA"]
    },
    "ch-07-006": {
      arti: "Porsi setiap lapangan usaha dalam PDRB ADHB, triwulan I–III 2026.",
      tafsir: "Pertanian 51,35% di triwulan III. Porsi Konstruksi naik dari 8,82% (triwulan I) menjadi 11,04% dan kini sedikit di atas Perdagangan (10,92%).",
      src: ["DATA", "TW3"]
    },
    "ch-07-007": {
      arti: "Pertumbuhan q-to-q per lapangan usaha, triwulan I–III 2026.",
      tafsir: "Triwulan III-2026 tumbuh 4,57% q-to-q, didorong Pertanian (5,82%) dan Perdagangan (7,99%), sedangkan Administrasi Pemerintahan turun 11,58%.",
      src: ["DATA", "TW3"]
    },
    "ch-07-008": {
      arti: "Pertumbuhan y-on-y per lapangan usaha, triwulan I–III 2026.",
      tafsir: "Ekonomi tumbuh 5,23% di triwulan III-2026, melambat dari 7,84% (triwulan I) dan 5,47% (triwulan II). Tertinggi Konstruksi (sekitar 17,4%), Jasa Kesehatan (11,04%), Jasa Pendidikan (10,32%), dan Industri (10,29%), sementara Pertanian hanya 1,50%, sejalan dengan turunnya produksi padi 2026.",
      src: ["TW3", "DATA", "PADI"]
    },
    "ch-07-009": {
      arti: "Pertumbuhan kumulatif (c-to-c) per lapangan usaha sampai triwulan berjalan 2026.",
      tafsir: "Sampai triwulan III-2026 ekonomi tumbuh 6,14%. Konstruksi (16,89%) dan Administrasi Pemerintahan (14,48%) tumbuh paling cepat, sedangkan Pertanian 2,43%.",
      src: ["TW3", "DATA"]
    },
    "ch-07-010": {
      arti: "Sumbangan setiap lapangan usaha (persen poin) terhadap pertumbuhan y-on-y; jumlah seluruhnya sama dengan pertumbuhan PDRB.",
      tafsir: "Di triwulan III-2026 Konstruksi menyumbang 1,58 poin, Perdagangan 0,93, Pertanian 0,74, dan Industri 0,72 poin. Motor pertumbuhan bergeser: di triwulan I Pertanian masih menyumbang 2,63 poin.",
      src: ["TW3", "DATA"]
    },
    "ch-07-011": {
      arti: "Sumbangan setiap lapangan usaha (persen poin) terhadap pertumbuhan kumulatif (c-to-c).",
      tafsir: "Dari pertumbuhan 6,14% sampai triwulan III-2026, Konstruksi menyumbang 1,46 poin, Pertanian 1,21, Perdagangan 0,99, dan Industri 0,67 poin.",
      src: ["DATA"]
    },
    "ch-07-012": {
      arti: "PDRB ADHB menurut komponen pengeluaran, triwulan I–III 2026.",
      tafsir: "Konsumsi rumah tangga Rp8,40 triliun di triwulan III; PMTB naik dari Rp4,31 triliun (triwulan I) menjadi Rp6,03 triliun.",
      src: ["DATA"]
    },
    "ch-07-013": {
      arti: "PDRB ADHK menurut komponen pengeluaran, triwulan I–III 2026.",
      tafsir: "Secara riil PMTB naik 28% dari triwulan I ke triwulan III, sedangkan konsumsi rumah tangga sedikit turun di triwulan III.",
      src: ["DATA"]
    },
    "ch-07-014": {
      arti: "Porsi setiap komponen pengeluaran dalam PDRB ADHB, triwulan I–III 2026.",
      tafsir: "Porsi PMTB naik dari 28,84% (triwulan I) menjadi 35,85% (triwulan III), sedangkan konsumsi rumah tangga turun menjadi 49,90%.",
      src: ["DATA"]
    },
    "ch-07-015": {
      arti: "Pertumbuhan q-to-q komponen pengeluaran, triwulan I–III 2026.",
      tafsir: "Di triwulan III-2026 PMTB tumbuh 3,98%, sementara konsumsi rumah tangga (−3,37%) dan konsumsi pemerintah (−4,94%) turun dibanding triwulan II.",
      src: ["DATA"]
    },
    "ch-07-016": {
      arti: "Pertumbuhan y-on-y komponen pengeluaran, triwulan I–III 2026.",
      tafsir: "Di triwulan III-2026 PMTB tumbuh 11,05%, konsumsi rumah tangga 3,29%, konsumsi pemerintah 1,41%, dan LNPRT 0,42%. Investasi fisik menjadi pendorong utama, sedangkan konsumsi rumah tangga terus melambat dari 5,94% (triwulan I).",
      src: ["TW3", "DATA"]
    },
    "ch-07-017": {
      arti: "Pertumbuhan kumulatif (c-to-c) komponen pengeluaran sampai triwulan berjalan 2026.",
      tafsir: "Sampai triwulan III-2026 konsumsi pemerintah tumbuh 14,26%, PMTB 11,70%, dan konsumsi rumah tangga 4,72%.",
      src: ["DATA"]
    },
    "ch-07-018": {
      arti: "Sumbangan setiap komponen pengeluaran (persen poin) terhadap pertumbuhan y-on-y.",
      tafsir: "Di triwulan III-2026 PMTB menyumbang 3,50 poin dan konsumsi rumah tangga 1,66 poin dari pertumbuhan 5,23%.",
      src: ["DATA"]
    },
    "ch-07-019": {
      arti: "Sumbangan setiap komponen pengeluaran (persen poin) terhadap pertumbuhan kumulatif (c-to-c).",
      tafsir: "Sampai triwulan III-2026 PMTB menyumbang 3,54 poin, konsumsi rumah tangga 2,52 poin, dan konsumsi pemerintah 0,99 poin dari pertumbuhan 6,14%.",
      src: ["DATA"]
    },

    // 08 Inflasi
    "ch-08-001": {
      arti: "Perubahan Indeks Harga Konsumen (IHK) Watampone dibanding bulan yang sama tahun sebelumnya (y-on-y).",
      tafsir: "Inflasi November 2026 sebesar 3,47% (IHK 107,77 menjadi 111,51), sedikit turun dari 3,63% di Oktober tetapi jauh di atas November 2025 (2,63%). Sepanjang 2026 puncaknya terjadi pada Februari (5,87%) dan terendah Juli (2,50%). Penyumbang utama adalah kelompok makanan, minuman, dan tembakau (inflasi 7,17%, andil 2,61 poin).",
      src: ["INF11", "DATA"]
    },
    "ch-08-002": {
      arti: "Inflasi y-on-y bulan Desember, yaitu inflasi satu tahun kalender.",
      tafsir: "Tertinggi pada 2022 (5,52%), tahun kenaikan harga BBM, dan terendah pada 2024 (1,11%). Inflasi 2025 kembali naik menjadi 2,81%, sedikit di bawah gabungan Sulawesi Selatan (2,84%) dan nasional (2,92%).",
      src: ["DATA", "INF25"]
    },
    "ch-08-003": {
      arti: "Indeks harga barang dan jasa yang dikonsumsi rumah tangga di Watampone.",
      tafsir: "Grafik memuat dua seri dengan tahun dasar berbeda: seri lama sampai Desember 2023 dan seri baru (2022=100) mulai Januari 2024. Level kedua seri tidak bisa dibandingkan langsung; gunakan angka inflasi untuk membandingkan.",
      src: ["DATA", "KONSEP"]
    },
    "ch-08-004": {
      arti: "Perubahan IHK dibanding Desember tahun sebelumnya (tahun kalender, y-to-d).",
      tafsir: "Inflasi y-to-d November 2026 sebesar 3,06%, turun dari 3,49% di Oktober karena deflasi bulanan, tetapi tetap lebih tinggi dari November 2025 (2,40%) dan November 2024 (0,89%). Tekanan harga 2026 paling kuat dalam tiga tahun terakhir.",
      src: ["INF11", "DATA"]
    },
    "ch-08-005": {
      arti: "Perubahan IHK dibanding bulan sebelumnya (m-to-m), 2026.",
      tafsir: "Inflasi bulanan tertinggi terjadi pada Januari (0,91%) dan Maret (0,80%). November 2026 justru deflasi 0,42%, terdalam sepanjang 2026, karena turunnya harga emas perhiasan (andil −0,13 poin), ikan bandeng (−0,11), dan ikan cakalang (−0,06); tomat masih menjadi pendorong (0,08).",
      src: ["INF11", "DATA"]
    },
    "ch-08-006": {
      arti: "Inflasi m-to-m setiap bulan tahun 2020.",
      tafsir: "Tertinggi pada Januari (0,45%); deflasi terjadi pada Agustus dan September 2020, di masa pandemi.",
      src: ["DATA"]
    },
    "ch-08-007": {
      arti: "Inflasi m-to-m setiap bulan tahun 2021.",
      tafsir: "Lima bulan deflasi; inflasi melonjak pada Desember (1,08%) menjelang Natal dan Tahun Baru.",
      src: ["DATA"]
    },
    "ch-08-008": {
      arti: "Inflasi m-to-m setiap bulan tahun 2022.",
      tafsir: "Inflasi bulanan tinggi pada Maret–Juni (sampai 1,21%) dan September (0,92%), bulan kenaikan harga BBM. Total inflasi 2022 menjadi yang tertinggi dalam periode ini.",
      src: ["DATA"]
    },
    "ch-08-009": {
      arti: "Inflasi m-to-m setiap bulan tahun 2023.",
      tafsir: "Relatif stabil, berkisar −0,10% sampai 0,65%; tertinggi pada Desember.",
      src: ["DATA"]
    },
    "ch-08-010": {
      arti: "Inflasi m-to-m setiap bulan tahun 2024.",
      tafsir: "Lima bulan deflasi berturut-turut (Mei–September), sehingga inflasi tahun 2024 hanya 1,11%, terendah dalam periode ini.",
      src: ["DATA"]
    },
    "ch-08-011": {
      arti: "Inflasi m-to-m setiap bulan tahun 2025.",
      tafsir: "Deflasi dalam pada Januari–Februari (−0,56% dan −0,98%), karena diskon tarif listrik (kelompok perumahan turun 16,86% y-on-y pada Februari 2025), lalu inflasi melonjak pada Maret (1,93%) dan April (1,51%) setelah diskon berakhir.",
      src: ["DATA", "INF25"]
    },
    "ch-08-012": {
      arti: "Inflasi y-to-d per kelompok pengeluaran, Oktober 2026.",
      tafsir: "Kelompok makanan, minuman, dan tembakau naik paling tinggi (6,98%), disusul rekreasi, olahraga, dan budaya (2,86%) serta penyediaan makanan dan minuman (2,36%). Kesehatan paling rendah (0,18%).",
      src: ["INF", "DATA"]
    },
    "ch-08-013": {
      arti: "Perkembangan inflasi y-on-y 2026 setiap bulan untuk kelompok-kelompok penggerak.",
      tafsir: "Kelompok perumahan, air, listrik, dan bahan bakar sempat tinggi di awal 2026 (sampai 21,58% di Februari) karena efek basis: pada awal 2025 kelompok ini turun tajam akibat diskon tarif listrik, lalu normal sejak April. Kelompok makanan kembali naik ke 6,90% di Oktober.",
      src: ["DATA", "INF25"]
    },
    "ch-08-014": {
      arti: "Inflasi y-to-d (tahun kalender) per subkelompok pengeluaran, Oktober 2026.",
      tafsir: "Subkelompok jasa lainnya naik paling tinggi (17,16%), disusul layanan rekreasi dan olahraga (8,45%) serta makanan (8,22%). Hanya pemeliharaan dan keamanan perumahan yang turun (−0,08%).",
      src: ["INF", "DATA"]
    },
    "ch-08-017": {
      arti: "Andil (sumbangan, persen poin) setiap kelompok pengeluaran terhadap inflasi y-on-y umum, November 2026. Jumlah andil semua kelompok sama dengan inflasi umum.",
      tafsir: "Dari inflasi y-on-y 3,47% pada November 2026, kelompok makanan, minuman, dan tembakau menyumbang 2,61 poin, sekitar tiga perempat dari seluruh inflasi. Transportasi (0,25 poin) dan penyediaan makanan dan minuman/restoran (0,14 poin) menyusul; kelompok lain masing-masing di bawah 0,15 poin.",
      src: ["INF11", "DATA"]
    },
    "ch-08-015": {
      arti: "Sumbangan (persen poin) komoditas terhadap inflasi y-on-y; positif = pendorong, negatif = penahan (data November 2026).",
      tafsir: "Pada November 2026 pendorong utama inflasi tahunan adalah tomat (0,33 poin), ikan layang (0,30), cabai rawit (0,23), dan minyak goreng (0,22), hampir seluruhnya bahan makanan. Penahan terbesar telur ayam ras (−0,07), disusul beras dan bawang merah (masing-masing −0,02). Dibanding September, emas perhiasan dan ikan bandeng tidak lagi menjadi pendorong utama.",
      src: ["DATA", "INF11"]
    },
    "ch-08-016": {
      arti: "Sumbangan (persen poin) komoditas terhadap inflasi m-to-m (data November 2026).",
      tafsir: "Pada November 2026 penahan jauh lebih kuat daripada pendorong: emas perhiasan (−0,13 poin), ikan bandeng (−0,11), dan ikan cakalang (−0,06) membuat IHK turun 0,42%. Pendorong terbesar hanya tomat (0,08) serta sayuran seperti bayam, kangkung, dan wortel (masing-masing 0,02). Komoditas hortikultura dan ikan segar paling sering menggerakkan inflasi bulanan.",
      src: ["DATA", "INF11"]
    },

    // 09 Pariwisata
    "ch-09-001": {
      arti: "Jumlah kunjungan wisatawan ke objek wisata di Kabupaten Bone menurut asal wisatawan.",
      tafsir: "Kunjungan 2025 mencapai 117,8 ribu (lokal 70.657, domestik 47.105, mancanegara 62), naik 40,3% dari 2024, dua kali lipat dari 2023, dan tertinggi dalam periode ini.",
      src: ["DATA"]
    },
    "ch-09-002": {
      arti: "Jumlah kunjungan wisatawan mancanegara.",
      tafsir: "Wisatawan mancanegara 62 orang pada 2025, naik dari 29 orang (2024) tetapi masih di bawah 2023 (102 orang). Karena jumlahnya kecil, angkanya mudah naik turun.",
      src: ["DATA"]
    },
    "ch-09-003": {
      arti: "Persentase kamar hotel yang terisi terhadap kamar yang tersedia.",
      tafsir: "TPK hotel nonbintang 2025 sebesar 20,77% (gabungan 23,59%): rata-rata hanya sekitar 1 dari 4–5 kamar yang terisi. Okupansi akomodasi tertinggi terjadi pada Oktober (24,27%). Pada 2025 Bone memiliki 2 hotel berbintang dan 33 akomodasi lainnya (540 kamar); TPK hotel berbintang 2025 tidak dapat dirilis.",
      src: ["DATA", "SD", "BDA"]
    },
    "ch-09-004": {
      arti: "Rata-rata jumlah malam tamu menginap di hotel.",
      tafsir: "Tamu menginap rata-rata sekitar 1,1 malam (2025), jadi kunjungan umumnya singkat.",
      src: ["DATA"]
    },

    // 10 Produksi Padi & Lahan Pertanian
    "ch-10-001": {
      arti: "Produksi padi dalam gabah kering giling (GKG), hasil Survei Kerangka Sampel Area (KSA).",
      tafsir: "Produksi 2026 (angka sementara) 745,48 ribu ton GKG, turun 16,60% dari 893,81 ribu ton (2025) dan terendah dalam tujuh tahun; produksi Sulawesi Selatan turun 8,47%. Bone tetap produsen padi terbesar di Sulawesi Selatan (14,90% produksi provinsi), dengan puncak panen 2026 bergeser ke Agustus.",
      src: ["PADI"]
    },
    "ch-10-002": {
      arti: "Produksi beras hasil konversi dari produksi gabah, untuk konsumsi pangan penduduk.",
      tafsir: "Produksi beras 2026 sebesar 427,78 ribu ton, turun dari 512,90 ribu ton (2025, angka revisi), searah dengan turunnya produksi gabah. Seluruh seri memakai faktor konversi gabah ke beras terbaru, sehingga angka 2020–2024 lebih rendah daripada yang terbit sebelumnya; puncaknya tetap 2022 (525,62 ribu ton).",
      src: ["PADI"]
    },
    "ch-10-003": {
      arti: "Luas lahan padi yang dipanen dalam satu tahun (sawah yang panen lebih dari sekali dihitung berulang).",
      tafsir: "Luas panen 2026 sebesar 153,65 ribu hektare, turun 16,35% dari 183,67 ribu hektare (Sulawesi Selatan turun 9,25%); Bone masih menyumbang 16,25% luas panen provinsi. Penurunan luas panen hampir sama dengan penurunan produksi, jadi turunnya produksi terutama karena luas panen berkurang; produktivitas relatif tetap (48,66 kuintal/ha pada 2025 dan sekitar 48,5 kuintal/ha pada 2026).",
      src: ["PADI", "IMSE25"]
    },
    "ch-10-004": {
      arti: "Luas sawah (lahan baku) yang ditetapkan Kementerian ATR/BPN.",
      tafsir: "Lahan baku sawah 119.278 hektare (2024), bertambah 13,4% dari 2019. Luas panen bisa melebihi lahan baku (sekitar 1,3 kali pada 2026) karena sebagian sawah dipanen lebih dari sekali setahun.",
      src: ["DATA"]
    }
  }
};

// Sensus/survei sumber tiap indikator, dari dokumen "Sumber Indikator Makro" (cheat sheet Agen PST):
// kegiatan statistik yang menghasilkan datanya, periode rilis, dan catatan teknis yang relevan.
(function (T) {
  const KEG = {
    SP: { nama: "Sensus Penduduk 2020 (SP2020) dan Proyeksi Penduduk hasil SP2020", rilis: "10 tahunan (sensus), tahunan (proyeksi)" },
    SUSENAS: { nama: "Survei Sosial Ekonomi Nasional (Susenas)", rilis: "Tahunan untuk kabupaten, kondisi Maret" },
    SAKERNAS: { nama: "Survei Angkatan Kerja Nasional (Sakernas)", rilis: "Tahunan untuk kabupaten, kondisi Agustus" },
    IPM: { nama: "Kompilasi: UHH dari data sensus/proyeksi kependudukan; HLS, RLS, dan pengeluaran per kapita dari Susenas", rilis: "Tahunan" },
    UHH: { nama: "Data sensus dan proyeksi kependudukan (dimensi kesehatan IPM)", rilis: "Tahunan" },
    PENDIDIKAN: { nama: "Survei Sosial Ekonomi Nasional (Susenas), dimensi pendidikan IPM", rilis: "Tahunan" },
    PPP: { nama: "Survei Sosial Ekonomi Nasional (Susenas), dimensi standar hidup layak IPM", rilis: "Tahunan" },
    GENDER: { nama: "Kompilasi dari berbagai sensus, survei (terutama Susenas), dan sumber lain", rilis: "Tahunan" },
    NERACA: { nama: "Neraca Wilayah: kompilasi berbagai sensus, survei khusus, data sekunder kementerian/lembaga, dan instansi terkait", rilis: "Tahunan" },
    NERACA_TW: { nama: "Neraca Wilayah: kompilasi berbagai sensus, survei khusus, data sekunder kementerian/lembaga, dan instansi terkait", rilis: "Triwulanan" },
    SHK: { nama: "Survei Harga Konsumen (SHK)", rilis: "Bulanan" },
    VHTS: { nama: "Survei Tingkat Penghunian Kamar Hotel (VHTS), BPS", rilis: "Bulanan / tahunan" },
    DISPAR: { nama: "Kompilasi produk administrasi Dinas Pariwisata Kabupaten Bone", rilis: "Tahunan" },
    KSA: { nama: "Survei Kerangka Sampel Area (KSA) untuk luas panen, dipadukan dengan Survei Ubinan untuk produktivitas", rilis: "Bulanan / tahunan (angka sementara)" },
    LBS: { nama: "Penetapan Luas Lahan Baku Sawah oleh Kementerian ATR/BPN bersama instansi terkait", rilis: "Mengikuti penetapan (data 2019 dan 2024)" }
  };
  const PER_BAGIAN = { "01": "SP", "02": "SUSENAS", "03": "SAKERNAS", "04": "GENDER", "05": "NERACA", "06": "NERACA_TW", "07": "NERACA_TW", "08": "SHK", "09": "VHTS", "10": "KSA" };
  const PER_GRAFIK = {
    "ch-04-001": "IPM", "ch-04-002": "IPM", "ch-04-003": "UHH", "ch-04-004": "PENDIDIKAN", "ch-04-005": "PENDIDIKAN", "ch-04-006": "PPP",
    "ch-09-001": "DISPAR", "ch-09-002": "DISPAR", "ch-10-004": "LBS"
  };

  const BINTANG = "Perhatikan tanda bintang pada tahun: * angka sementara, ** angka sangat sementara, *** angka sangat-sangat sementara.";
  const QTQ = "q-to-q: triwulan berjalan dibanding triwulan sebelumnya.";
  const YOY = "y-on-y: triwulan berjalan dibanding triwulan yang sama tahun sebelumnya.";
  const CTC = "c-to-c: kumulatif sampai triwulan berjalan dibanding kumulatif periode yang sama tahun sebelumnya.";
  const CATATAN_BAGIAN = {
    "01": ["Data 2020 hasil pencacahan SP2020 (kondisi September); 2021 ke atas angka proyeksi penduduk pertengahan tahun (Juni) dari publikasi Proyeksi Penduduk Kabupaten/Kota Provinsi Sulawesi Selatan 2020–2035 Hasil SP2020."],
    "02": ["Susenas adalah survei rutin BPS yang mengumpulkan data pengeluaran/konsumsi rumah tangga."],
    "03": ["Sakernas menjadi rujukan tunggal untuk statistik ketenagakerjaan."],
    "05": [BINTANG],
    "06": [BINTANG],
    "08": ["Inflasi Kabupaten Bone diwakili oleh pemantauan harga di Watampone."],
    "10": ["Tanda * pada angka 2026 menandakan angka sementara."]
  };
  const CATATAN_GRAFIK = {
    "ch-01-002": ["LPP 2020 membandingkan SP2020 (September) dengan SP2010 (Mei); LPP 2021 ke atas membandingkan proyeksi Juni dengan SP2020 (September)."],
    "ch-01-003": ["Luas wilayah acuan berubah: 4.559 km² (2021 ke bawah), 4.571,03 km² (2022), dan 4.567,36 km² (2023 ke atas)."],
    "ch-04-001": ["IPM adalah indeks komposit, bukan hasil satu survei: dimensi kesehatan (UHH) dari data sensus/proyeksi kependudukan, dimensi pendidikan (HLS dan RLS) dan standar hidup layak (pengeluaran per kapita) dari Susenas."],
    "ch-04-009": ["IDG 2025 tingkat kabupaten belum rilis: per 31 Desember 2026 tabel IDG BPS pusat dan BPS Sulawesi Selatan masih sampai 2024 (diperbarui 25 April 2025). Jangan diisi perkiraan, dan jangan disamakan dengan IPG atau IKG yang angka 2025-nya sudah ada."],
    "ch-08-003": ["Pada Januari 2024 tahun dasar IHK berganti, sehingga indeks tampak turun dari 115,77 (Desember 2023) ke 104,35 (Januari 2024). Itu pergantian seri, bukan deflasi."],
    "ch-09-003": ["TPK hotel berbintang 2025 berstatus NA di Kabupaten Bone Dalam Angka 2026 (Tabel 7.3, hal. 290). TPK gabungan 2021–2024 tidak tersedia. Keduanya tidak boleh dihitung dari angka lain: jumlah kamar hotel berbintang dan nonbintang berbeda, jadi gabungan bukan rata-rata keduanya."],
    "ch-09-001": ["Untuk jumlah kunjungan wisatawan, rujukannya Dinas Pariwisata Kabupaten Bone (juga dimuat di Kabupaten Bone Dalam Angka)."],
    "ch-09-002": ["Untuk jumlah kunjungan wisatawan, rujukannya Dinas Pariwisata Kabupaten Bone (juga dimuat di Kabupaten Bone Dalam Angka)."],
    "ch-09-003": ["TPK hotel berbintang tahun 2025 berstatus tidak bisa rilis."]
  };
  const tambah = (ids, teks) => ids.forEach((id) => (CATATAN_GRAFIK[id] = (CATATAN_GRAFIK[id] || []).concat(teks)));
  tambah(["ch-06-007", "ch-06-008", "ch-06-009", "ch-06-010", "ch-06-024", "ch-06-025", "ch-06-026", "ch-06-027", "ch-07-007", "ch-07-015"], QTQ);
  tambah(["ch-06-011", "ch-06-012", "ch-06-013", "ch-06-014", "ch-06-028", "ch-06-029", "ch-06-030", "ch-06-031", "ch-07-008", "ch-07-010", "ch-07-016", "ch-07-018"], YOY);
  tambah(["ch-06-015", "ch-06-016", "ch-06-017", "ch-06-018", "ch-06-032", "ch-06-033", "ch-06-034", "ch-06-035", "ch-07-009", "ch-07-011", "ch-07-017", "ch-07-019"], CTC);

  T.sumberData = function (id) {
    const bagian = (/^ch-(\d\d)-/.exec(id) || [])[1];
    const k = KEG[PER_GRAFIK[id] || PER_BAGIAN[bagian]];
    if (!k) return null;
    return { nama: k.nama, rilis: k.rilis, catatan: (CATATAN_BAGIAN[bagian] || []).concat(CATATAN_GRAFIK[id] || []) };
  };
})(window.PST_MAKRO_TAFSIR);
