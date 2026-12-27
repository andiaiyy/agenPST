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

## Update situs

Setiap push ke branch `main` otomatis di-deploy Vercel ke https://agen-pst.vercel.app.

```bash
git add -A
git commit -m "Update data makro"
git push
```

Hanya file di daftar `.vercelignore` yang ikut ter-deploy. Kalau menambah file atau folder baru untuk situs, tambahkan juga ke sana.
