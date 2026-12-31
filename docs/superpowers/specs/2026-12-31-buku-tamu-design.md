# Buku Tamu PST (menggantikan Checklist Harian)

Tanggal: 31 Desember 2026

## Maksud

PST BPS Kabupaten Bone butuh buku tamu digital. Konsumen mencatat dirinya sendiri, lalu petugas melengkapi hasil layanannya. Data ini dipakai untuk rekap harian dan bulanan (SOP 26) dan SKD. Checklist Harian petugas (Lampiran 59) tidak dipakai lagi, jadi buku tamu mengambil tempatnya.

## Tujuan

- Tombol "Checklist Harian" di halaman SOP & FAQ diganti tombol **Buku Tamu**, yang membuka rute `#buku-tamu`.
- **Bagian konsumen**:
  - Kolom wajib: Nama, No. HP/WhatsApp, Instansi/asal, Data yang dicari.
  - Kolom tambahan: Jenis kelamin, Pekerjaan, Tujuan penggunaan data.
  - Setelah kirim muncul pesan terima kasih, lalu form kembali kosong untuk tamu berikutnya.
- **Bagian petugas**, dibuka dengan PIN:
  - Daftar tamu hari ini yang belum dilengkapi.
  - Petugas mengisi Jenis layanan, Kanal (datang langsung, WhatsApp, email, online), Status data (diperoleh sesuai, diperoleh tidak sesuai, belum diperoleh), Nama petugas, dan Catatan.
  - Petugas juga bisa menambah tamu dari kanal WhatsApp atau email.
- **Penyimpanan**: setiap isian menjadi satu baris di Google Sheet kantor, lewat Google Apps Script web app.
- **Lampiran 59 dihapus seluruhnya**:
  - Topik dihapus dari `data.js`.
  - Fitur checklist interaktif, pintasan di sidebar, dan lencana 0/7 dihapus.
  - Rujukan "(lihat Lampiran 59)" di SOP 04 dihapus.
  - Jumlah pokok bahasan menjadi 59. Nomor topik lain tidak diubah, jadi Lampiran 60 tetap bernomor 60.

## Bukan tujuan

- Halaman rekap atau grafik tamu di situs. Rekap dibuat di Google Sheet.
- QR code di situs. QR untuk ditempel di meja bisa dibuat terpisah dari URL `#buku-tamu`.
- Akun atau login per petugas. Satu PIN bersama sudah cukup.

## Yang tidak boleh terjadi

- Nama atau nomor HP tamu bisa dibaca siapa saja yang membuka situs publik.
- Form tampak berhasil padahal data tidak tersimpan di mana pun.
- Isian hilang karena internet putus sesaat.

## Batasan

- Situs statis di Vercel (vanilla JS, tanpa build, tanpa server). File baru situs harus masuk daftar `.vercelignore`.
- Situs juga dijalankan lewat server lokal kantor (`start-server.ps1`).
- Tema terang/gelap, gaya pil, dan pola rute hash yang sudah ada tetap dipakai.

## Pendekatan yang dipertimbangkan

1. **Google Sheet lewat Apps Script (dipilih).** Data bersama, bisa dibuka dari perangkat mana saja, dan rekap mudah dibuat. Setup sekitar 5 menit oleh pengguna. PIN petugas dicek di Apps Script.
2. **Hanya di browser komputer PST (localStorage) dan unduh CSV.** Tanpa setup, tapi data hilang kalau cache dibersihkan dan hanya ada di satu perangkat.
3. **Database Vercel dan halaman rekap dengan sandi.** Paling rapi, tapi setup terberat dan butuh kuota atau akun Vercel.

Pengguna memilih pendekatan 1.

## Rancangan

**Apps Script** (`tools/buku-tamu-apps-script.gs`, tidak ikut di-deploy)

- `doPost`, aksi `tambah`:
  - Menambah baris berisi id (UUID dari klien, supaya kiriman ulang tidak dobel), waktu, dan kolom konsumen. Status awalnya "Menunggu".
  - Ada kolom jebakan (honeypot) untuk menahan spam.
- `doPost`, aksi `daftar`, dengan PIN:
  - Mengembalikan tamu hari ini berstatus Menunggu.
  - PIN salah dijawab dengan galat.
- `doPost`, aksi `lengkapi`, dengan PIN:
  - Mengisi kolom petugas pada baris dengan id tersebut dan mengubah statusnya menjadi "Selesai".
- PIN disimpan di Script Properties (`PIN_PETUGAS`), bukan di kode situs.
- Permintaan dikirim sebagai `text/plain` supaya tidak memicu preflight CORS.

**Situs**

- Konstanta `BUKU_TAMU_URL` di `app.js`. Kalau kosong, halaman menampilkan "Buku tamu belum terhubung ke Google Sheet" dan tombol kirim dinonaktifkan.
- Kiriman yang gagal karena jaringan masuk antrean di localStorage dan dikirim ulang saat online atau saat halaman dibuka.
- PIN petugas disimpan di sessionStorage selama tab terbuka.
- Langkah setup untuk pengguna ditulis di README.

## Diserahkan ke pembangun

Tata letak form, urutan pilihan dropdown, dan teks pesan, mengikuti gaya situs yang sudah ada.
