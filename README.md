# agenPST

SOP & FAQ Pelayanan Statistik Terpadu (PST) dan Cheat Sheet Indikator Makro, BPS Kabupaten Bone.

Situs: https://agen-pst.vercel.app

## Isi

| Berkas | Isi |
| --- | --- |
| `index.html`, `style.css`, `app.js` | Halaman, tampilan, dan logika (vanilla JS, tanpa build) |
| `data.js` | Data SOP & FAQ (`window.PST_HANDBOOK_DATA`) |
| `data-makro.js` | Data Indikator Makro (`window.PST_MAKRO_DATA`) |
| `vendor/chart.umd.js` | Chart.js v4.6.4, di-host sendiri (CDN jsDelivr diblokir di beberapa jaringan) |
| `*.docx` | Naskah sumber SOP & Indikator Makro |
| `Jalankan-Server-Kantor.bat`, `start-server.ps1` | Server lokal untuk komputer kantor (port 8080) |
| `buku-tamu-core.js` | Validasi dan antrean Buku Tamu (`window.PSTBukuTamu`) |
| `tools/buku-tamu-apps-script.gs` | Skrip Google Sheet untuk Buku Tamu (ditempel di Apps Script, tidak ikut di-deploy) |

## Update situs

Setiap push ke branch `main` otomatis di-deploy Vercel ke https://agen-pst.vercel.app.

```bash
git add -A
git commit -m "Update data makro"
git push
```

Hanya file di daftar `.vercelignore` yang ikut ter-deploy. Kalau menambah file atau folder baru untuk situs, tambahkan juga ke sana.

## Buku Tamu: hubungkan Google Sheet

Halaman Buku Tamu (`#buku-tamu`) menyimpan setiap tamu sebagai satu baris di Google Sheet kantor. Sebelum disambungkan, halaman itu menampilkan "Buku tamu belum terhubung" dan tombol Kirim tidak aktif.

1. Buat Google Sheet baru dengan akun kantor, misalnya "Buku Tamu PST 2027".
2. Buka menu **Ekstensi → Apps Script**. Hapus isi `Code.gs`, lalu tempel seluruh isi [`tools/buku-tamu-apps-script.gs`](tools/buku-tamu-apps-script.gs). Klik Simpan.
3. Buka **Setelan project** (ikon roda gigi) → **Properti skrip** → **Tambahkan properti skrip**. Isi nama `PIN_PETUGAS` dan nilai PIN petugas, misalnya 6 angka. PIN ini dipakai untuk membuka bagian Petugas di halaman Buku Tamu. Jangan menuliskannya di kode situs.
4. Klik **Terapkan → Deployment baru**. Pilih jenis **Aplikasi web**, isi *Jalankan sebagai* **Saya** dan *Yang memiliki akses* **Siapa saja**, lalu klik Terapkan. Izinkan akses ketika diminta.
5. Salin **URL aplikasi web** (berakhiran `/exec`), lalu tempel di `app.js` pada baris `const BUKU_TAMU_URL = "";`. Commit dan push.

Sheet "Buku Tamu" dibuat otomatis saat tamu pertama dikirim. Kolom Status berisi **Menunggu** sampai petugas melengkapi layanan, lalu berubah menjadi **Selesai**.

Kalau skrip diubah, perbarui deployment yang sama lewat **Terapkan → Kelola deployment → Edit → Versi baru**, supaya URL-nya tidak berubah.
