/**
 * Data Lengkap Buku Pedoman:
 * "SOP & FAQ Pelayanan Statistik Terpadu (PST) BPS Kabupaten Bone - Edisi Desember 2026"
 *
 * Diekstrak utuh dari dokumen sumber: SOP & FAQ Agent PST.docx
 * Struktur: 11 Bagian (01–11) dan 60 Pokok Bahasan bernomor (01–60) beserta Pengantar.
 * Seluruh pasal, angka, tabel, template, penanda "(Konfirmasi ...)", dan kolom "[isi]" dipertahankan utuh.
 */
window.PST_HANDBOOK_DATA = {
    "meta":  {
                 "judul":  "SOP \u0026 FAQ Pelayanan Statistik Terpadu (PST)",
                 "instansi":  "BPS Kabupaten Bone",
                 "subjudul":  "Panduan Petugas Front Line PST · Edisi Desember 2026",
                 "edisi":  "Edisi Desember 2026",
                 "totalBagian":  11,
                 "totalTopik":  60
             },
    "pengantar":  {
                      "title":  "SOP \u0026 FAQ",
                      "subtitle":  "Pelayanan Statistik Terpadu",
                      "meta":  "BPS Kabupaten Bone · Panduan petugas front line PST · Edisi Desember 2026",
                      "tentangJudul":  "Tentang Buku Ini",
                      "tentangIsi":  [
                                         "Buku ini adalah pegangan kerja untuk pegawai BPS Kabupaten Bone yang bertugas di garis depan Pelayanan Statistik Terpadu (PST), yaitu petugas yang pertama kali bertemu masyarakat yang datang ke kantor untuk mencari data. Isinya dibagi dua: SOP yang menjelaskan apa yang dikerjakan petugas langkah demi langkah, dan FAQ yang berisi jawaban siap pakai untuk pertanyaan yang paling sering muncul di meja layanan."
                                     ],
                      "siapaJudul":  "Siapa yang Memakai",
                      "siapaIsi":  [
                                       "**Petugas front office:** menerima tamu, mencatat kebutuhan, dan mengarahkan ke layanan yang tepat.",
                                       "**Petugas konsultasi:** membantu konsumen menemukan data dan menjelaskan konsep statistik.",
                                       "**Subject matter dan supervisor PST:** menjadi rujukan untuk pertanyaan teknis, kasus khusus, dan pengaduan."
                                   ],
                      "caraJudul":  "Cara Membaca",
                      "caraIsi":  [
                                      "**SOP:** dibaca berurutan saat orientasi petugas baru, lalu dipakai sebagai rujukan cepat per jenis layanan.",
                                      "**FAQ:** jawaban boleh disampaikan dengan bahasa petugas sendiri, asal isinya tetap sama.",
                                      "**Bagian bertanda konfirmasi:** isian lokal seperti jam layanan, nama, dan nomor kontak wajib dicek ulang dengan maklumat pelayanan dan SK terbaru BPS Kabupaten Bone sebelum buku ini dicetak."
                                  ]
                  },
    "bagian":  [
                   {
                       "id":  "bagian-01",
                       "nomor":  "01",
                       "judul":  "Pendahuluan",
                       "kategori":  "SOP",
                       "topik":  [
                                     {
                                         "id":  "bab-01-01",
                                         "nomor":  "01",
                                         "bagianNomor":  "01",
                                         "bagianJudul":  "Pendahuluan",
                                         "jenis":  "SOP",
                                         "judul":  "Tujuan, ruang lingkup, dan dasar hukum",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "callout",
                                                            "variant":  "goal",
                                                            "text":  "**Tujuan:** menyeragamkan cara petugas PST BPS Kabupaten Bone melayani permintaan data, sehingga setiap konsumen mendapat layanan yang sama cepat, sama benar, dan sama ramah, siapa pun petugas yang bertugas hari itu.",
                                                            "plain":  "Tujuan: menyeragamkan cara petugas PST BPS Kabupaten Bone melayani permintaan data, sehingga setiap konsumen mendapat layanan yang sama cepat, sama benar, dan sama ramah, siapa pun petugas yang bertugas hari itu."
                                                        },
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "**Ruang lingkup:** seluruh layanan PST sesuai Peraturan Kepala BPS Nomor 78 Tahun 2020 tentang Standar Pelayanan Statistik Terpadu, yaitu:",
                                                            "plain":  "Ruang lingkup: seluruh layanan PST sesuai Peraturan Kepala BPS Nomor 78 Tahun 2020 tentang Standar Pelayanan Statistik Terpadu, yaitu:"
                                                        },
                                                        {
                                                            "type":  "ol",
                                                            "items":  [
                                                                          "Pelayanan perpustakaan.",
                                                                          "Konsultasi statistik secara datang langsung dan online.",
                                                                          "Penjualan publikasi secara datang langsung dan online.",
                                                                          "Penjualan data mikro dan peta digital wilayah kerja statistik (wilkerstat) secara datang langsung dan online.",
                                                                          "Rekomendasi kegiatan statistik."
                                                                      ]
                                                        },
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "**Dasar hukum:**",
                                                            "plain":  "Dasar hukum:"
                                                        },
                                                        {
                                                            "type":  "ul",
                                                            "items":  [
                                                                          "UU Nomor 16 Tahun 1997 tentang Statistik, termasuk kewajiban BPS menjamin kerahasiaan keterangan responden (Pasal 21).",
                                                                          "UU Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik.",
                                                                          "UU Nomor 25 Tahun 2009 tentang Pelayanan Publik.",
                                                                          "Peraturan Pemerintah Nomor 13 Tahun 2024 tentang Jenis dan Tarif atas Jenis PNBP yang Berlaku pada BPS, yang menggantikan PP Nomor 7 Tahun 2015 dan berlaku sejak 14 Maret 2024.",
                                                                          "Peraturan BPS Nomor 2 Tahun 2019 tentang Persyaratan dan Tata Cara Pengenaan Tarif Rp0,00 (nol rupiah) terhadap pihak tertentu.",
                                                                          "Peraturan Kepala BPS Nomor 78 Tahun 2020 tentang Standar Pelayanan Statistik Terpadu."
                                                                      ]
                                                        }
                                                    ],
                                         "plainText":  "Tujuan: menyeragamkan cara petugas PST BPS Kabupaten Bone melayani permintaan data, sehingga setiap konsumen mendapat layanan yang sama cepat, sama benar, dan sama ramah, siapa pun petugas yang bertugas hari itu.\nRuang lingkup: seluruh layanan PST sesuai Peraturan Kepala BPS Nomor 78 Tahun 2020 tentang Standar Pelayanan Statistik Terpadu, yaitu:\nPelayanan perpustakaan.\nKonsultasi statistik secara datang langsung dan online.\nPenjualan publikasi secara datang langsung dan online.\nPenjualan data mikro dan peta digital wilayah kerja statistik (wilkerstat) secara datang langsung dan online.\nRekomendasi kegiatan statistik.\nDasar hukum:\nUU Nomor 16 Tahun 1997 tentang Statistik, termasuk kewajiban BPS menjamin kerahasiaan keterangan responden (Pasal 21).\nUU Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik.\nUU Nomor 25 Tahun 2009 tentang Pelayanan Publik.\nPeraturan Pemerintah Nomor 13 Tahun 2024 tentang Jenis dan Tarif atas Jenis PNBP yang Berlaku pada BPS, yang menggantikan PP Nomor 7 Tahun 2015 dan berlaku sejak 14 Maret 2024.\nPeraturan BPS Nomor 2 Tahun 2019 tentang Persyaratan dan Tata Cara Pengenaan Tarif Rp0,00 (nol rupiah) terhadap pihak tertentu.\nPeraturan Kepala BPS Nomor 78 Tahun 2020 tentang Standar Pelayanan Statistik Terpadu."
                                     },
                                     {
                                         "id":  "bab-01-02",
                                         "nomor":  "02",
                                         "bagianNomor":  "01",
                                         "bagianJudul":  "Pendahuluan",
                                         "jenis":  "SOP",
                                         "judul":  "Definisi dan istilah",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "**PST (Pelayanan Statistik Terpadu):** unit layanan satu pintu BPS untuk perpustakaan, konsultasi, penjualan produk statistik, dan rekomendasi kegiatan statistik.",
                                                            "plain":  "PST (Pelayanan Statistik Terpadu): unit layanan satu pintu BPS untuk perpustakaan, konsultasi, penjualan produk statistik, dan rekomendasi kegiatan statistik."
                                                        },
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "**Konsumen:** setiap orang atau instansi yang menggunakan layanan PST, baik datang langsung maupun online.",
                                                            "plain":  "Konsumen: setiap orang atau instansi yang menggunakan layanan PST, baik datang langsung maupun online."
                                                        },
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "**Publikasi:** buku atau laporan statistik terbitan BPS, tersedia cetak dan elektronik (PDF).",
                                                            "plain":  "Publikasi: buku atau laporan statistik terbitan BPS, tersedia cetak dan elektronik (PDF)."
                                                        },
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "**Tabel statistik:** data agregat yang tersaji di website BPS, berupa tabel statis maupun tabel dinamis.",
                                                            "plain":  "Tabel statistik: data agregat yang tersaji di website BPS, berupa tabel statis maupun tabel dinamis."
                                                        },
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "**Data mikro:** data pada tingkat unit (rumah tangga, individu, usaha) hasil sensus atau survei yang sudah dianonimkan, dan hanya bisa diperoleh lewat pembelian resmi.",
                                                            "plain":  "Data mikro: data pada tingkat unit (rumah tangga, individu, usaha) hasil sensus atau survei yang sudah dianonimkan, dan hanya bisa diperoleh lewat pembelian resmi."
                                                        },
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "**Peta digital wilkerstat:** peta wilayah kerja statistik yang dipakai BPS untuk pencacahan.",
                                                            "plain":  "Peta digital wilkerstat: peta wilayah kerja statistik yang dipakai BPS untuk pencacahan."
                                                        },
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "**Silastik:** Sistem Informasi Layanan Statistik (silastik.bps.go.id) untuk transaksi pembelian data dan konsultasi online.",
                                                            "plain":  "Silastik: Sistem Informasi Layanan Statistik (silastik.bps.go.id) untuk transaksi pembelian data dan konsultasi online."
                                                        },
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "**Romantik:** aplikasi Rekomendasi Kegiatan Statistik (romantik.web.bps.go.id) untuk instansi pemerintah yang akan menyelenggarakan survei sektoral.",
                                                            "plain":  "Romantik: aplikasi Rekomendasi Kegiatan Statistik (romantik.web.bps.go.id) untuk instansi pemerintah yang akan menyelenggarakan survei sektoral."
                                                        },
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "**SKD:** Survei Kebutuhan Data, survei kepada konsumen tentang data yang dicari dan kepuasan terhadap layanan.",
                                                            "plain":  "SKD: Survei Kebutuhan Data, survei kepada konsumen tentang data yang dicari dan kepuasan terhadap layanan."
                                                        },
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "**SKM:** Survei Kepuasan Masyarakat terhadap unit layanan publik.",
                                                            "plain":  "SKM: Survei Kepuasan Masyarakat terhadap unit layanan publik."
                                                        },
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "**PNBP:** Penerimaan Negara Bukan Pajak, yaitu tarif resmi untuk produk BPS yang berbayar.",
                                                            "plain":  "PNBP: Penerimaan Negara Bukan Pajak, yaitu tarif resmi untuk produk BPS yang berbayar."
                                                        },
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "**SPPD:** Surat Perjanjian Penggunaan Data, wajib untuk pembelian data mikro.",
                                                            "plain":  "SPPD: Surat Perjanjian Penggunaan Data, wajib untuk pembelian data mikro."
                                                        },
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "**ARC:** Advance Release Calendar, jadwal rilis data resmi BPS.",
                                                            "plain":  "ARC: Advance Release Calendar, jadwal rilis data resmi BPS."
                                                        }
                                                    ],
                                         "plainText":  "PST (Pelayanan Statistik Terpadu): unit layanan satu pintu BPS untuk perpustakaan, konsultasi, penjualan produk statistik, dan rekomendasi kegiatan statistik.\nKonsumen: setiap orang atau instansi yang menggunakan layanan PST, baik datang langsung maupun online.\nPublikasi: buku atau laporan statistik terbitan BPS, tersedia cetak dan elektronik (PDF).\nTabel statistik: data agregat yang tersaji di website BPS, berupa tabel statis maupun tabel dinamis.\nData mikro: data pada tingkat unit (rumah tangga, individu, usaha) hasil sensus atau survei yang sudah dianonimkan, dan hanya bisa diperoleh lewat pembelian resmi.\nPeta digital wilkerstat: peta wilayah kerja statistik yang dipakai BPS untuk pencacahan.\nSilastik: Sistem Informasi Layanan Statistik (silastik.bps.go.id) untuk transaksi pembelian data dan konsultasi online.\nRomantik: aplikasi Rekomendasi Kegiatan Statistik (romantik.web.bps.go.id) untuk instansi pemerintah yang akan menyelenggarakan survei sektoral.\nSKD: Survei Kebutuhan Data, survei kepada konsumen tentang data yang dicari dan kepuasan terhadap layanan.\nSKM: Survei Kepuasan Masyarakat terhadap unit layanan publik.\nPNBP: Penerimaan Negara Bukan Pajak, yaitu tarif resmi untuk produk BPS yang berbayar.\nSPPD: Surat Perjanjian Penggunaan Data, wajib untuk pembelian data mikro.\nARC: Advance Release Calendar, jadwal rilis data resmi BPS."
                                     },
                                     {
                                         "id":  "bab-01-03",
                                         "nomor":  "03",
                                         "bagianNomor":  "01",
                                         "bagianJudul":  "Pendahuluan",
                                         "jenis":  "SOP",
                                         "judul":  "Peran dan tanggung jawab",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "**Petugas front office:**",
                                                            "plain":  "Petugas front office:"
                                                        },
                                                        {
                                                            "type":  "ul",
                                                            "items":  [
                                                                          "Menyambut konsumen, membantu pengisian buku tamu, dan menggali kebutuhan data.",
                                                                          "Melayani permintaan sederhana: mencarikan tabel di website, publikasi, atau koleksi perpustakaan.",
                                                                          "Meneruskan permintaan yang lebih teknis ke petugas konsultasi."
                                                                      ]
                                                        },
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "**Petugas konsultasi:**",
                                                            "plain":  "Petugas konsultasi:"
                                                        },
                                                        {
                                                            "type":  "ul",
                                                            "items":  [
                                                                          "Menjelaskan konsep, definisi, dan metodologi data BPS.",
                                                                          "Mencari data pengganti jika data yang diminta tidak tersedia.",
                                                                          "Memandu transaksi di Silastik dan pengajuan Romantik."
                                                                      ]
                                                        },
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "**Subject matter (fungsi teknis):**",
                                                            "plain":  "Subject matter (fungsi teknis):"
                                                        },
                                                        {
                                                            "type":  "ul",
                                                            "items":  [
                                                                          "Menjawab pertanyaan substansi yang tidak bisa dijawab petugas PST.",
                                                                          "Memeriksa kesesuaian data sebelum diberikan untuk permintaan khusus."
                                                                      ]
                                                        },
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "**Supervisor PST:**",
                                                            "plain":  "Supervisor PST:"
                                                        },
                                                        {
                                                            "type":  "ul",
                                                            "items":  [
                                                                          "Memantau antrean, kualitas layanan, dan laporan harian.",
                                                                          "Menangani pengaduan dan kasus yang perlu keputusan pimpinan."
                                                                      ]
                                                        }
                                                    ],
                                         "plainText":  "Petugas front office:\nMenyambut konsumen, membantu pengisian buku tamu, dan menggali kebutuhan data.\nMelayani permintaan sederhana: mencarikan tabel di website, publikasi, atau koleksi perpustakaan.\nMeneruskan permintaan yang lebih teknis ke petugas konsultasi.\nPetugas konsultasi:\nMenjelaskan konsep, definisi, dan metodologi data BPS.\nMencari data pengganti jika data yang diminta tidak tersedia.\nMemandu transaksi di Silastik dan pengajuan Romantik.\nSubject matter (fungsi teknis):\nMenjawab pertanyaan substansi yang tidak bisa dijawab petugas PST.\nMemeriksa kesesuaian data sebelum diberikan untuk permintaan khusus.\nSupervisor PST:\nMemantau antrean, kualitas layanan, dan laporan harian.\nMenangani pengaduan dan kasus yang perlu keputusan pimpinan."
                                     }
                                 ]
                   },
                   {
                       "id":  "bagian-02",
                       "nomor":  "02",
                       "judul":  "Persiapan \u0026 Etika",
                       "kategori":  "SOP",
                       "topik":  [
                                     {
                                         "id":  "bab-02-04",
                                         "nomor":  "04",
                                         "bagianNomor":  "02",
                                         "bagianJudul":  "Persiapan \u0026 Etika",
                                         "jenis":  "SOP",
                                         "judul":  "Persiapan harian",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "callout",
                                                            "variant":  "goal",
                                                            "text":  "**Tujuan:** ruang PST siap melayani tepat saat jam layanan dibuka.",
                                                            "plain":  "Tujuan: ruang PST siap melayani tepat saat jam layanan dibuka."
                                                        },
                                                        {
                                                            "type":  "ol",
                                                            "items":  [
                                                                          "Datang paling lambat 15 menit sebelum jam layanan dibuka.",
                                                                          "Nyalakan komputer layanan, cek koneksi internet, dan pastikan bisa membuka bonekab.bps.go.id, pst.bps.go.id, dan silastik.bps.go.id.",
                                                                          "Siapkan buku tamu elektronik atau tautan registrasi, serta lembar SKD/SKM bila masih dipakai.",
                                                                          "Rapikan rak publikasi dan pastikan publikasi terbaru (misalnya Kabupaten Bone Dalam Angka dan Kecamatan Dalam Angka) sudah dipajang.",
                                                                          "Cek ponsel atau WhatsApp layanan PST dan email, balas pesan yang masuk di luar jam layanan.",
                                                                          "Pastikan papan informasi berisi jam layanan, alur layanan, tarif, dan maklumat pelayanan terpasang jelas.",
                                                                          "Isi checklist harian petugas (lihat Lampiran 59)."
                                                                      ]
                                                        },
                                                        {
                                                            "type":  "callout",
                                                            "variant":  "schedule",
                                                            "text":  "**Jam layanan:** Senin sampai Jumat pukul 08.00 sampai 15.30 WITA, istirahat 12.00 sampai 13.00 WITA, kecuali hari libur nasional dan cuti bersama. (Konfirmasi dengan maklumat pelayanan BPS Kabupaten Bone yang berlaku.)",
                                                            "plain":  "Jam layanan: Senin sampai Jumat pukul 08.00 sampai 15.30 WITA, istirahat 12.00 sampai 13.00 WITA, kecuali hari libur nasional dan cuti bersama. (Konfirmasi dengan maklumat pelayanan BPS Kabupaten Bone yang berlaku.)"
                                                        }
                                                    ],
                                         "plainText":  "Tujuan: ruang PST siap melayani tepat saat jam layanan dibuka.\nDatang paling lambat 15 menit sebelum jam layanan dibuka.\nNyalakan komputer layanan, cek koneksi internet, dan pastikan bisa membuka bonekab.bps.go.id, pst.bps.go.id, dan silastik.bps.go.id.\nSiapkan buku tamu elektronik atau tautan registrasi, serta lembar SKD/SKM bila masih dipakai.\nRapikan rak publikasi dan pastikan publikasi terbaru (misalnya Kabupaten Bone Dalam Angka dan Kecamatan Dalam Angka) sudah dipajang.\nCek ponsel atau WhatsApp layanan PST dan email, balas pesan yang masuk di luar jam layanan.\nPastikan papan informasi berisi jam layanan, alur layanan, tarif, dan maklumat pelayanan terpasang jelas.\nIsi checklist harian petugas (lihat Lampiran 59).\nJam layanan: Senin sampai Jumat pukul 08.00 sampai 15.30 WITA, istirahat 12.00 sampai 13.00 WITA, kecuali hari libur nasional dan cuti bersama. (Konfirmasi dengan maklumat pelayanan BPS Kabupaten Bone yang berlaku.)"
                                     },
                                     {
                                         "id":  "bab-02-05",
                                         "nomor":  "05",
                                         "bagianNomor":  "02",
                                         "bagianJudul":  "Persiapan \u0026 Etika",
                                         "jenis":  "SOP",
                                         "judul":  "Standar penampilan dan etika petugas",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "callout",
                                                            "variant":  "goal",
                                                            "text":  "**Tujuan:** setiap konsumen merasakan layanan yang profesional dan sesuai nilai BerAKHLAK.",
                                                            "plain":  "Tujuan: setiap konsumen merasakan layanan yang profesional dan sesuai nilai BerAKHLAK."
                                                        },
                                                        {
                                                            "type":  "ul",
                                                            "items":  [
                                                                          "Berpakaian rapi sesuai ketentuan seragam hari itu dan memakai tanda pengenal.",
                                                                          "Menyapa dalam 5 detik pertama, berdiri atau menegakkan badan, tersenyum, dan memperkenalkan diri.",
                                                                          "Memakai bahasa Indonesia yang sopan; boleh memakai bahasa daerah bila konsumen lebih nyaman, tetapi istilah statistik tetap dijelaskan dengan benar.",
                                                                          "Tidak bermain ponsel untuk urusan pribadi saat ada konsumen.",
                                                                          "Tidak menjanjikan data yang belum pasti tersedia.",
                                                                          "Tidak menerima imbalan, hadiah, atau bayaran di luar tarif resmi dalam bentuk apa pun.",
                                                                          "Tidak memberikan data atau informasi yang belum dirilis resmi.",
                                                                          "Bersikap netral: tidak memberi komentar politik atas data, terutama data kemiskinan, pengangguran, dan pertumbuhan ekonomi."
                                                                      ]
                                                        }
                                                    ],
                                         "plainText":  "Tujuan: setiap konsumen merasakan layanan yang profesional dan sesuai nilai BerAKHLAK.\nBerpakaian rapi sesuai ketentuan seragam hari itu dan memakai tanda pengenal.\nMenyapa dalam 5 detik pertama, berdiri atau menegakkan badan, tersenyum, dan memperkenalkan diri.\nMemakai bahasa Indonesia yang sopan; boleh memakai bahasa daerah bila konsumen lebih nyaman, tetapi istilah statistik tetap dijelaskan dengan benar.\nTidak bermain ponsel untuk urusan pribadi saat ada konsumen.\nTidak menjanjikan data yang belum pasti tersedia.\nTidak menerima imbalan, hadiah, atau bayaran di luar tarif resmi dalam bentuk apa pun.\nTidak memberikan data atau informasi yang belum dirilis resmi.\nBersikap netral: tidak memberi komentar politik atas data, terutama data kemiskinan, pengangguran, dan pertumbuhan ekonomi."
                                     }
                                 ]
                   },
                   {
                       "id":  "bagian-03",
                       "nomor":  "03",
                       "judul":  "Alur Layanan Inti",
                       "kategori":  "SOP",
                       "topik":  [
                                     {
                                         "id":  "bab-03-06",
                                         "nomor":  "06",
                                         "bagianNomor":  "03",
                                         "bagianJudul":  "Alur Layanan Inti",
                                         "jenis":  "SOP",
                                         "judul":  "Penerimaan tamu",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "callout",
                                                            "variant":  "goal",
                                                            "text":  "**Tujuan:** setiap konsumen tercatat dan diarahkan ke layanan yang tepat.",
                                                            "plain":  "Tujuan: setiap konsumen tercatat dan diarahkan ke layanan yang tepat."
                                                        },
                                                        {
                                                            "type":  "ol",
                                                            "items":  [
                                                                          "Sapa konsumen: \"Selamat pagi, Bapak/Ibu. Selamat datang di PST BPS Kabupaten Bone. Ada yang bisa kami bantu?\"",
                                                                          "Persilakan duduk dan minta konsumen mengisi buku tamu elektronik. Bantu bila konsumen kesulitan.",
                                                                          "Minta konsumen menunjukkan kartu identitas yang masih berlaku dan alamat email aktif (dibutuhkan untuk layanan lanjutan dan pengiriman data).",
                                                                          "Tanyakan keperluan secara singkat, lalu tentukan jenis layanan: perpustakaan, konsultasi, pembelian produk, atau rekomendasi kegiatan statistik.",
                                                                          "Jika ada antrean, berikan nomor antrean dan perkiraan waktu tunggu.",
                                                                          "Layani sendiri bila permintaan sederhana, atau antarkan ke petugas konsultasi bila perlu penanganan teknis."
                                                                      ]
                                                        }
                                                    ],
                                         "plainText":  "Tujuan: setiap konsumen tercatat dan diarahkan ke layanan yang tepat.\nSapa konsumen: \"Selamat pagi, Bapak/Ibu. Selamat datang di PST BPS Kabupaten Bone. Ada yang bisa kami bantu?\"\nPersilakan duduk dan minta konsumen mengisi buku tamu elektronik. Bantu bila konsumen kesulitan.\nMinta konsumen menunjukkan kartu identitas yang masih berlaku dan alamat email aktif (dibutuhkan untuk layanan lanjutan dan pengiriman data).\nTanyakan keperluan secara singkat, lalu tentukan jenis layanan: perpustakaan, konsultasi, pembelian produk, atau rekomendasi kegiatan statistik.\nJika ada antrean, berikan nomor antrean dan perkiraan waktu tunggu.\nLayani sendiri bila permintaan sederhana, atau antarkan ke petugas konsultasi bila perlu penanganan teknis."
                                     },
                                     {
                                         "id":  "bab-03-07",
                                         "nomor":  "07",
                                         "bagianNomor":  "03",
                                         "bagianJudul":  "Alur Layanan Inti",
                                         "jenis":  "SOP",
                                         "judul":  "Identifikasi kebutuhan data",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "callout",
                                                            "variant":  "goal",
                                                            "text":  "**Tujuan:** petugas paham persis data apa yang dicari sebelum mulai mencari.",
                                                            "plain":  "Tujuan: petugas paham persis data apa yang dicari sebelum mulai mencari."
                                                        },
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "Tanyakan lima hal berikut dan catat jawabannya:",
                                                            "plain":  "Tanyakan lima hal berikut dan catat jawabannya:"
                                                        },
                                                        {
                                                            "type":  "ol",
                                                            "items":  [
                                                                          "**Jenis data:** topik apa (penduduk, kemiskinan, pertanian, harga, PDRB, dan sebagainya)?",
                                                                          "**Level wilayah:** kabupaten, kecamatan, atau desa? Hasil SKD 2025 BPS Kabupaten Bone menunjukkan 72,6 persen kebutuhan data konsumen ada di level kabupaten.",
                                                                          "**Periode:** tahun berapa, dan perlu satu tahun atau series beberapa tahun?",
                                                                          "**Tujuan penggunaan:** perencanaan, skripsi, penelitian, berita, atau usaha? Tujuan menentukan data pengganti yang paling cocok bila data utama tidak ada.",
                                                                          "**Format:** cukup dilihat, difoto, PDF, Excel, atau perlu cetak?"
                                                                      ]
                                                        },
                                                        {
                                                            "type":  "callout",
                                                            "variant":  "warning",
                                                            "text":  "**Perhatikan:** ulangi kembali kebutuhan konsumen dengan kalimat petugas sendiri (\"Jadi Bapak/Ibu butuh data ... untuk tahun ..., betul?\") sebelum mulai mencari.",
                                                            "plain":  "Perhatikan: ulangi kembali kebutuhan konsumen dengan kalimat petugas sendiri (\"Jadi Bapak/Ibu butuh data ... untuk tahun ..., betul?\") sebelum mulai mencari."
                                                        }
                                                    ],
                                         "plainText":  "Tujuan: petugas paham persis data apa yang dicari sebelum mulai mencari.\nTanyakan lima hal berikut dan catat jawabannya:\nJenis data: topik apa (penduduk, kemiskinan, pertanian, harga, PDRB, dan sebagainya)?\nLevel wilayah: kabupaten, kecamatan, atau desa? Hasil SKD 2025 BPS Kabupaten Bone menunjukkan 72,6 persen kebutuhan data konsumen ada di level kabupaten.\nPeriode: tahun berapa, dan perlu satu tahun atau series beberapa tahun?\nTujuan penggunaan: perencanaan, skripsi, penelitian, berita, atau usaha? Tujuan menentukan data pengganti yang paling cocok bila data utama tidak ada.\nFormat: cukup dilihat, difoto, PDF, Excel, atau perlu cetak?\nPerhatikan: ulangi kembali kebutuhan konsumen dengan kalimat petugas sendiri (\"Jadi Bapak/Ibu butuh data ... untuk tahun ..., betul?\") sebelum mulai mencari."
                                     },
                                     {
                                         "id":  "bab-03-08",
                                         "nomor":  "08",
                                         "bagianNomor":  "03",
                                         "bagianJudul":  "Alur Layanan Inti",
                                         "jenis":  "SOP",
                                         "judul":  "Layanan perpustakaan",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "callout",
                                                            "variant":  "goal",
                                                            "text":  "**Tujuan:** konsumen dapat membaca dan memanfaatkan koleksi publikasi BPS.",
                                                            "plain":  "Tujuan: konsumen dapat membaca dan memanfaatkan koleksi publikasi BPS."
                                                        },
                                                        {
                                                            "type":  "ol",
                                                            "items":  [
                                                                          "Tanyakan judul atau topik publikasi yang dicari.",
                                                                          "Cari di rak koleksi cetak atau katalog perpustakaan online (perpustakaan.bps.go.id).",
                                                                          "Persilakan konsumen membaca di ruang PST. Publikasi cetak tidak dibawa pulang kecuali dibeli.",
                                                                          "Jika konsumen ingin menyimpan, arahkan untuk mengunduh versi PDF gratis di website BPS atau memfoto halaman yang dibutuhkan.",
                                                                          "Kembalikan publikasi ke rak setelah konsumen selesai."
                                                                      ]
                                                        }
                                                    ],
                                         "plainText":  "Tujuan: konsumen dapat membaca dan memanfaatkan koleksi publikasi BPS.\nTanyakan judul atau topik publikasi yang dicari.\nCari di rak koleksi cetak atau katalog perpustakaan online (perpustakaan.bps.go.id).\nPersilakan konsumen membaca di ruang PST. Publikasi cetak tidak dibawa pulang kecuali dibeli.\nJika konsumen ingin menyimpan, arahkan untuk mengunduh versi PDF gratis di website BPS atau memfoto halaman yang dibutuhkan.\nKembalikan publikasi ke rak setelah konsumen selesai."
                                     },
                                     {
                                         "id":  "bab-03-09",
                                         "nomor":  "09",
                                         "bagianNomor":  "03",
                                         "bagianJudul":  "Alur Layanan Inti",
                                         "jenis":  "SOP",
                                         "judul":  "Konsultasi statistik datang langsung",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "callout",
                                                            "variant":  "goal",
                                                            "text":  "**Tujuan:** konsumen pulang dengan data yang dibutuhkan atau tahu jalan untuk mendapatkannya.",
                                                            "plain":  "Tujuan: konsumen pulang dengan data yang dibutuhkan atau tahu jalan untuk mendapatkannya."
                                                        },
                                                        {
                                                            "type":  "ol",
                                                            "items":  [
                                                                          "Lakukan identifikasi kebutuhan (SOP 07).",
                                                                          "Cari data dengan urutan: tabel di bonekab.bps.go.id, publikasi (Kabupaten Bone Dalam Angka, Kecamatan Dalam Angka, publikasi tematik), lalu Berita Resmi Statistik.",
                                                                          "Tunjukkan langsung di layar dan jelaskan sumber, tahun, dan catatan teknis tabel.",
                                                                          "Jelaskan konsep dan definisi yang relevan, misalnya beda penduduk dan rumah tangga, atau beda PDRB atas dasar harga berlaku dan harga konstan.",
                                                                          "Jika pertanyaan di luar kemampuan petugas, hubungi subject matter terkait (Lampiran 56) dan sampaikan perkiraan waktu jawaban kepada konsumen.",
                                                                          "Kirimkan data atau tautan lewat email atau WhatsApp layanan bila konsumen meminta.",
                                                                          "Catat hasil konsultasi: data diperoleh dan sesuai, diperoleh tetapi tidak sesuai, atau belum diperoleh."
                                                                      ]
                                                        }
                                                    ],
                                         "plainText":  "Tujuan: konsumen pulang dengan data yang dibutuhkan atau tahu jalan untuk mendapatkannya.\nLakukan identifikasi kebutuhan (SOP 07).\nCari data dengan urutan: tabel di bonekab.bps.go.id, publikasi (Kabupaten Bone Dalam Angka, Kecamatan Dalam Angka, publikasi tematik), lalu Berita Resmi Statistik.\nTunjukkan langsung di layar dan jelaskan sumber, tahun, dan catatan teknis tabel.\nJelaskan konsep dan definisi yang relevan, misalnya beda penduduk dan rumah tangga, atau beda PDRB atas dasar harga berlaku dan harga konstan.\nJika pertanyaan di luar kemampuan petugas, hubungi subject matter terkait (Lampiran 56) dan sampaikan perkiraan waktu jawaban kepada konsumen.\nKirimkan data atau tautan lewat email atau WhatsApp layanan bila konsumen meminta.\nCatat hasil konsultasi: data diperoleh dan sesuai, diperoleh tetapi tidak sesuai, atau belum diperoleh."
                                     },
                                     {
                                         "id":  "bab-03-10",
                                         "nomor":  "10",
                                         "bagianNomor":  "03",
                                         "bagianJudul":  "Alur Layanan Inti",
                                         "jenis":  "SOP",
                                         "judul":  "Konsultasi statistik online",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "callout",
                                                            "variant":  "goal",
                                                            "text":  "**Tujuan:** pertanyaan yang masuk lewat WhatsApp, email, Silastik, atau pst.bps.go.id terjawab dengan standar yang sama dengan layanan tatap muka.",
                                                            "plain":  "Tujuan: pertanyaan yang masuk lewat WhatsApp, email, Silastik, atau pst.bps.go.id terjawab dengan standar yang sama dengan layanan tatap muka."
                                                        },
                                                        {
                                                            "type":  "ol",
                                                            "items":  [
                                                                          "Cek kanal online minimal tiga kali sehari: pagi saat buka, setelah istirahat, dan sebelum tutup.",
                                                                          "Balas salam dan konfirmasi pesan sudah diterima, meskipun jawaban lengkap belum siap.",
                                                                          "Lakukan identifikasi kebutuhan lewat chat dengan lima pertanyaan pada SOP 07.",
                                                                          "Kirimkan tautan tabel atau publikasi, bukan hanya tangkapan layar, supaya konsumen bisa mengutip sumbernya.",
                                                                          "Untuk pembelian data atau konsultasi teknis yang panjang, arahkan ke Silastik supaya transaksi tercatat.",
                                                                          "Gunakan template balasan pada Lampiran 57 agar nada dan isi seragam."
                                                                      ]
                                                        },
                                                        {
                                                            "type":  "callout",
                                                            "variant":  "warning",
                                                            "text":  "**Perhatikan:** jangan mengirim data mikro, dokumen internal, atau data yang belum rilis lewat chat pribadi.",
                                                            "plain":  "Perhatikan: jangan mengirim data mikro, dokumen internal, atau data yang belum rilis lewat chat pribadi."
                                                        }
                                                    ],
                                         "plainText":  "Tujuan: pertanyaan yang masuk lewat WhatsApp, email, Silastik, atau pst.bps.go.id terjawab dengan standar yang sama dengan layanan tatap muka.\nCek kanal online minimal tiga kali sehari: pagi saat buka, setelah istirahat, dan sebelum tutup.\nBalas salam dan konfirmasi pesan sudah diterima, meskipun jawaban lengkap belum siap.\nLakukan identifikasi kebutuhan lewat chat dengan lima pertanyaan pada SOP 07.\nKirimkan tautan tabel atau publikasi, bukan hanya tangkapan layar, supaya konsumen bisa mengutip sumbernya.\nUntuk pembelian data atau konsultasi teknis yang panjang, arahkan ke Silastik supaya transaksi tercatat.\nGunakan template balasan pada Lampiran 57 agar nada dan isi seragam.\nPerhatikan: jangan mengirim data mikro, dokumen internal, atau data yang belum rilis lewat chat pribadi."
                                     },
                                     {
                                         "id":  "bab-03-11",
                                         "nomor":  "11",
                                         "bagianNomor":  "03",
                                         "bagianJudul":  "Alur Layanan Inti",
                                         "jenis":  "SOP",
                                         "judul":  "Penjualan publikasi",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "callout",
                                                            "variant":  "goal",
                                                            "text":  "**Tujuan:** konsumen memperoleh publikasi cetak atau elektronik sesuai tarif resmi.",
                                                            "plain":  "Tujuan: konsumen memperoleh publikasi cetak atau elektronik sesuai tarif resmi."
                                                        },
                                                        {
                                                            "type":  "ol",
                                                            "items":  [
                                                                          "Pastikan publikasi yang diminta memang tidak tersedia gratis dalam bentuk PDF di website. Jika tersedia, informasikan dulu ke konsumen.",
                                                                          "Bila konsumen tetap ingin membeli versi cetak atau elektronik, bantu membuat transaksi di silastik.bps.go.id.",
                                                                          "Jelaskan tarif sesuai PP Nomor 13 Tahun 2024 sebelum transaksi dilanjutkan.",
                                                                          "Bantu konsumen membayar melalui kode billing yang terbit dari sistem.",
                                                                          "Serahkan publikasi atau tautan unduhan setelah pembayaran terverifikasi, beserta kuitansi."
                                                                      ]
                                                        }
                                                    ],
                                         "plainText":  "Tujuan: konsumen memperoleh publikasi cetak atau elektronik sesuai tarif resmi.\nPastikan publikasi yang diminta memang tidak tersedia gratis dalam bentuk PDF di website. Jika tersedia, informasikan dulu ke konsumen.\nBila konsumen tetap ingin membeli versi cetak atau elektronik, bantu membuat transaksi di silastik.bps.go.id.\nJelaskan tarif sesuai PP Nomor 13 Tahun 2024 sebelum transaksi dilanjutkan.\nBantu konsumen membayar melalui kode billing yang terbit dari sistem.\nSerahkan publikasi atau tautan unduhan setelah pembayaran terverifikasi, beserta kuitansi."
                                     },
                                     {
                                         "id":  "bab-03-12",
                                         "nomor":  "12",
                                         "bagianNomor":  "03",
                                         "bagianJudul":  "Alur Layanan Inti",
                                         "jenis":  "SOP",
                                         "judul":  "Penjualan data mikro dan peta digital wilkerstat",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "callout",
                                                            "variant":  "goal",
                                                            "text":  "**Tujuan:** pembelian data mikro dan peta digital berjalan sesuai prosedur dan aman dari sisi kerahasiaan.",
                                                            "plain":  "Tujuan: pembelian data mikro dan peta digital berjalan sesuai prosedur dan aman dari sisi kerahasiaan."
                                                        },
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "**Persyaratan konsumen:**",
                                                            "plain":  "Persyaratan konsumen:"
                                                        },
                                                        {
                                                            "type":  "ul",
                                                            "items":  [
                                                                          "Kartu identitas yang masih berlaku dan email aktif.",
                                                                          "Akun terdaftar di silastik.bps.go.id.",
                                                                          "Abstraksi atau rancangan penggunaan data (tujuan, variabel, cakupan wilayah, rentang waktu).",
                                                                          "Menyetujui syarat penjualan (format, biaya, media) dan menandatangani SPPD."
                                                                      ]
                                                        },
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "**Langkah:**",
                                                            "plain":  "Langkah:"
                                                        },
                                                        {
                                                            "type":  "ol",
                                                            "items":  [
                                                                          "Bantu konsumen mendaftar atau masuk ke Silastik.",
                                                                          "Cek metadata data mikro di katalog Silastik bersama konsumen: pastikan variabel dan level wilayah yang dibutuhkan memang ada.",
                                                                          "Bantu konsumen memasukkan permintaan ke keranjang dan melengkapi abstraksi.",
                                                                          "Teruskan permintaan ke petugas pengolah. Permintaan dilayani paling lama 10 hari kerja setelah permintaan jelas dan persyaratan lengkap, tergantung kompleksitas.",
                                                                          "Informasikan invoice dan tata cara pembayaran kode billing.",
                                                                          "Setelah pembayaran terverifikasi dan SPPD ditandatangani, data dikirim melalui sistem."
                                                                      ]
                                                        },
                                                        {
                                                            "type":  "callout",
                                                            "variant":  "warning",
                                                            "text":  "**Perhatikan:** jelaskan bahwa data mikro hanya boleh dipakai sesuai abstraksi dan tidak boleh dibagikan ulang.",
                                                            "plain":  "Perhatikan: jelaskan bahwa data mikro hanya boleh dipakai sesuai abstraksi dan tidak boleh dibagikan ulang."
                                                        }
                                                    ],
                                         "plainText":  "Tujuan: pembelian data mikro dan peta digital berjalan sesuai prosedur dan aman dari sisi kerahasiaan.\nPersyaratan konsumen:\nKartu identitas yang masih berlaku dan email aktif.\nAkun terdaftar di silastik.bps.go.id.\nAbstraksi atau rancangan penggunaan data (tujuan, variabel, cakupan wilayah, rentang waktu).\nMenyetujui syarat penjualan (format, biaya, media) dan menandatangani SPPD.\nLangkah:\nBantu konsumen mendaftar atau masuk ke Silastik.\nCek metadata data mikro di katalog Silastik bersama konsumen: pastikan variabel dan level wilayah yang dibutuhkan memang ada.\nBantu konsumen memasukkan permintaan ke keranjang dan melengkapi abstraksi.\nTeruskan permintaan ke petugas pengolah. Permintaan dilayani paling lama 10 hari kerja setelah permintaan jelas dan persyaratan lengkap, tergantung kompleksitas.\nInformasikan invoice dan tata cara pembayaran kode billing.\nSetelah pembayaran terverifikasi dan SPPD ditandatangani, data dikirim melalui sistem.\nPerhatikan: jelaskan bahwa data mikro hanya boleh dipakai sesuai abstraksi dan tidak boleh dibagikan ulang."
                                     },
                                     {
                                         "id":  "bab-03-13",
                                         "nomor":  "13",
                                         "bagianNomor":  "03",
                                         "bagianJudul":  "Alur Layanan Inti",
                                         "jenis":  "SOP",
                                         "judul":  "Rekomendasi kegiatan statistik (Romantik)",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "callout",
                                                            "variant":  "goal",
                                                            "text":  "**Tujuan:** instansi pemerintah yang akan menyelenggarakan survei sektoral mendapat rekomendasi dari BPS sesuai ketentuan.",
                                                            "plain":  "Tujuan: instansi pemerintah yang akan menyelenggarakan survei sektoral mendapat rekomendasi dari BPS sesuai ketentuan."
                                                        },
                                                        {
                                                            "type":  "ol",
                                                            "items":  [
                                                                          "Pastikan pemohon adalah instansi pemerintah penyelenggara kegiatan statistik sektoral (misalnya OPD di Kabupaten Bone).",
                                                                          "Arahkan pemohon membuat akun dengan email aktif di romantik.web.bps.go.id.",
                                                                          "Jelaskan bahwa pemohon mengisi Formulir Rekomendasi Kegiatan Statistik Sektoral beserta rancangan kegiatan dan kuesionernya.",
                                                                          "Jika pemohon datang dengan berkas cetak, petugas BPS membantu merekam rancangan ke Romantik.",
                                                                          "Informasikan bahwa hasil pemeriksaan dikirim lewat email paling lama 15 hari kerja sejak formulir terekam lengkap. Jika perlu perbaikan, formulir dikembalikan ke pemohon.",
                                                                          "Bila layak, BPS menerbitkan surat rekomendasi yang wajib diikuti penyelenggara."
                                                                      ]
                                                        }
                                                    ],
                                         "plainText":  "Tujuan: instansi pemerintah yang akan menyelenggarakan survei sektoral mendapat rekomendasi dari BPS sesuai ketentuan.\nPastikan pemohon adalah instansi pemerintah penyelenggara kegiatan statistik sektoral (misalnya OPD di Kabupaten Bone).\nArahkan pemohon membuat akun dengan email aktif di romantik.web.bps.go.id.\nJelaskan bahwa pemohon mengisi Formulir Rekomendasi Kegiatan Statistik Sektoral beserta rancangan kegiatan dan kuesionernya.\nJika pemohon datang dengan berkas cetak, petugas BPS membantu merekam rancangan ke Romantik.\nInformasikan bahwa hasil pemeriksaan dikirim lewat email paling lama 15 hari kerja sejak formulir terekam lengkap. Jika perlu perbaikan, formulir dikembalikan ke pemohon.\nBila layak, BPS menerbitkan surat rekomendasi yang wajib diikuti penyelenggara."
                                     },
                                     {
                                         "id":  "bab-03-14",
                                         "nomor":  "14",
                                         "bagianNomor":  "03",
                                         "bagianJudul":  "Alur Layanan Inti",
                                         "jenis":  "SOP",
                                         "judul":  "Pendampingan mencari data di website dan AllStat",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "callout",
                                                            "variant":  "goal",
                                                            "text":  "**Tujuan:** konsumen bisa mencari data sendiri di kunjungan berikutnya. Ini penting karena di SKD 2025 BPS Kabupaten Bone, akses produk statistik lewat website adalah layanan yang paling banyak dipakai konsumen (31,25 persen), setara dengan konsultasi statistik.",
                                                            "plain":  "Tujuan: konsumen bisa mencari data sendiri di kunjungan berikutnya. Ini penting karena di SKD 2025 BPS Kabupaten Bone, akses produk statistik lewat website adalah layanan yang paling banyak dipakai konsumen (31,25 persen), setara dengan konsultasi statistik."
                                                        },
                                                        {
                                                            "type":  "ol",
                                                            "items":  [
                                                                          "Buka bonekab.bps.go.id bersama konsumen di layar yang bisa dilihat berdua.",
                                                                          "Tunjukkan tiga menu utama: Tabel Statistik (tabel statis dan dinamis), Publikasi, dan Berita Resmi Statistik.",
                                                                          "Praktikkan pencarian dengan kata kunci dari kebutuhan konsumen sendiri.",
                                                                          "Tunjukkan cara mengunduh tabel ke Excel dan publikasi ke PDF.",
                                                                          "Kenalkan aplikasi AllStat BPS di ponsel (Android dan iOS) untuk akses cepat.",
                                                                          "Tutup dengan memberikan kontak WhatsApp layanan bila konsumen menemui kesulitan."
                                                                      ]
                                                        }
                                                    ],
                                         "plainText":  "Tujuan: konsumen bisa mencari data sendiri di kunjungan berikutnya. Ini penting karena di SKD 2025 BPS Kabupaten Bone, akses produk statistik lewat website adalah layanan yang paling banyak dipakai konsumen (31,25 persen), setara dengan konsultasi statistik.\nBuka bonekab.bps.go.id bersama konsumen di layar yang bisa dilihat berdua.\nTunjukkan tiga menu utama: Tabel Statistik (tabel statis dan dinamis), Publikasi, dan Berita Resmi Statistik.\nPraktikkan pencarian dengan kata kunci dari kebutuhan konsumen sendiri.\nTunjukkan cara mengunduh tabel ke Excel dan publikasi ke PDF.\nKenalkan aplikasi AllStat BPS di ponsel (Android dan iOS) untuk akses cepat.\nTutup dengan memberikan kontak WhatsApp layanan bila konsumen menemui kesulitan."
                                     },
                                     {
                                         "id":  "bab-03-15",
                                         "nomor":  "15",
                                         "bagianNomor":  "03",
                                         "bagianJudul":  "Alur Layanan Inti",
                                         "jenis":  "SOP",
                                         "judul":  "Permintaan data level kecamatan dan desa",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "callout",
                                                            "variant":  "goal",
                                                            "text":  "**Tujuan:** konsumen yang butuh data wilayah kecil mendapat rujukan yang tepat.",
                                                            "plain":  "Tujuan: konsumen yang butuh data wilayah kecil mendapat rujukan yang tepat."
                                                        },
                                                        {
                                                            "type":  "ol",
                                                            "items":  [
                                                                          "Cek publikasi Kecamatan Dalam Angka 2026 untuk kecamatan yang diminta. BPS Kabupaten Bone menerbitkannya untuk seluruh 27 kecamatan.",
                                                                          "Tunjukkan tabel per desa/kelurahan yang tersedia di publikasi tersebut (penduduk, luas wilayah, fasilitas pendidikan dan kesehatan, dan lainnya).",
                                                                          "Jelaskan bahwa banyak indikator (misalnya angka kemiskinan, IPM, dan PDRB) hanya tersedia sampai level kabupaten karena keterbatasan sampel survei.",
                                                                          "Bila data desa tidak ada di BPS, rujuk ke sumber lain: kantor desa/kelurahan, kantor camat, atau OPD terkait."
                                                                      ]
                                                        }
                                                    ],
                                         "plainText":  "Tujuan: konsumen yang butuh data wilayah kecil mendapat rujukan yang tepat.\nCek publikasi Kecamatan Dalam Angka 2026 untuk kecamatan yang diminta. BPS Kabupaten Bone menerbitkannya untuk seluruh 27 kecamatan.\nTunjukkan tabel per desa/kelurahan yang tersedia di publikasi tersebut (penduduk, luas wilayah, fasilitas pendidikan dan kesehatan, dan lainnya).\nJelaskan bahwa banyak indikator (misalnya angka kemiskinan, IPM, dan PDRB) hanya tersedia sampai level kabupaten karena keterbatasan sampel survei.\nBila data desa tidak ada di BPS, rujuk ke sumber lain: kantor desa/kelurahan, kantor camat, atau OPD terkait."
                                     }
                                 ]
                   },
                   {
                       "id":  "bagian-04",
                       "nomor":  "04",
                       "judul":  "Kasus Khusus",
                       "kategori":  "SOP",
                       "topik":  [
                                     {
                                         "id":  "bab-04-16",
                                         "nomor":  "16",
                                         "bagianNomor":  "04",
                                         "bagianJudul":  "Kasus Khusus",
                                         "jenis":  "SOP",
                                         "judul":  "Data tidak tersedia atau belum dirilis",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "callout",
                                                            "variant":  "goal",
                                                            "text":  "**Tujuan:** konsumen tetap mendapat jalan keluar walau datanya tidak ada. Di SKD 2025, 35,62 persen kebutuhan data konsumen PST BPS Kabupaten Bone masih berstatus belum diperoleh, jadi kasus ini sering terjadi.",
                                                            "plain":  "Tujuan: konsumen tetap mendapat jalan keluar walau datanya tidak ada. Di SKD 2025, 35,62 persen kebutuhan data konsumen PST BPS Kabupaten Bone masih berstatus belum diperoleh, jadi kasus ini sering terjadi."
                                                        },
                                                        {
                                                            "type":  "ol",
                                                            "items":  [
                                                                          "Jelaskan dengan jujur alasannya: belum dirilis, tidak dikumpulkan BPS, atau tidak tersedia pada level wilayah yang diminta.",
                                                                          "Jika belum dirilis, cek jadwal rilis di ARC dan sampaikan perkiraan waktunya.",
                                                                          "Tawarkan data pengganti terdekat: tahun sebelumnya, level wilayah di atasnya, atau indikator lain yang mendekati.",
                                                                          "Jika data dikumpulkan instansi lain, rujuk ke instansi tersebut (contoh: data penduduk menurut administrasi kependudukan ke Disdukcapil).",
                                                                          "Catat permintaan ini sebagai belum diperoleh supaya terekam di SKD dan menjadi masukan bagi BPS."
                                                                      ]
                                                        }
                                                    ],
                                         "plainText":  "Tujuan: konsumen tetap mendapat jalan keluar walau datanya tidak ada. Di SKD 2025, 35,62 persen kebutuhan data konsumen PST BPS Kabupaten Bone masih berstatus belum diperoleh, jadi kasus ini sering terjadi.\nJelaskan dengan jujur alasannya: belum dirilis, tidak dikumpulkan BPS, atau tidak tersedia pada level wilayah yang diminta.\nJika belum dirilis, cek jadwal rilis di ARC dan sampaikan perkiraan waktunya.\nTawarkan data pengganti terdekat: tahun sebelumnya, level wilayah di atasnya, atau indikator lain yang mendekati.\nJika data dikumpulkan instansi lain, rujuk ke instansi tersebut (contoh: data penduduk menurut administrasi kependudukan ke Disdukcapil).\nCatat permintaan ini sebagai belum diperoleh supaya terekam di SKD dan menjadi masukan bagi BPS."
                                     },
                                     {
                                         "id":  "bab-04-17",
                                         "nomor":  "17",
                                         "bagianNomor":  "04",
                                         "bagianJudul":  "Kasus Khusus",
                                         "jenis":  "SOP",
                                         "judul":  "Permintaan data rahasia atau data individu",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "callout",
                                                            "variant":  "goal",
                                                            "text":  "**Tujuan:** kerahasiaan responden selalu terjaga.",
                                                            "plain":  "Tujuan: kerahasiaan responden selalu terjaga."
                                                        },
                                                        {
                                                            "type":  "ol",
                                                            "items":  [
                                                                          "Jelaskan bahwa sesuai Pasal 21 UU Nomor 16 Tahun 1997, BPS wajib menjamin kerahasiaan keterangan yang diberikan responden.",
                                                                          "Tolak dengan sopan permintaan nama, alamat, atau data per rumah tangga/usaha, siapa pun yang meminta, termasuk instansi pemerintah.",
                                                                          "Tawarkan alternatif: data agregat, atau data mikro resmi yang sudah dianonimkan melalui Silastik.",
                                                                          "Jika pemohon mendesak atau membawa surat resmi, laporkan ke supervisor PST."
                                                                      ]
                                                        }
                                                    ],
                                         "plainText":  "Tujuan: kerahasiaan responden selalu terjaga.\nJelaskan bahwa sesuai Pasal 21 UU Nomor 16 Tahun 1997, BPS wajib menjamin kerahasiaan keterangan yang diberikan responden.\nTolak dengan sopan permintaan nama, alamat, atau data per rumah tangga/usaha, siapa pun yang meminta, termasuk instansi pemerintah.\nTawarkan alternatif: data agregat, atau data mikro resmi yang sudah dianonimkan melalui Silastik.\nJika pemohon mendesak atau membawa surat resmi, laporkan ke supervisor PST."
                                     },
                                     {
                                         "id":  "bab-04-18",
                                         "nomor":  "18",
                                         "bagianNomor":  "04",
                                         "bagianJudul":  "Kasus Khusus",
                                         "jenis":  "SOP",
                                         "judul":  "Permintaan dengan surat resmi dari instansi",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "callout",
                                                            "variant":  "goal",
                                                            "text":  "**Tujuan:** surat permintaan data dari instansi ditangani tercatat dan tepat waktu.",
                                                            "plain":  "Tujuan: surat permintaan data dari instansi ditangani tercatat dan tepat waktu."
                                                        },
                                                        {
                                                            "type":  "ol",
                                                            "items":  [
                                                                          "Terima surat dan beri tanda terima.",
                                                                          "Serahkan surat ke bagian umum untuk diagendakan dan didisposisi pimpinan.",
                                                                          "Pantau disposisi sampai ke fungsi teknis yang menyiapkan data.",
                                                                          "Bila data tersedia di website atau publikasi, siapkan jawaban berisi tautan atau salinan tabel, ditandatangani pejabat berwenang.",
                                                                          "Untuk permintaan bersifat tarif nol rupiah, arahkan prosesnya melalui Silastik sesuai Peraturan BPS Nomor 2 Tahun 2019.",
                                                                          "Kirim surat balasan dan arsipkan (template di Lampiran 58)."
                                                                      ]
                                                        }
                                                    ],
                                         "plainText":  "Tujuan: surat permintaan data dari instansi ditangani tercatat dan tepat waktu.\nTerima surat dan beri tanda terima.\nSerahkan surat ke bagian umum untuk diagendakan dan didisposisi pimpinan.\nPantau disposisi sampai ke fungsi teknis yang menyiapkan data.\nBila data tersedia di website atau publikasi, siapkan jawaban berisi tautan atau salinan tabel, ditandatangani pejabat berwenang.\nUntuk permintaan bersifat tarif nol rupiah, arahkan prosesnya melalui Silastik sesuai Peraturan BPS Nomor 2 Tahun 2019.\nKirim surat balasan dan arsipkan (template di Lampiran 58)."
                                     },
                                     {
                                         "id":  "bab-04-19",
                                         "nomor":  "19",
                                         "bagianNomor":  "04",
                                         "bagianJudul":  "Kasus Khusus",
                                         "jenis":  "SOP",
                                         "judul":  "Mahasiswa dan peneliti",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "callout",
                                                            "variant":  "goal",
                                                            "text":  "**Tujuan:** mahasiswa mendapat data yang cocok untuk tugas akhir tanpa membebani prosedur yang tidak perlu.",
                                                            "plain":  "Tujuan: mahasiswa mendapat data yang cocok untuk tugas akhir tanpa membebani prosedur yang tidak perlu."
                                                        },
                                                        {
                                                            "type":  "ol",
                                                            "items":  [
                                                                          "Tanyakan judul atau topik penelitian dan variabel yang dibutuhkan.",
                                                                          "Utamakan data agregat gratis di website dan publikasi. Untuk sebagian besar skripsi, data ini sudah cukup.",
                                                                          "Surat pengantar kampus tidak wajib untuk data yang sudah publik.",
                                                                          "Untuk data mikro, arahkan ke Silastik. Jelaskan peluang tarif nol rupiah untuk kegiatan pendidikan nonkomersial yang diajukan melalui pimpinan institusi pendidikan.",
                                                                          "Berikan contoh cara mengutip sumber data BPS (lihat FAQ 49)."
                                                                      ]
                                                        }
                                                    ],
                                         "plainText":  "Tujuan: mahasiswa mendapat data yang cocok untuk tugas akhir tanpa membebani prosedur yang tidak perlu.\nTanyakan judul atau topik penelitian dan variabel yang dibutuhkan.\nUtamakan data agregat gratis di website dan publikasi. Untuk sebagian besar skripsi, data ini sudah cukup.\nSurat pengantar kampus tidak wajib untuk data yang sudah publik.\nUntuk data mikro, arahkan ke Silastik. Jelaskan peluang tarif nol rupiah untuk kegiatan pendidikan nonkomersial yang diajukan melalui pimpinan institusi pendidikan.\nBerikan contoh cara mengutip sumber data BPS (lihat FAQ 49)."
                                     },
                                     {
                                         "id":  "bab-04-20",
                                         "nomor":  "20",
                                         "bagianNomor":  "04",
                                         "bagianJudul":  "Kasus Khusus",
                                         "jenis":  "SOP",
                                         "judul":  "Permintaan dari wartawan dan media",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "callout",
                                                            "variant":  "goal",
                                                            "text":  "**Tujuan:** informasi yang sampai ke publik lewat media akurat dan sesuai rilis resmi.",
                                                            "plain":  "Tujuan: informasi yang sampai ke publik lewat media akurat dan sesuai rilis resmi."
                                                        },
                                                        {
                                                            "type":  "ol",
                                                            "items":  [
                                                                          "Layani data yang sudah dirilis seperti konsumen biasa, termasuk tautannya.",
                                                                          "Permintaan wawancara, tanggapan, atau penjelasan resmi diteruskan ke pimpinan atau humas kantor.",
                                                                          "Petugas PST tidak memberikan pernyataan atau penafsiran atas nama BPS.",
                                                                          "Catat nama media dan topik yang diminta, laporkan ke supervisor."
                                                                      ]
                                                        }
                                                    ],
                                         "plainText":  "Tujuan: informasi yang sampai ke publik lewat media akurat dan sesuai rilis resmi.\nLayani data yang sudah dirilis seperti konsumen biasa, termasuk tautannya.\nPermintaan wawancara, tanggapan, atau penjelasan resmi diteruskan ke pimpinan atau humas kantor.\nPetugas PST tidak memberikan pernyataan atau penafsiran atas nama BPS.\nCatat nama media dan topik yang diminta, laporkan ke supervisor."
                                     },
                                     {
                                         "id":  "bab-04-21",
                                         "nomor":  "21",
                                         "bagianNomor":  "04",
                                         "bagianJudul":  "Kasus Khusus",
                                         "jenis":  "SOP",
                                         "judul":  "Permintaan legalisasi atau pengesahan data",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "callout",
                                                            "variant":  "goal",
                                                            "text":  "**Tujuan:** konsumen yang butuh data berstempel untuk keperluan administrasi dilayani sesuai ketentuan.",
                                                            "plain":  "Tujuan: konsumen yang butuh data berstempel untuk keperluan administrasi dilayani sesuai ketentuan."
                                                        },
                                                        {
                                                            "type":  "ol",
                                                            "items":  [
                                                                          "Tanyakan keperluan legalisasi (lampiran tender, perizinan, laporan instansi, dan sebagainya).",
                                                                          "Pastikan data yang akan dilegalisasi berasal dari publikasi atau tabel resmi BPS.",
                                                                          "Teruskan ke pejabat berwenang sesuai ketentuan kantor. (Konfirmasi prosedur legalisasi yang berlaku di BPS Kabupaten Bone.)",
                                                                          "Informasikan perkiraan waktu penyelesaian kepada konsumen."
                                                                      ]
                                                        }
                                                    ],
                                         "plainText":  "Tujuan: konsumen yang butuh data berstempel untuk keperluan administrasi dilayani sesuai ketentuan.\nTanyakan keperluan legalisasi (lampiran tender, perizinan, laporan instansi, dan sebagainya).\nPastikan data yang akan dilegalisasi berasal dari publikasi atau tabel resmi BPS.\nTeruskan ke pejabat berwenang sesuai ketentuan kantor. (Konfirmasi prosedur legalisasi yang berlaku di BPS Kabupaten Bone.)\nInformasikan perkiraan waktu penyelesaian kepada konsumen."
                                     },
                                     {
                                         "id":  "bab-04-22",
                                         "nomor":  "22",
                                         "bagianNomor":  "04",
                                         "bagianJudul":  "Kasus Khusus",
                                         "jenis":  "SOP",
                                         "judul":  "Konsumen yang komplain atau marah",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "callout",
                                                            "variant":  "goal",
                                                            "text":  "**Tujuan:** situasi mereda dan keluhan tercatat untuk ditindaklanjuti.",
                                                            "plain":  "Tujuan: situasi mereda dan keluhan tercatat untuk ditindaklanjuti."
                                                        },
                                                        {
                                                            "type":  "ol",
                                                            "items":  [
                                                                          "Dengarkan sampai selesai tanpa memotong.",
                                                                          "Akui perasaannya: \"Kami mengerti Bapak/Ibu kecewa karena datanya belum ada.\"",
                                                                          "Ulangi pokok masalah untuk memastikan petugas paham.",
                                                                          "Tawarkan solusi yang bisa dilakukan sekarang dan sampaikan batasnya dengan jujur.",
                                                                          "Jika tidak bisa diselesaikan di meja layanan, panggil supervisor PST.",
                                                                          "Catat keluhan di form pengaduan dan informasikan cara memantau tindak lanjutnya."
                                                                      ]
                                                        },
                                                        {
                                                            "type":  "callout",
                                                            "variant":  "warning",
                                                            "text":  "**Perhatikan:** jangan berdebat dan jangan menyalahkan rekan kerja atau unit lain di depan konsumen.",
                                                            "plain":  "Perhatikan: jangan berdebat dan jangan menyalahkan rekan kerja atau unit lain di depan konsumen."
                                                        }
                                                    ],
                                         "plainText":  "Tujuan: situasi mereda dan keluhan tercatat untuk ditindaklanjuti.\nDengarkan sampai selesai tanpa memotong.\nAkui perasaannya: \"Kami mengerti Bapak/Ibu kecewa karena datanya belum ada.\"\nUlangi pokok masalah untuk memastikan petugas paham.\nTawarkan solusi yang bisa dilakukan sekarang dan sampaikan batasnya dengan jujur.\nJika tidak bisa diselesaikan di meja layanan, panggil supervisor PST.\nCatat keluhan di form pengaduan dan informasikan cara memantau tindak lanjutnya.\nPerhatikan: jangan berdebat dan jangan menyalahkan rekan kerja atau unit lain di depan konsumen."
                                     },
                                     {
                                         "id":  "bab-04-23",
                                         "nomor":  "23",
                                         "bagianNomor":  "04",
                                         "bagianJudul":  "Kasus Khusus",
                                         "jenis":  "SOP",
                                         "judul":  "Layanan prioritas",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "callout",
                                                            "variant":  "goal",
                                                            "text":  "**Tujuan:** penyandang disabilitas, lansia, ibu hamil, dan konsumen yang membawa anak kecil terlayani tanpa harus menunggu lama.",
                                                            "plain":  "Tujuan: penyandang disabilitas, lansia, ibu hamil, dan konsumen yang membawa anak kecil terlayani tanpa harus menunggu lama."
                                                        },
                                                        {
                                                            "type":  "ol",
                                                            "items":  [
                                                                          "Dahulukan dalam antrean dan informasikan kepada konsumen lain dengan sopan.",
                                                                          "Arahkan ke kursi atau loket prioritas yang mudah dijangkau.",
                                                                          "Tawarkan bantuan mengisi buku tamu atau membacakan isi layar.",
                                                                          "Untuk konsumen tuli atau sulit mendengar, gunakan tulisan di kertas atau layar."
                                                                      ]
                                                        }
                                                    ],
                                         "plainText":  "Tujuan: penyandang disabilitas, lansia, ibu hamil, dan konsumen yang membawa anak kecil terlayani tanpa harus menunggu lama.\nDahulukan dalam antrean dan informasikan kepada konsumen lain dengan sopan.\nArahkan ke kursi atau loket prioritas yang mudah dijangkau.\nTawarkan bantuan mengisi buku tamu atau membacakan isi layar.\nUntuk konsumen tuli atau sulit mendengar, gunakan tulisan di kertas atau layar."
                                     }
                                 ]
                   },
                   {
                       "id":  "bagian-05",
                       "nomor":  "05",
                       "judul":  "Administrasi \u0026 Penutupan",
                       "kategori":  "SOP",
                       "topik":  [
                                     {
                                         "id":  "bab-05-24",
                                         "nomor":  "24",
                                         "bagianNomor":  "05",
                                         "bagianJudul":  "Administrasi \u0026 Penutupan",
                                         "jenis":  "SOP",
                                         "judul":  "Pembayaran PNBP",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "callout",
                                                            "variant":  "goal",
                                                            "text":  "**Tujuan:** konsumen membayar produk berbayar sesuai tarif resmi, tanpa transaksi tunai di meja petugas.",
                                                            "plain":  "Tujuan: konsumen membayar produk berbayar sesuai tarif resmi, tanpa transaksi tunai di meja petugas."
                                                        },
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "**Skema layanan data BPS:**",
                                                            "plain":  "Skema layanan data BPS:"
                                                        },
                                                        {
                                                            "type":  "ul",
                                                            "items":  [
                                                                          "**Gratis:** tabel dan publikasi PDF di website BPS, konsultasi, dan perpustakaan.",
                                                                          "**Berbayar:** publikasi cetak, publikasi elektronik di luar yang gratis, data mikro, dan peta digital wilkerstat sesuai PP Nomor 13 Tahun 2024.",
                                                                          "**Nol rupiah:** untuk pihak tertentu seperti instansi pemerintah pusat dan daerah, institusi pendidikan, lembaga negara, perwakilan negara asing, dan lembaga internasional, untuk keperluan nonkomersial, sesuai Peraturan BPS Nomor 2 Tahun 2019, diajukan melalui Silastik."
                                                                      ]
                                                        },
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "**Langkah:**",
                                                            "plain":  "Langkah:"
                                                        },
                                                        {
                                                            "type":  "ol",
                                                            "items":  [
                                                                          "Pastikan konsumen sudah memahami tarif sebelum transaksi dibuat.",
                                                                          "Kode billing terbit dari Silastik. Konsumen membayar lewat bank, ATM, atau kanal pembayaran resmi lain.",
                                                                          "Cek status pembayaran di sistem, lalu serahkan produk dan kuitansi."
                                                                      ]
                                                        },
                                                        {
                                                            "type":  "callout",
                                                            "variant":  "warning",
                                                            "text":  "**Perhatikan:** petugas tidak menerima uang tunai dari konsumen dalam kondisi apa pun.",
                                                            "plain":  "Perhatikan: petugas tidak menerima uang tunai dari konsumen dalam kondisi apa pun."
                                                        }
                                                    ],
                                         "plainText":  "Tujuan: konsumen membayar produk berbayar sesuai tarif resmi, tanpa transaksi tunai di meja petugas.\nSkema layanan data BPS:\nGratis: tabel dan publikasi PDF di website BPS, konsultasi, dan perpustakaan.\nBerbayar: publikasi cetak, publikasi elektronik di luar yang gratis, data mikro, dan peta digital wilkerstat sesuai PP Nomor 13 Tahun 2024.\nNol rupiah: untuk pihak tertentu seperti instansi pemerintah pusat dan daerah, institusi pendidikan, lembaga negara, perwakilan negara asing, dan lembaga internasional, untuk keperluan nonkomersial, sesuai Peraturan BPS Nomor 2 Tahun 2019, diajukan melalui Silastik.\nLangkah:\nPastikan konsumen sudah memahami tarif sebelum transaksi dibuat.\nKode billing terbit dari Silastik. Konsumen membayar lewat bank, ATM, atau kanal pembayaran resmi lain.\nCek status pembayaran di sistem, lalu serahkan produk dan kuitansi.\nPerhatikan: petugas tidak menerima uang tunai dari konsumen dalam kondisi apa pun."
                                     },
                                     {
                                         "id":  "bab-05-25",
                                         "nomor":  "25",
                                         "bagianNomor":  "05",
                                         "bagianJudul":  "Administrasi \u0026 Penutupan",
                                         "jenis":  "SOP",
                                         "judul":  "Pengisian SKD dan SKM",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "callout",
                                                            "variant":  "goal",
                                                            "text":  "**Tujuan:** setiap kunjungan menghasilkan masukan untuk perbaikan layanan.",
                                                            "plain":  "Tujuan: setiap kunjungan menghasilkan masukan untuk perbaikan layanan."
                                                        },
                                                        {
                                                            "type":  "ol",
                                                            "items":  [
                                                                          "Setelah layanan selesai, minta konsumen mengisi SKD/SKM melalui tautan atau perangkat yang disediakan.",
                                                                          "Jelaskan singkat bahwa survei ini dipakai BPS untuk mengetahui data yang dibutuhkan masyarakat dan menilai kualitas layanan.",
                                                                          "Petugas tidak mengisikan jawaban dan tidak mengarahkan penilaian.",
                                                                          "Ucapkan terima kasih dan salam penutup."
                                                                      ]
                                                        }
                                                    ],
                                         "plainText":  "Tujuan: setiap kunjungan menghasilkan masukan untuk perbaikan layanan.\nSetelah layanan selesai, minta konsumen mengisi SKD/SKM melalui tautan atau perangkat yang disediakan.\nJelaskan singkat bahwa survei ini dipakai BPS untuk mengetahui data yang dibutuhkan masyarakat dan menilai kualitas layanan.\nPetugas tidak mengisikan jawaban dan tidak mengarahkan penilaian.\nUcapkan terima kasih dan salam penutup."
                                     },
                                     {
                                         "id":  "bab-05-26",
                                         "nomor":  "26",
                                         "bagianNomor":  "05",
                                         "bagianJudul":  "Administrasi \u0026 Penutupan",
                                         "jenis":  "SOP",
                                         "judul":  "Pencatatan dan pelaporan",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "callout",
                                                            "variant":  "goal",
                                                            "text":  "**Tujuan:** kinerja PST terukur dan bisa dievaluasi.",
                                                            "plain":  "Tujuan: kinerja PST terukur dan bisa dievaluasi."
                                                        },
                                                        {
                                                            "type":  "ol",
                                                            "items":  [
                                                                          "Pastikan setiap konsumen tercatat di buku tamu elektronik.",
                                                                          "Rekap harian: jumlah konsumen, jenis layanan, kanal (datang langsung, WhatsApp, email, online), dan status perolehan data.",
                                                                          "Rekap bulanan disampaikan ke supervisor PST paling lambat hari kerja kelima bulan berikutnya. (Konfirmasi tenggat internal.)",
                                                                          "Catat permintaan data yang sering muncul tetapi belum tersedia sebagai bahan usulan publikasi atau tabel baru."
                                                                      ]
                                                        }
                                                    ],
                                         "plainText":  "Tujuan: kinerja PST terukur dan bisa dievaluasi.\nPastikan setiap konsumen tercatat di buku tamu elektronik.\nRekap harian: jumlah konsumen, jenis layanan, kanal (datang langsung, WhatsApp, email, online), dan status perolehan data.\nRekap bulanan disampaikan ke supervisor PST paling lambat hari kerja kelima bulan berikutnya. (Konfirmasi tenggat internal.)\nCatat permintaan data yang sering muncul tetapi belum tersedia sebagai bahan usulan publikasi atau tabel baru."
                                     },
                                     {
                                         "id":  "bab-05-27",
                                         "nomor":  "27",
                                         "bagianNomor":  "05",
                                         "bagianJudul":  "Administrasi \u0026 Penutupan",
                                         "jenis":  "SOP",
                                         "judul":  "Penanganan pengaduan",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "callout",
                                                            "variant":  "goal",
                                                            "text":  "**Tujuan:** setiap pengaduan diterima, dicatat, dan ditindaklanjuti.",
                                                            "plain":  "Tujuan: setiap pengaduan diterima, dicatat, dan ditindaklanjuti."
                                                        },
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "**Kanal pengaduan:**",
                                                            "plain":  "Kanal pengaduan:"
                                                        },
                                                        {
                                                            "type":  "ul",
                                                            "items":  [
                                                                          "Langsung di ruang PST melalui kotak saran dan pengaduan atau petugas.",
                                                                          "Email bps7311@bps.go.id.",
                                                                          "Website pengaduan.bps.go.id.",
                                                                          "SP4N LAPOR! di lapor.go.id."
                                                                      ]
                                                        },
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "**Langkah:**",
                                                            "plain":  "Langkah:"
                                                        },
                                                        {
                                                            "type":  "ol",
                                                            "items":  [
                                                                          "Catat identitas pelapor (jika bersedia), isi pengaduan, dan tanggal.",
                                                                          "Teruskan ke supervisor PST pada hari yang sama.",
                                                                          "Tindak lanjut dan jawaban kepada pelapor dicatat dalam log pengaduan.",
                                                                          "Kotak saran dibuka dan direkap setiap minggu."
                                                                      ]
                                                        }
                                                    ],
                                         "plainText":  "Tujuan: setiap pengaduan diterima, dicatat, dan ditindaklanjuti.\nKanal pengaduan:\nLangsung di ruang PST melalui kotak saran dan pengaduan atau petugas.\nEmail bps7311@bps.go.id.\nWebsite pengaduan.bps.go.id.\nSP4N LAPOR! di lapor.go.id.\nLangkah:\nCatat identitas pelapor (jika bersedia), isi pengaduan, dan tanggal.\nTeruskan ke supervisor PST pada hari yang sama.\nTindak lanjut dan jawaban kepada pelapor dicatat dalam log pengaduan.\nKotak saran dibuka dan direkap setiap minggu."
                                     },
                                     {
                                         "id":  "bab-05-28",
                                         "nomor":  "28",
                                         "bagianNomor":  "05",
                                         "bagianJudul":  "Administrasi \u0026 Penutupan",
                                         "jenis":  "SOP",
                                         "judul":  "Penutupan layanan harian",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "ol",
                                                            "items":  [
                                                                          "Konsumen yang sudah masuk antrean sebelum jam tutup tetap dilayani sampai selesai.",
                                                                          "Kembalikan publikasi ke rak dan rapikan meja layanan.",
                                                                          "Pastikan seluruh tamu hari itu tercatat dan rekap harian terisi.",
                                                                          "Balas atau tandai pesan online yang belum selesai untuk dilanjutkan besok.",
                                                                          "Matikan perangkat dan kunci ruang PST."
                                                                      ]
                                                        }
                                                    ],
                                         "plainText":  "Konsumen yang sudah masuk antrean sebelum jam tutup tetap dilayani sampai selesai.\nKembalikan publikasi ke rak dan rapikan meja layanan.\nPastikan seluruh tamu hari itu tercatat dan rekap harian terisi.\nBalas atau tandai pesan online yang belum selesai untuk dilanjutkan besok.\nMatikan perangkat dan kunci ruang PST."
                                     },
                                     {
                                         "id":  "bab-05-29",
                                         "nomor":  "29",
                                         "bagianNomor":  "05",
                                         "bagianJudul":  "Administrasi \u0026 Penutupan",
                                         "jenis":  "SOP",
                                         "judul":  "Standar waktu layanan",
                                         "special":  "table",
                                         "blocks":  [
                                                        {
                                                            "type":  "table",
                                                            "headers":  [
                                                                            "Jenis layanan",
                                                                            "Waktu layanan",
                                                                            "Keterangan"
                                                                        ],
                                                            "rows":  [
                                                                         [
                                                                             "Perpustakaan",
                                                                             "Saat itu juga, sesuai antrean",
                                                                             "Target internal PST (konfirmasi)"
                                                                         ],
                                                                         [
                                                                             "Konsultasi datang langsung",
                                                                             "Saat itu juga, sesuai antrean",
                                                                             "Pertanyaan teknis diteruskan ke subject matter"
                                                                         ],
                                                                         [
                                                                             "Konsultasi online",
                                                                             "Mulai direspons paling lambat 1 x 24 jam",
                                                                             "Penyelesaian tergantung materi yang dikonsultasikan"
                                                                         ],
                                                                         [
                                                                             "Penjualan publikasi, data mikro, dan peta digital",
                                                                             "Paling lama 10 hari kerja",
                                                                             "Dihitung setelah permintaan jelas dan persyaratan lengkap"
                                                                         ],
                                                                         [
                                                                             "Rekomendasi kegiatan statistik",
                                                                             "Hasil pemeriksaan paling lama 15 hari kerja",
                                                                             "Dihitung sejak formulir terekam lengkap di Romantik"
                                                                         ],
                                                                         [
                                                                             "Surat permintaan data dari instansi",
                                                                             "Sesuai ketentuan persuratan kantor",
                                                                             "Konfirmasi tenggat internal"
                                                                         ]
                                                                     ]
                                                        }
                                                    ],
                                         "plainText":  "Jenis layanan | Waktu layanan | Keterangan\nPerpustakaan | Saat itu juga, sesuai antrean | Target internal PST (konfirmasi)\nKonsultasi datang langsung | Saat itu juga, sesuai antrean | Pertanyaan teknis diteruskan ke subject matter\nKonsultasi online | Mulai direspons paling lambat 1 x 24 jam | Penyelesaian tergantung materi yang dikonsultasikan\nPenjualan publikasi, data mikro, dan peta digital | Paling lama 10 hari kerja | Dihitung setelah permintaan jelas dan persyaratan lengkap\nRekomendasi kegiatan statistik | Hasil pemeriksaan paling lama 15 hari kerja | Dihitung sejak formulir terekam lengkap di Romantik\nSurat permintaan data dari instansi | Sesuai ketentuan persuratan kantor | Konfirmasi tenggat internal"
                                     },
                                     {
                                         "id":  "bab-05-30",
                                         "nomor":  "30",
                                         "bagianNomor":  "05",
                                         "bagianJudul":  "Administrasi \u0026 Penutupan",
                                         "jenis":  "SOP",
                                         "judul":  "Bagan alur layanan",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "ol",
                                                            "items":  [
                                                                          "Konsumen datang, mengambil antrean, dan mengisi buku tamu.",
                                                                          "Petugas front office menggali kebutuhan data (SOP 07).",
                                                                          "Petugas menentukan jenis layanan: perpustakaan, konsultasi, pembelian, atau rekomendasi.",
                                                                          "Data tersedia gratis: ditunjukkan dan dikirimkan. Data berbayar: transaksi di Silastik. Data tidak tersedia: SOP 16.",
                                                                          "Konsumen mengisi SKD/SKM.",
                                                                          "Petugas mencatat hasil layanan dan menutup transaksi."
                                                                      ]
                                                        }
                                                    ],
                                         "plainText":  "Konsumen datang, mengambil antrean, dan mengisi buku tamu.\nPetugas front office menggali kebutuhan data (SOP 07).\nPetugas menentukan jenis layanan: perpustakaan, konsultasi, pembelian, atau rekomendasi.\nData tersedia gratis: ditunjukkan dan dikirimkan. Data berbayar: transaksi di Silastik. Data tidak tersedia: SOP 16.\nKonsumen mengisi SKD/SKM.\nPetugas mencatat hasil layanan dan menutup transaksi."
                                     }
                                 ]
                   },
                   {
                       "id":  "bagian-06",
                       "nomor":  "06",
                       "judul":  "FAQ Umum",
                       "kategori":  "FAQ",
                       "topik":  [
                                     {
                                         "id":  "bab-06-31",
                                         "nomor":  "31",
                                         "bagianNomor":  "06",
                                         "bagianJudul":  "FAQ Umum",
                                         "jenis":  "FAQ",
                                         "judul":  "Kapan PST BPS Kabupaten Bone buka?",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "Senin sampai Jumat, pukul 08.00 sampai 15.30 WITA dengan istirahat 12.00 sampai 13.00 WITA. PST tutup pada hari libur nasional dan cuti bersama. Di luar jam itu, Bapak/Ibu tetap bisa mengirim pertanyaan lewat WhatsApp layanan, email bps7311@bps.go.id, atau pst.bps.go.id. (Konfirmasi jam dengan maklumat pelayanan terbaru.)",
                                                            "plain":  "Senin sampai Jumat, pukul 08.00 sampai 15.30 WITA dengan istirahat 12.00 sampai 13.00 WITA. PST tutup pada hari libur nasional dan cuti bersama. Di luar jam itu, Bapak/Ibu tetap bisa mengirim pertanyaan lewat WhatsApp layanan, email bps7311@bps.go.id, atau pst.bps.go.id. (Konfirmasi jam dengan maklumat pelayanan terbaru.)"
                                                        }
                                                    ],
                                         "plainText":  "Senin sampai Jumat, pukul 08.00 sampai 15.30 WITA dengan istirahat 12.00 sampai 13.00 WITA. PST tutup pada hari libur nasional dan cuti bersama. Di luar jam itu, Bapak/Ibu tetap bisa mengirim pertanyaan lewat WhatsApp layanan, email bps7311@bps.go.id, atau pst.bps.go.id. (Konfirmasi jam dengan maklumat pelayanan terbaru.)"
                                     },
                                     {
                                         "id":  "bab-06-32",
                                         "nomor":  "32",
                                         "bagianNomor":  "06",
                                         "bagianJudul":  "FAQ Umum",
                                         "jenis":  "FAQ",
                                         "judul":  "Apakah data BPS gratis?",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "Sebagian besar gratis. Tabel statistik dan publikasi PDF di website bonekab.bps.go.id bisa diunduh tanpa biaya, begitu juga konsultasi dan layanan perpustakaan. Yang berbayar adalah publikasi cetak, data mikro, dan peta digital wilkerstat, dengan tarif resmi sesuai PP Nomor 13 Tahun 2024.",
                                                            "plain":  "Sebagian besar gratis. Tabel statistik dan publikasi PDF di website bonekab.bps.go.id bisa diunduh tanpa biaya, begitu juga konsultasi dan layanan perpustakaan. Yang berbayar adalah publikasi cetak, data mikro, dan peta digital wilkerstat, dengan tarif resmi sesuai PP Nomor 13 Tahun 2024."
                                                        }
                                                    ],
                                         "plainText":  "Sebagian besar gratis. Tabel statistik dan publikasi PDF di website bonekab.bps.go.id bisa diunduh tanpa biaya, begitu juga konsultasi dan layanan perpustakaan. Yang berbayar adalah publikasi cetak, data mikro, dan peta digital wilkerstat, dengan tarif resmi sesuai PP Nomor 13 Tahun 2024."
                                     },
                                     {
                                         "id":  "bab-06-33",
                                         "nomor":  "33",
                                         "bagianNomor":  "06",
                                         "bagianJudul":  "FAQ Umum",
                                         "jenis":  "FAQ",
                                         "judul":  "Apakah saya perlu surat pengantar?",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "Untuk data yang sudah tersedia di website atau publikasi, tidak perlu. Cukup isi buku tamu dan tunjukkan identitas. Surat resmi diperlukan untuk permohonan tarif nol rupiah, permintaan data khusus dari instansi, atau rekomendasi kegiatan statistik.",
                                                            "plain":  "Untuk data yang sudah tersedia di website atau publikasi, tidak perlu. Cukup isi buku tamu dan tunjukkan identitas. Surat resmi diperlukan untuk permohonan tarif nol rupiah, permintaan data khusus dari instansi, atau rekomendasi kegiatan statistik."
                                                        }
                                                    ],
                                         "plainText":  "Untuk data yang sudah tersedia di website atau publikasi, tidak perlu. Cukup isi buku tamu dan tunjukkan identitas. Surat resmi diperlukan untuk permohonan tarif nol rupiah, permintaan data khusus dari instansi, atau rekomendasi kegiatan statistik."
                                     },
                                     {
                                         "id":  "bab-06-34",
                                         "nomor":  "34",
                                         "bagianNomor":  "06",
                                         "bagianJudul":  "FAQ Umum",
                                         "jenis":  "FAQ",
                                         "judul":  "Boleh diwakilkan orang lain?",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "Boleh untuk konsultasi dan pencarian data publik. Untuk pembelian data mikro, transaksi atas nama pemohon dan memakai akun Silastik pemohon sendiri, karena terikat perjanjian penggunaan data.",
                                                            "plain":  "Boleh untuk konsultasi dan pencarian data publik. Untuk pembelian data mikro, transaksi atas nama pemohon dan memakai akun Silastik pemohon sendiri, karena terikat perjanjian penggunaan data."
                                                        }
                                                    ],
                                         "plainText":  "Boleh untuk konsultasi dan pencarian data publik. Untuk pembelian data mikro, transaksi atas nama pemohon dan memakai akun Silastik pemohon sendiri, karena terikat perjanjian penggunaan data."
                                     },
                                     {
                                         "id":  "bab-06-35",
                                         "nomor":  "35",
                                         "bagianNomor":  "06",
                                         "bagianJudul":  "FAQ Umum",
                                         "jenis":  "FAQ",
                                         "judul":  "Bisa minta data lewat WhatsApp atau email saja?",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "Bisa. Kirimkan kebutuhan data Bapak/Ibu (topik, wilayah, tahun) ke WhatsApp layanan atau email bps7311@bps.go.id. Petugas akan membalas dengan tautan atau file data pada jam layanan.",
                                                            "plain":  "Bisa. Kirimkan kebutuhan data Bapak/Ibu (topik, wilayah, tahun) ke WhatsApp layanan atau email bps7311@bps.go.id. Petugas akan membalas dengan tautan atau file data pada jam layanan."
                                                        }
                                                    ],
                                         "plainText":  "Bisa. Kirimkan kebutuhan data Bapak/Ibu (topik, wilayah, tahun) ke WhatsApp layanan atau email bps7311@bps.go.id. Petugas akan membalas dengan tautan atau file data pada jam layanan."
                                     }
                                 ]
                   },
                   {
                       "id":  "bagian-07",
                       "nomor":  "07",
                       "judul":  "FAQ Tentang Data",
                       "kategori":  "FAQ",
                       "topik":  [
                                     {
                                         "id":  "bab-07-36",
                                         "nomor":  "36",
                                         "bagianNomor":  "07",
                                         "bagianJudul":  "FAQ Tentang Data",
                                         "jenis":  "FAQ",
                                         "judul":  "Data apa saja yang ada di BPS Kabupaten Bone?",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "Data kependudukan, ketenagakerjaan, pendidikan, kesehatan, kemiskinan, IPM, pertanian, peternakan, perikanan, industri, harga dan inflasi (Watampone), PDRB, serta data wilayah sampai tingkat kecamatan dan desa. Ringkasannya ada di publikasi Kabupaten Bone Dalam Angka dan 27 publikasi Kecamatan Dalam Angka.",
                                                            "plain":  "Data kependudukan, ketenagakerjaan, pendidikan, kesehatan, kemiskinan, IPM, pertanian, peternakan, perikanan, industri, harga dan inflasi (Watampone), PDRB, serta data wilayah sampai tingkat kecamatan dan desa. Ringkasannya ada di publikasi Kabupaten Bone Dalam Angka dan 27 publikasi Kecamatan Dalam Angka."
                                                        }
                                                    ],
                                         "plainText":  "Data kependudukan, ketenagakerjaan, pendidikan, kesehatan, kemiskinan, IPM, pertanian, peternakan, perikanan, industri, harga dan inflasi (Watampone), PDRB, serta data wilayah sampai tingkat kecamatan dan desa. Ringkasannya ada di publikasi Kabupaten Bone Dalam Angka dan 27 publikasi Kecamatan Dalam Angka."
                                     },
                                     {
                                         "id":  "bab-07-37",
                                         "nomor":  "37",
                                         "bagianNomor":  "07",
                                         "bagianJudul":  "FAQ Tentang Data",
                                         "jenis":  "FAQ",
                                         "judul":  "Data terbaru tahun berapa? Kapan rilis berikutnya?",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "Tergantung jenis datanya. Inflasi dirilis bulanan, sedangkan kemiskinan, IPM, dan PDRB dirilis tahunan. Kabupaten Bone Dalam Angka edisi 2026 umumnya berisi data tahun 2025. Jadwal rilis resmi bisa dicek di Advance Release Calendar (ARC) di website BPS.",
                                                            "plain":  "Tergantung jenis datanya. Inflasi dirilis bulanan, sedangkan kemiskinan, IPM, dan PDRB dirilis tahunan. Kabupaten Bone Dalam Angka edisi 2026 umumnya berisi data tahun 2025. Jadwal rilis resmi bisa dicek di Advance Release Calendar (ARC) di website BPS."
                                                        }
                                                    ],
                                         "plainText":  "Tergantung jenis datanya. Inflasi dirilis bulanan, sedangkan kemiskinan, IPM, dan PDRB dirilis tahunan. Kabupaten Bone Dalam Angka edisi 2026 umumnya berisi data tahun 2025. Jadwal rilis resmi bisa dicek di Advance Release Calendar (ARC) di website BPS."
                                     },
                                     {
                                         "id":  "bab-07-38",
                                         "nomor":  "38",
                                         "bagianNomor":  "07",
                                         "bagianJudul":  "FAQ Tentang Data",
                                         "jenis":  "FAQ",
                                         "judul":  "Kenapa angka BPS beda dengan angka dinas?",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "Karena sumber dan metodenya berbeda. BPS mengumpulkan data lewat sensus dan survei dengan konsep yang baku secara nasional, sedangkan dinas sering memakai data administrasi (catatan layanan, laporan program). Keduanya bisa benar sesuai tujuannya. Untuk statistik resmi yang dibandingkan antardaerah, gunakan data BPS dan sebutkan sumbernya.",
                                                            "plain":  "Karena sumber dan metodenya berbeda. BPS mengumpulkan data lewat sensus dan survei dengan konsep yang baku secara nasional, sedangkan dinas sering memakai data administrasi (catatan layanan, laporan program). Keduanya bisa benar sesuai tujuannya. Untuk statistik resmi yang dibandingkan antardaerah, gunakan data BPS dan sebutkan sumbernya."
                                                        }
                                                    ],
                                         "plainText":  "Karena sumber dan metodenya berbeda. BPS mengumpulkan data lewat sensus dan survei dengan konsep yang baku secara nasional, sedangkan dinas sering memakai data administrasi (catatan layanan, laporan program). Keduanya bisa benar sesuai tujuannya. Untuk statistik resmi yang dibandingkan antardaerah, gunakan data BPS dan sebutkan sumbernya."
                                     },
                                     {
                                         "id":  "bab-07-39",
                                         "nomor":  "39",
                                         "bagianNomor":  "07",
                                         "bagianJudul":  "FAQ Tentang Data",
                                         "jenis":  "FAQ",
                                         "judul":  "Kenapa angka tahun lalu berubah?",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "Bisa karena revisi rutin (angka sementara menjadi angka tetap), perubahan tahun dasar, atau pemutakhiran metode. Gunakan angka dari publikasi atau tabel terbaru, dan cantumkan tanggal akses saat mengutip.",
                                                            "plain":  "Bisa karena revisi rutin (angka sementara menjadi angka tetap), perubahan tahun dasar, atau pemutakhiran metode. Gunakan angka dari publikasi atau tabel terbaru, dan cantumkan tanggal akses saat mengutip."
                                                        }
                                                    ],
                                         "plainText":  "Bisa karena revisi rutin (angka sementara menjadi angka tetap), perubahan tahun dasar, atau pemutakhiran metode. Gunakan angka dari publikasi atau tabel terbaru, dan cantumkan tanggal akses saat mengutip."
                                     },
                                     {
                                         "id":  "bab-07-40",
                                         "nomor":  "40",
                                         "bagianNomor":  "07",
                                         "bagianJudul":  "FAQ Tentang Data",
                                         "jenis":  "FAQ",
                                         "judul":  "Bisa minta data per desa atau per dusun?",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "Data per desa/kelurahan tersedia untuk sebagian indikator di publikasi Kecamatan Dalam Angka. Data per dusun umumnya tidak tersedia di BPS. Untuk itu, silakan menghubungi kantor desa atau kantor camat.",
                                                            "plain":  "Data per desa/kelurahan tersedia untuk sebagian indikator di publikasi Kecamatan Dalam Angka. Data per dusun umumnya tidak tersedia di BPS. Untuk itu, silakan menghubungi kantor desa atau kantor camat."
                                                        }
                                                    ],
                                         "plainText":  "Data per desa/kelurahan tersedia untuk sebagian indikator di publikasi Kecamatan Dalam Angka. Data per dusun umumnya tidak tersedia di BPS. Untuk itu, silakan menghubungi kantor desa atau kantor camat."
                                     },
                                     {
                                         "id":  "bab-07-41",
                                         "nomor":  "41",
                                         "bagianNomor":  "07",
                                         "bagianJudul":  "FAQ Tentang Data",
                                         "jenis":  "FAQ",
                                         "judul":  "Bisa minta nama dan alamat penduduk?",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "Tidak bisa. BPS wajib merahasiakan keterangan responden sesuai Pasal 21 UU Nomor 16 Tahun 1997. BPS hanya mengeluarkan data agregat, atau data mikro resmi yang sudah dianonimkan melalui prosedur pembelian.",
                                                            "plain":  "Tidak bisa. BPS wajib merahasiakan keterangan responden sesuai Pasal 21 UU Nomor 16 Tahun 1997. BPS hanya mengeluarkan data agregat, atau data mikro resmi yang sudah dianonimkan melalui prosedur pembelian."
                                                        }
                                                    ],
                                         "plainText":  "Tidak bisa. BPS wajib merahasiakan keterangan responden sesuai Pasal 21 UU Nomor 16 Tahun 1997. BPS hanya mengeluarkan data agregat, atau data mikro resmi yang sudah dianonimkan melalui prosedur pembelian."
                                     },
                                     {
                                         "id":  "bab-07-42",
                                         "nomor":  "42",
                                         "bagianNomor":  "07",
                                         "bagianJudul":  "FAQ Tentang Data",
                                         "jenis":  "FAQ",
                                         "judul":  "Apa bedanya sensus, survei, dan data administrasi?",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "Sensus mendata seluruh unit (misalnya Sensus Penduduk, Sensus Pertanian, Sensus Ekonomi). Survei mendata sebagian unit yang terpilih sebagai sampel, lalu hasilnya diperkirakan untuk seluruh populasi (misalnya Susenas dan Sakernas). Data administrasi berasal dari catatan layanan instansi, misalnya catatan kelahiran atau jumlah siswa terdaftar.",
                                                            "plain":  "Sensus mendata seluruh unit (misalnya Sensus Penduduk, Sensus Pertanian, Sensus Ekonomi). Survei mendata sebagian unit yang terpilih sebagai sampel, lalu hasilnya diperkirakan untuk seluruh populasi (misalnya Susenas dan Sakernas). Data administrasi berasal dari catatan layanan instansi, misalnya catatan kelahiran atau jumlah siswa terdaftar."
                                                        }
                                                    ],
                                         "plainText":  "Sensus mendata seluruh unit (misalnya Sensus Penduduk, Sensus Pertanian, Sensus Ekonomi). Survei mendata sebagian unit yang terpilih sebagai sampel, lalu hasilnya diperkirakan untuk seluruh populasi (misalnya Susenas dan Sakernas). Data administrasi berasal dari catatan layanan instansi, misalnya catatan kelahiran atau jumlah siswa terdaftar."
                                     },
                                     {
                                         "id":  "bab-07-43",
                                         "nomor":  "43",
                                         "bagianNomor":  "07",
                                         "bagianJudul":  "FAQ Tentang Data",
                                         "jenis":  "FAQ",
                                         "judul":  "Apa arti indikator kemiskinan, pengangguran, IPM, PDRB, dan inflasi?",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "ul",
                                                            "items":  [
                                                                          "**Kemiskinan:** persentase penduduk dengan pengeluaran per kapita di bawah garis kemiskinan, dari Susenas.",
                                                                          "**Tingkat pengangguran terbuka:** persentase angkatan kerja yang tidak bekerja dan sedang mencari atau menyiapkan pekerjaan, dari Sakernas.",
                                                                          "**IPM:** indeks gabungan dari umur harapan hidup, pendidikan, dan pengeluaran per kapita.",
                                                                          "**PDRB:** nilai tambah seluruh kegiatan ekonomi di suatu wilayah dalam satu tahun, disajikan menurut lapangan usaha dan pengeluaran.",
                                                                          "**Inflasi:** kenaikan harga barang dan jasa secara umum, dihitung dari Indeks Harga Konsumen. Untuk Kabupaten Bone dihitung di Watampone."
                                                                      ]
                                                        }
                                                    ],
                                         "plainText":  "Kemiskinan: persentase penduduk dengan pengeluaran per kapita di bawah garis kemiskinan, dari Susenas.\nTingkat pengangguran terbuka: persentase angkatan kerja yang tidak bekerja dan sedang mencari atau menyiapkan pekerjaan, dari Sakernas.\nIPM: indeks gabungan dari umur harapan hidup, pendidikan, dan pengeluaran per kapita.\nPDRB: nilai tambah seluruh kegiatan ekonomi di suatu wilayah dalam satu tahun, disajikan menurut lapangan usaha dan pengeluaran.\nInflasi: kenaikan harga barang dan jasa secara umum, dihitung dari Indeks Harga Konsumen. Untuk Kabupaten Bone dihitung di Watampone."
                                     },
                                     {
                                         "id":  "bab-07-44",
                                         "nomor":  "44",
                                         "bagianNomor":  "07",
                                         "bagianJudul":  "FAQ Tentang Data",
                                         "jenis":  "FAQ",
                                         "judul":  "Data saya tidak ada di BPS. Harus ke mana?",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "Petugas akan membantu mencari data pengganti terdekat. Jika data memang dikumpulkan instansi lain, kami arahkan ke instansi tersebut, misalnya Disdukcapil untuk data administrasi kependudukan, Dinas Kesehatan untuk data layanan kesehatan, atau Dinas Pendidikan untuk data sekolah.",
                                                            "plain":  "Petugas akan membantu mencari data pengganti terdekat. Jika data memang dikumpulkan instansi lain, kami arahkan ke instansi tersebut, misalnya Disdukcapil untuk data administrasi kependudukan, Dinas Kesehatan untuk data layanan kesehatan, atau Dinas Pendidikan untuk data sekolah."
                                                        }
                                                    ],
                                         "plainText":  "Petugas akan membantu mencari data pengganti terdekat. Jika data memang dikumpulkan instansi lain, kami arahkan ke instansi tersebut, misalnya Disdukcapil untuk data administrasi kependudukan, Dinas Kesehatan untuk data layanan kesehatan, atau Dinas Pendidikan untuk data sekolah."
                                     }
                                 ]
                   },
                   {
                       "id":  "bagian-08",
                       "nomor":  "08",
                       "judul":  "FAQ Akses Data",
                       "kategori":  "FAQ",
                       "topik":  [
                                     {
                                         "id":  "bab-08-45",
                                         "nomor":  "45",
                                         "bagianNomor":  "08",
                                         "bagianJudul":  "FAQ Akses Data",
                                         "jenis":  "FAQ",
                                         "judul":  "Bagaimana cara mencari data di website?",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "Buka bonekab.bps.go.id, lalu pilih menu Tabel Statistik untuk tabel, Publikasi untuk buku, atau Berita Resmi Statistik untuk rilis terbaru. Ketik kata kunci di kolom pencarian, misalnya \"penduduk\" atau \"kemiskinan\". Tabel bisa diunduh dalam format Excel, publikasi dalam format PDF.",
                                                            "plain":  "Buka bonekab.bps.go.id, lalu pilih menu Tabel Statistik untuk tabel, Publikasi untuk buku, atau Berita Resmi Statistik untuk rilis terbaru. Ketik kata kunci di kolom pencarian, misalnya \"penduduk\" atau \"kemiskinan\". Tabel bisa diunduh dalam format Excel, publikasi dalam format PDF."
                                                        }
                                                    ],
                                         "plainText":  "Buka bonekab.bps.go.id, lalu pilih menu Tabel Statistik untuk tabel, Publikasi untuk buku, atau Berita Resmi Statistik untuk rilis terbaru. Ketik kata kunci di kolom pencarian, misalnya \"penduduk\" atau \"kemiskinan\". Tabel bisa diunduh dalam format Excel, publikasi dalam format PDF."
                                     },
                                     {
                                         "id":  "bab-08-46",
                                         "nomor":  "46",
                                         "bagianNomor":  "08",
                                         "bagianJudul":  "FAQ Akses Data",
                                         "jenis":  "FAQ",
                                         "judul":  "Apa itu AllStat dan PST online?",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "AllStat adalah aplikasi BPS di ponsel (Android dan iOS) untuk melihat data dan publikasi. PST online (pst.bps.go.id) adalah pintu layanan online untuk konsultasi, pembelian data lewat Silastik, perpustakaan, dan rekomendasi kegiatan statistik.",
                                                            "plain":  "AllStat adalah aplikasi BPS di ponsel (Android dan iOS) untuk melihat data dan publikasi. PST online (pst.bps.go.id) adalah pintu layanan online untuk konsultasi, pembelian data lewat Silastik, perpustakaan, dan rekomendasi kegiatan statistik."
                                                        }
                                                    ],
                                         "plainText":  "AllStat adalah aplikasi BPS di ponsel (Android dan iOS) untuk melihat data dan publikasi. PST online (pst.bps.go.id) adalah pintu layanan online untuk konsultasi, pembelian data lewat Silastik, perpustakaan, dan rekomendasi kegiatan statistik."
                                     },
                                     {
                                         "id":  "bab-08-47",
                                         "nomor":  "47",
                                         "bagianNomor":  "08",
                                         "bagianJudul":  "FAQ Akses Data",
                                         "jenis":  "FAQ",
                                         "judul":  "Bagaimana cara membeli data mikro dan berapa lama?",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "Daftar akun di silastik.bps.go.id, pilih data mikro di katalog, isi abstraksi penggunaan data, lalu setujui syarat penjualan dan Surat Perjanjian Penggunaan Data. Permintaan dilayani paling lama 10 hari kerja setelah permintaan jelas dan persyaratan lengkap. Pembayaran memakai kode billing dari sistem.",
                                                            "plain":  "Daftar akun di silastik.bps.go.id, pilih data mikro di katalog, isi abstraksi penggunaan data, lalu setujui syarat penjualan dan Surat Perjanjian Penggunaan Data. Permintaan dilayani paling lama 10 hari kerja setelah permintaan jelas dan persyaratan lengkap. Pembayaran memakai kode billing dari sistem."
                                                        }
                                                    ],
                                         "plainText":  "Daftar akun di silastik.bps.go.id, pilih data mikro di katalog, isi abstraksi penggunaan data, lalu setujui syarat penjualan dan Surat Perjanjian Penggunaan Data. Permintaan dilayani paling lama 10 hari kerja setelah permintaan jelas dan persyaratan lengkap. Pembayaran memakai kode billing dari sistem."
                                     },
                                     {
                                         "id":  "bab-08-48",
                                         "nomor":  "48",
                                         "bagianNomor":  "08",
                                         "bagianJudul":  "FAQ Akses Data",
                                         "jenis":  "FAQ",
                                         "judul":  "Data diberikan dalam format apa?",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "Tabel dari website dalam format Excel atau PDF, publikasi dalam PDF atau cetak, dan data mikro dalam format file data sesuai yang tersedia di katalog Silastik. Petugas bisa mengirimkannya lewat email atau WhatsApp layanan.",
                                                            "plain":  "Tabel dari website dalam format Excel atau PDF, publikasi dalam PDF atau cetak, dan data mikro dalam format file data sesuai yang tersedia di katalog Silastik. Petugas bisa mengirimkannya lewat email atau WhatsApp layanan."
                                                        }
                                                    ],
                                         "plainText":  "Tabel dari website dalam format Excel atau PDF, publikasi dalam PDF atau cetak, dan data mikro dalam format file data sesuai yang tersedia di katalog Silastik. Petugas bisa mengirimkannya lewat email atau WhatsApp layanan."
                                     },
                                     {
                                         "id":  "bab-08-49",
                                         "nomor":  "49",
                                         "bagianNomor":  "08",
                                         "bagianJudul":  "FAQ Akses Data",
                                         "jenis":  "FAQ",
                                         "judul":  "Bagaimana cara mengutip data BPS?",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "Cantumkan nama lembaga, judul tabel atau publikasi, tahun terbit, dan tautan. Contoh: Badan Pusat Statistik Kabupaten Bone. (2026). Kabupaten Bone Dalam Angka 2026. Watampone: BPS Kabupaten Bone. Untuk tabel online, tambahkan tanggal akses.",
                                                            "plain":  "Cantumkan nama lembaga, judul tabel atau publikasi, tahun terbit, dan tautan. Contoh: Badan Pusat Statistik Kabupaten Bone. (2026). Kabupaten Bone Dalam Angka 2026. Watampone: BPS Kabupaten Bone. Untuk tabel online, tambahkan tanggal akses."
                                                        }
                                                    ],
                                         "plainText":  "Cantumkan nama lembaga, judul tabel atau publikasi, tahun terbit, dan tautan. Contoh: Badan Pusat Statistik Kabupaten Bone. (2026). Kabupaten Bone Dalam Angka 2026. Watampone: BPS Kabupaten Bone. Untuk tabel online, tambahkan tanggal akses."
                                     }
                                 ]
                   },
                   {
                       "id":  "bagian-09",
                       "nomor":  "09",
                       "judul":  "FAQ Kelompok Pengguna",
                       "kategori":  "FAQ",
                       "topik":  [
                                     {
                                         "id":  "bab-09-50",
                                         "nomor":  "50",
                                         "bagianNomor":  "09",
                                         "bagianJudul":  "FAQ Kelompok Pengguna",
                                         "jenis":  "FAQ",
                                         "judul":  "Mahasiswa: data untuk skripsi, tesis, atau magang",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "Sebagian besar kebutuhan skripsi bisa dipenuhi dari tabel dan publikasi gratis di website. Jika butuh data mikro, ajukan lewat Silastik. Untuk keperluan pendidikan nonkomersial, institusi pendidikan dapat mengajukan tarif nol rupiah melalui pimpinan fakultas atau pejabat setingkat, sesuai Peraturan BPS Nomor 2 Tahun 2019. Untuk magang, ajukan surat dari kampus ke kantor BPS Kabupaten Bone.",
                                                            "plain":  "Sebagian besar kebutuhan skripsi bisa dipenuhi dari tabel dan publikasi gratis di website. Jika butuh data mikro, ajukan lewat Silastik. Untuk keperluan pendidikan nonkomersial, institusi pendidikan dapat mengajukan tarif nol rupiah melalui pimpinan fakultas atau pejabat setingkat, sesuai Peraturan BPS Nomor 2 Tahun 2019. Untuk magang, ajukan surat dari kampus ke kantor BPS Kabupaten Bone."
                                                        }
                                                    ],
                                         "plainText":  "Sebagian besar kebutuhan skripsi bisa dipenuhi dari tabel dan publikasi gratis di website. Jika butuh data mikro, ajukan lewat Silastik. Untuk keperluan pendidikan nonkomersial, institusi pendidikan dapat mengajukan tarif nol rupiah melalui pimpinan fakultas atau pejabat setingkat, sesuai Peraturan BPS Nomor 2 Tahun 2019. Untuk magang, ajukan surat dari kampus ke kantor BPS Kabupaten Bone."
                                     },
                                     {
                                         "id":  "bab-09-51",
                                         "nomor":  "51",
                                         "bagianNomor":  "09",
                                         "bagianJudul":  "FAQ Kelompok Pengguna",
                                         "jenis":  "FAQ",
                                         "judul":  "OPD dan pemerintah daerah",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "Data BPS bisa dipakai untuk perencanaan, monitoring, dan evaluasi pembangunan. Permintaan rutin bisa disampaikan dengan surat resmi atau lewat kanal online. OPD yang akan melakukan survei sektoral wajib mengajukan rekomendasi kegiatan statistik melalui romantik.web.bps.go.id. Hasil SKD 2025 menunjukkan 81,25 persen konsumen PST BPS Kabupaten Bone memanfaatkan data untuk keperluan pemerintahan.",
                                                            "plain":  "Data BPS bisa dipakai untuk perencanaan, monitoring, dan evaluasi pembangunan. Permintaan rutin bisa disampaikan dengan surat resmi atau lewat kanal online. OPD yang akan melakukan survei sektoral wajib mengajukan rekomendasi kegiatan statistik melalui romantik.web.bps.go.id. Hasil SKD 2025 menunjukkan 81,25 persen konsumen PST BPS Kabupaten Bone memanfaatkan data untuk keperluan pemerintahan."
                                                        }
                                                    ],
                                         "plainText":  "Data BPS bisa dipakai untuk perencanaan, monitoring, dan evaluasi pembangunan. Permintaan rutin bisa disampaikan dengan surat resmi atau lewat kanal online. OPD yang akan melakukan survei sektoral wajib mengajukan rekomendasi kegiatan statistik melalui romantik.web.bps.go.id. Hasil SKD 2025 menunjukkan 81,25 persen konsumen PST BPS Kabupaten Bone memanfaatkan data untuk keperluan pemerintahan."
                                     },
                                     {
                                         "id":  "bab-09-52",
                                         "nomor":  "52",
                                         "bagianNomor":  "09",
                                         "bagianJudul":  "FAQ Kelompok Pengguna",
                                         "jenis":  "FAQ",
                                         "judul":  "Pelaku usaha",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "Data harga, penduduk, PDRB, dan sektor usaha bisa dipakai untuk studi kelayakan dan perencanaan bisnis. Data publik gratis di website. Untuk penggunaan komersial atas produk berbayar, berlaku tarif PNBP penuh, tidak termasuk tarif nol rupiah.",
                                                            "plain":  "Data harga, penduduk, PDRB, dan sektor usaha bisa dipakai untuk studi kelayakan dan perencanaan bisnis. Data publik gratis di website. Untuk penggunaan komersial atas produk berbayar, berlaku tarif PNBP penuh, tidak termasuk tarif nol rupiah."
                                                        }
                                                    ],
                                         "plainText":  "Data harga, penduduk, PDRB, dan sektor usaha bisa dipakai untuk studi kelayakan dan perencanaan bisnis. Data publik gratis di website. Untuk penggunaan komersial atas produk berbayar, berlaku tarif PNBP penuh, tidak termasuk tarif nol rupiah."
                                     }
                                 ]
                   },
                   {
                       "id":  "bagian-10",
                       "nomor":  "10",
                       "judul":  "FAQ Lainnya",
                       "kategori":  "FAQ",
                       "topik":  [
                                     {
                                         "id":  "bab-10-53",
                                         "nomor":  "53",
                                         "bagianNomor":  "10",
                                         "bagianJudul":  "FAQ Lainnya",
                                         "jenis":  "FAQ",
                                         "judul":  "Bagaimana menyampaikan kritik, saran, atau pengaduan?",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "Langsung ke petugas atau kotak saran di ruang PST, email bps7311@bps.go.id, website pengaduan.bps.go.id, atau SP4N LAPOR! di lapor.go.id. Setiap pengaduan dicatat dan ditindaklanjuti.",
                                                            "plain":  "Langsung ke petugas atau kotak saran di ruang PST, email bps7311@bps.go.id, website pengaduan.bps.go.id, atau SP4N LAPOR! di lapor.go.id. Setiap pengaduan dicatat dan ditindaklanjuti."
                                                        }
                                                    ],
                                         "plainText":  "Langsung ke petugas atau kotak saran di ruang PST, email bps7311@bps.go.id, website pengaduan.bps.go.id, atau SP4N LAPOR! di lapor.go.id. Setiap pengaduan dicatat dan ditindaklanjuti."
                                     },
                                     {
                                         "id":  "bab-10-54",
                                         "nomor":  "54",
                                         "bagianNomor":  "10",
                                         "bagianJudul":  "FAQ Lainnya",
                                         "jenis":  "FAQ",
                                         "judul":  "Apa itu SKD dan SKM, kenapa saya harus mengisinya?",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "SKD (Survei Kebutuhan Data) dan SKM (Survei Kepuasan Masyarakat) dipakai BPS untuk mengetahui data yang dibutuhkan masyarakat dan menilai kualitas layanan. Jawaban Bapak/Ibu dirahasiakan dan menjadi bahan perbaikan layanan PST.",
                                                            "plain":  "SKD (Survei Kebutuhan Data) dan SKM (Survei Kepuasan Masyarakat) dipakai BPS untuk mengetahui data yang dibutuhkan masyarakat dan menilai kualitas layanan. Jawaban Bapak/Ibu dirahasiakan dan menjadi bahan perbaikan layanan PST."
                                                        }
                                                    ],
                                         "plainText":  "SKD (Survei Kebutuhan Data) dan SKM (Survei Kepuasan Masyarakat) dipakai BPS untuk mengetahui data yang dibutuhkan masyarakat dan menilai kualitas layanan. Jawaban Bapak/Ibu dirahasiakan dan menjadi bahan perbaikan layanan PST."
                                     },
                                     {
                                         "id":  "bab-10-55",
                                         "nomor":  "55",
                                         "bagianNomor":  "10",
                                         "bagianJudul":  "FAQ Lainnya",
                                         "jenis":  "FAQ",
                                         "judul":  "Bagaimana memastikan petugas lapangan BPS itu asli?",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "Petugas resmi membawa surat tugas dari BPS, memakai tanda pengenal resmi, dan pada kegiatan sensus memakai rompi resmi kegiatan tersebut. Pada Sensus Ekonomi 2026, kartu identitas petugas dilengkapi QR code yang bisa dipindai. Petugas BPS tidak pernah meminta PIN, kata sandi, akses rekening, atau biaya apa pun. Jika ragu, hubungi BPS Kabupaten Bone di (0481) 21054 atau tanyakan ke ketua RT/RW setempat.",
                                                            "plain":  "Petugas resmi membawa surat tugas dari BPS, memakai tanda pengenal resmi, dan pada kegiatan sensus memakai rompi resmi kegiatan tersebut. Pada Sensus Ekonomi 2026, kartu identitas petugas dilengkapi QR code yang bisa dipindai. Petugas BPS tidak pernah meminta PIN, kata sandi, akses rekening, atau biaya apa pun. Jika ragu, hubungi BPS Kabupaten Bone di (0481) 21054 atau tanyakan ke ketua RT/RW setempat."
                                                        }
                                                    ],
                                         "plainText":  "Petugas resmi membawa surat tugas dari BPS, memakai tanda pengenal resmi, dan pada kegiatan sensus memakai rompi resmi kegiatan tersebut. Pada Sensus Ekonomi 2026, kartu identitas petugas dilengkapi QR code yang bisa dipindai. Petugas BPS tidak pernah meminta PIN, kata sandi, akses rekening, atau biaya apa pun. Jika ragu, hubungi BPS Kabupaten Bone di (0481) 21054 atau tanyakan ke ketua RT/RW setempat."
                                     }
                                 ]
                   },
                   {
                       "id":  "bagian-11",
                       "nomor":  "11",
                       "judul":  "Lampiran",
                       "kategori":  "Lampiran",
                       "topik":  [
                                     {
                                         "id":  "bab-11-56",
                                         "nomor":  "56",
                                         "bagianNomor":  "11",
                                         "bagianJudul":  "Lampiran",
                                         "jenis":  "Lampiran",
                                         "judul":  "Daftar kontak subject matter",
                                         "special":  "table",
                                         "blocks":  [
                                                        {
                                                            "type":  "table",
                                                            "headers":  [
                                                                            "Fungsi",
                                                                            "Contoh data",
                                                                            "Nama petugas",
                                                                            "Kontak"
                                                                        ],
                                                            "rows":  [
                                                                         [
                                                                             "Statistik Sosial",
                                                                             "Penduduk, pendidikan, kesehatan, kemiskinan, IPM, ketenagakerjaan",
                                                                             "[isi]",
                                                                             "[isi]"
                                                                         ],
                                                                         [
                                                                             "Statistik Produksi",
                                                                             "Pertanian, peternakan, perikanan, industri, konstruksi",
                                                                             "[isi]",
                                                                             "[isi]"
                                                                         ],
                                                                         [
                                                                             "Statistik Distribusi",
                                                                             "Harga, inflasi Watampone, perdagangan, jasa",
                                                                             "[isi]",
                                                                             "[isi]"
                                                                         ],
                                                                         [
                                                                             "Neraca Wilayah dan Analisis Statistik",
                                                                             "PDRB, indikator makro ekonomi",
                                                                             "[isi]",
                                                                             "[isi]"
                                                                         ],
                                                                         [
                                                                             "IPDS",
                                                                             "Website, publikasi, peta wilkerstat, layanan PST",
                                                                             "[isi]",
                                                                             "[isi]"
                                                                         ],
                                                                         [
                                                                             "Supervisor PST",
                                                                             "Pengaduan, kasus khusus, eskalasi",
                                                                             "[isi]",
                                                                             "[isi]"
                                                                         ]
                                                                     ]
                                                        }
                                                    ],
                                         "plainText":  "Fungsi | Contoh data | Nama petugas | Kontak\nStatistik Sosial | Penduduk, pendidikan, kesehatan, kemiskinan, IPM, ketenagakerjaan | [isi] | [isi]\nStatistik Produksi | Pertanian, peternakan, perikanan, industri, konstruksi | [isi] | [isi]\nStatistik Distribusi | Harga, inflasi Watampone, perdagangan, jasa | [isi] | [isi]\nNeraca Wilayah dan Analisis Statistik | PDRB, indikator makro ekonomi | [isi] | [isi]\nIPDS | Website, publikasi, peta wilkerstat, layanan PST | [isi] | [isi]\nSupervisor PST | Pengaduan, kasus khusus, eskalasi | [isi] | [isi]"
                                     },
                                     {
                                         "id":  "bab-11-57",
                                         "nomor":  "57",
                                         "bagianNomor":  "11",
                                         "bagianJudul":  "Lampiran",
                                         "jenis":  "Lampiran",
                                         "judul":  "Template jawaban chat",
                                         "special":  "chat-templates",
                                         "blocks":  [
                                                        {
                                                            "type":  "chat-template",
                                                            "label":  "Salam pembuka",
                                                            "text":  "Selamat pagi/siang, Bapak/Ibu. Terima kasih telah menghubungi PST BPS Kabupaten Bone. Kami [nama petugas] siap membantu. Boleh kami tahu data apa yang dibutuhkan, untuk wilayah dan tahun berapa?",
                                                            "markup":  "**Salam pembuka:** Selamat pagi/siang, Bapak/Ibu. Terima kasih telah menghubungi PST BPS Kabupaten Bone. Kami [nama petugas] siap membantu. Boleh kami tahu data apa yang dibutuhkan, untuk wilayah dan tahun berapa?"
                                                        },
                                                        {
                                                            "type":  "chat-template",
                                                            "label":  "Data tersedia",
                                                            "text":  "Data yang Bapak/Ibu cari tersedia di tautan berikut: [tautan]. Sumber: BPS Kabupaten Bone, [judul tabel/publikasi], [tahun]. Apakah ada data lain yang dibutuhkan?",
                                                            "markup":  "**Data tersedia:** Data yang Bapak/Ibu cari tersedia di tautan berikut: [tautan]. Sumber: BPS Kabupaten Bone, [judul tabel/publikasi], [tahun]. Apakah ada data lain yang dibutuhkan?"
                                                        },
                                                        {
                                                            "type":  "chat-template",
                                                            "label":  "Data tidak tersedia",
                                                            "text":  "Mohon maaf, data [topik] untuk level [wilayah] belum tersedia di BPS. Sebagai alternatif, kami bisa membantu dengan [data pengganti]. Data tersebut juga dikumpulkan oleh [instansi], silakan menghubungi instansi tersebut.",
                                                            "markup":  "**Data tidak tersedia:** Mohon maaf, data [topik] untuk level [wilayah] belum tersedia di BPS. Sebagai alternatif, kami bisa membantu dengan [data pengganti]. Data tersebut juga dikumpulkan oleh [instansi], silakan menghubungi instansi tersebut."
                                                        },
                                                        {
                                                            "type":  "chat-template",
                                                            "label":  "Perlu waktu",
                                                            "text":  "Terima kasih, permintaan sudah kami terima dan sedang kami koordinasikan dengan bagian terkait. Kami akan menghubungi Bapak/Ibu kembali paling lambat [hari/tanggal].",
                                                            "markup":  "**Perlu waktu:** Terima kasih, permintaan sudah kami terima dan sedang kami koordinasikan dengan bagian terkait. Kami akan menghubungi Bapak/Ibu kembali paling lambat [hari/tanggal]."
                                                        },
                                                        {
                                                            "type":  "chat-template",
                                                            "label":  "Pembelian data",
                                                            "text":  "Untuk data mikro, silakan mengajukan melalui silastik.bps.go.id. Kami siap memandu langkah pendaftaran dan pengisiannya.",
                                                            "markup":  "**Pembelian data:** Untuk data mikro, silakan mengajukan melalui silastik.bps.go.id. Kami siap memandu langkah pendaftaran dan pengisiannya."
                                                        },
                                                        {
                                                            "type":  "chat-template",
                                                            "label":  "Penutup",
                                                            "text":  "Terima kasih telah menggunakan layanan PST BPS Kabupaten Bone. Mohon kesediaan Bapak/Ibu mengisi survei kepuasan berikut: [tautan SKD/SKM].",
                                                            "markup":  "**Penutup:** Terima kasih telah menggunakan layanan PST BPS Kabupaten Bone. Mohon kesediaan Bapak/Ibu mengisi survei kepuasan berikut: [tautan SKD/SKM]."
                                                        }
                                                    ],
                                         "plainText":  "Salam pembuka: Selamat pagi/siang, Bapak/Ibu. Terima kasih telah menghubungi PST BPS Kabupaten Bone. Kami [nama petugas] siap membantu. Boleh kami tahu data apa yang dibutuhkan, untuk wilayah dan tahun berapa?\nData tersedia: Data yang Bapak/Ibu cari tersedia di tautan berikut: [tautan]. Sumber: BPS Kabupaten Bone, [judul tabel/publikasi], [tahun]. Apakah ada data lain yang dibutuhkan?\nData tidak tersedia: Mohon maaf, data [topik] untuk level [wilayah] belum tersedia di BPS. Sebagai alternatif, kami bisa membantu dengan [data pengganti]. Data tersebut juga dikumpulkan oleh [instansi], silakan menghubungi instansi tersebut.\nPerlu waktu: Terima kasih, permintaan sudah kami terima dan sedang kami koordinasikan dengan bagian terkait. Kami akan menghubungi Bapak/Ibu kembali paling lambat [hari/tanggal].\nPembelian data: Untuk data mikro, silakan mengajukan melalui silastik.bps.go.id. Kami siap memandu langkah pendaftaran dan pengisiannya.\nPenutup: Terima kasih telah menggunakan layanan PST BPS Kabupaten Bone. Mohon kesediaan Bapak/Ibu mengisi survei kepuasan berikut: [tautan SKD/SKM]."
                                     },
                                     {
                                         "id":  "bab-11-58",
                                         "nomor":  "58",
                                         "bagianNomor":  "11",
                                         "bagianJudul":  "Lampiran",
                                         "jenis":  "Lampiran",
                                         "judul":  "Template surat balasan permintaan data",
                                         "special":  "letter-template",
                                         "blocks":  [
                                                        {
                                                            "type":  "letter-line",
                                                            "text":  "**Nomor:** [nomor surat]",
                                                            "plain":  "Nomor: [nomor surat]"
                                                        },
                                                        {
                                                            "type":  "letter-line",
                                                            "text":  "**Lampiran:** [jumlah] berkas",
                                                            "plain":  "Lampiran: [jumlah] berkas"
                                                        },
                                                        {
                                                            "type":  "letter-line",
                                                            "text":  "**Hal:** Jawaban Permintaan Data",
                                                            "plain":  "Hal: Jawaban Permintaan Data"
                                                        },
                                                        {
                                                            "type":  "letter-line",
                                                            "text":  "Yth. [jabatan dan nama instansi pemohon]",
                                                            "plain":  "Yth. [jabatan dan nama instansi pemohon]"
                                                        },
                                                        {
                                                            "type":  "letter-line",
                                                            "text":  "Menindaklanjuti surat Bapak/Ibu Nomor [nomor] tanggal [tanggal] perihal permintaan data [topik], bersama ini kami sampaikan data yang diminta sebagaimana terlampir. Data bersumber dari [judul publikasi/tabel] BPS Kabupaten Bone. Data yang tidak tersedia di BPS adalah [daftar], dan dapat diperoleh dari [instansi rujukan].",
                                                            "plain":  "Menindaklanjuti surat Bapak/Ibu Nomor [nomor] tanggal [tanggal] perihal permintaan data [topik], bersama ini kami sampaikan data yang diminta sebagaimana terlampir. Data bersumber dari [judul publikasi/tabel] BPS Kabupaten Bone. Data yang tidak tersedia di BPS adalah [daftar], dan dapat diperoleh dari [instansi rujukan]."
                                                        },
                                                        {
                                                            "type":  "letter-line",
                                                            "text":  "Dalam penggunaan data, mohon mencantumkan BPS Kabupaten Bone sebagai sumber. Atas perhatian dan kerja samanya, kami ucapkan terima kasih.",
                                                            "plain":  "Dalam penggunaan data, mohon mencantumkan BPS Kabupaten Bone sebagai sumber. Atas perhatian dan kerja samanya, kami ucapkan terima kasih."
                                                        },
                                                        {
                                                            "type":  "letter-line",
                                                            "text":  "[Kepala BPS Kabupaten Bone, tanda tangan, nama, NIP]",
                                                            "plain":  "[Kepala BPS Kabupaten Bone, tanda tangan, nama, NIP]"
                                                        }
                                                    ],
                                         "plainText":  "Nomor: [nomor surat]\nLampiran: [jumlah] berkas\nHal: Jawaban Permintaan Data\nYth. [jabatan dan nama instansi pemohon]\nMenindaklanjuti surat Bapak/Ibu Nomor [nomor] tanggal [tanggal] perihal permintaan data [topik], bersama ini kami sampaikan data yang diminta sebagaimana terlampir. Data bersumber dari [judul publikasi/tabel] BPS Kabupaten Bone. Data yang tidak tersedia di BPS adalah [daftar], dan dapat diperoleh dari [instansi rujukan].\nDalam penggunaan data, mohon mencantumkan BPS Kabupaten Bone sebagai sumber. Atas perhatian dan kerja samanya, kami ucapkan terima kasih.\n[Kepala BPS Kabupaten Bone, tanda tangan, nama, NIP]"
                                     },
                                     {
                                         "id":  "bab-11-59",
                                         "nomor":  "59",
                                         "bagianNomor":  "11",
                                         "bagianJudul":  "Lampiran",
                                         "jenis":  "Lampiran",
                                         "judul":  "Checklist harian petugas",
                                         "special":  "checklist",
                                         "blocks":  [
                                                        {
                                                            "type":  "checklist",
                                                            "items":  [
                                                                          {
                                                                              "id":  "check-59-1",
                                                                              "text":  "Ruang PST bersih, rapi, dan papan informasi terpasang.",
                                                                              "plain":  "Ruang PST bersih, rapi, dan papan informasi terpasang."
                                                                          },
                                                                          {
                                                                              "id":  "check-59-2",
                                                                              "text":  "Komputer layanan menyala dan internet lancar.",
                                                                              "plain":  "Komputer layanan menyala dan internet lancar."
                                                                          },
                                                                          {
                                                                              "id":  "check-59-3",
                                                                              "text":  "Website BPS, PST online, dan Silastik bisa dibuka.",
                                                                              "plain":  "Website BPS, PST online, dan Silastik bisa dibuka."
                                                                          },
                                                                          {
                                                                              "id":  "check-59-4",
                                                                              "text":  "Buku tamu elektronik dan tautan SKD/SKM siap.",
                                                                              "plain":  "Buku tamu elektronik dan tautan SKD/SKM siap."
                                                                          },
                                                                          {
                                                                              "id":  "check-59-5",
                                                                              "text":  "Publikasi terbaru terpajang di rak.",
                                                                              "plain":  "Publikasi terbaru terpajang di rak."
                                                                          },
                                                                          {
                                                                              "id":  "check-59-6",
                                                                              "text":  "WhatsApp layanan dan email sudah dicek.",
                                                                              "plain":  "WhatsApp layanan dan email sudah dicek."
                                                                          },
                                                                          {
                                                                              "id":  "check-59-7",
                                                                              "text":  "Rekap harian terisi sebelum layanan ditutup.",
                                                                              "plain":  "Rekap harian terisi sebelum layanan ditutup."
                                                                          },
                                                                          {
                                                                              "id":  "check-59-8",
                                                                              "text":  "Pesan online yang belum selesai sudah ditandai.",
                                                                              "plain":  "Pesan online yang belum selesai sudah ditandai."
                                                                          }
                                                                      ]
                                                        }
                                                    ],
                                         "plainText":  "Ruang PST bersih, rapi, dan papan informasi terpasang.\nKomputer layanan menyala dan internet lancar.\nWebsite BPS, PST online, dan Silastik bisa dibuka.\nBuku tamu elektronik dan tautan SKD/SKM siap.\nPublikasi terbaru terpajang di rak.\nWhatsApp layanan dan email sudah dicek.\nRekap harian terisi sebelum layanan ditutup.\nPesan online yang belum selesai sudah ditandai."
                                     },
                                     {
                                         "id":  "bab-11-60",
                                         "nomor":  "60",
                                         "bagianNomor":  "11",
                                         "bagianJudul":  "Lampiran",
                                         "jenis":  "Lampiran",
                                         "judul":  "Publikasi rutin BPS Kabupaten Bone",
                                         "special":  null,
                                         "blocks":  [
                                                        {
                                                            "type":  "ul",
                                                            "items":  [
                                                                          "**Kabupaten Bone Dalam Angka:** tahunan, ringkasan semua bidang data kabupaten.",
                                                                          "**Kecamatan Dalam Angka:** tahunan, satu publikasi untuk setiap kecamatan, berisi data sampai tingkat desa/kelurahan.",
                                                                          "**Indikator Makro Sosial Ekonomi Kabupaten Bone:** tahunan.",
                                                                          "**PDRB Kabupaten Bone menurut Lapangan Usaha** dan **menurut Pengeluaran:** tahunan, series lima tahun.",
                                                                          "**Inflasi Watampone:** tahunan, dengan rilis inflasi bulanan melalui Berita Resmi Statistik.",
                                                                          "**Analisis Hasil Survei Kebutuhan Data:** tahunan."
                                                                      ]
                                                        },
                                                        {
                                                            "type":  "paragraph",
                                                            "text":  "Jadwal rilis pasti mengikuti ARC BPS. Cek ulang judul dan jadwal setiap awal tahun.",
                                                            "plain":  "Jadwal rilis pasti mengikuti ARC BPS. Cek ulang judul dan jadwal setiap awal tahun."
                                                        }
                                                    ],
                                         "plainText":  "Kabupaten Bone Dalam Angka: tahunan, ringkasan semua bidang data kabupaten.\nKecamatan Dalam Angka: tahunan, satu publikasi untuk setiap kecamatan, berisi data sampai tingkat desa/kelurahan.\nIndikator Makro Sosial Ekonomi Kabupaten Bone: tahunan.\nPDRB Kabupaten Bone menurut Lapangan Usaha dan menurut Pengeluaran: tahunan, series lima tahun.\nInflasi Watampone: tahunan, dengan rilis inflasi bulanan melalui Berita Resmi Statistik.\nAnalisis Hasil Survei Kebutuhan Data: tahunan.\nJadwal rilis pasti mengikuti ARC BPS. Cek ulang judul dan jadwal setiap awal tahun."
                                     }
                                 ]
                   }
               ]
};