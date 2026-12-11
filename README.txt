DSP P2H DIGITAL V3 — PAKET GITHUB / VERCEL

FILE DI ROOT REPOSITORY:
- index.html
- app.js
- sw.js
- manifest.webmanifest
- FORM_P2H.pdf

PERUBAHAN V3:
- Master PDF FORM P2H(1).pdf digunakan sebagai latar belakang A4.
- Nama/tanda tangan Driver sekaligus Pembuat diisi satu kali dan digunakan pada P2H serta Dibuat Oleh di Daily Log Book.
- Nama/tanda tangan Pemeriksa diisi satu kali dan digunakan pada P2H serta Diperiksa Oleh di Daily Log Book.
- Daily Log Book menyediakan 6 perjalanan; setiap perjalanan memiliki nama driver sendiri.
- Jam, KM, dan HM memiliki nilai Awal dan Akhir.
- Rute dan Job/Pekerjaan diisi per perjalanan; nama driver diletakkan pada kolom paling kanan.
- Draft isian dan tanda tangan disimpan di localStorage perangkat.
- Service worker melakukan cache aplikasi, master PDF, dan pustaka PDF setelah dibuka online.

DEPLOY:
1. Upload semua file ke root repository GitHub dan replace file lama.
2. Commit ke main branch.
3. Tunggu deployment Vercel berstatus Ready.
4. Buka URL aplikasi online sekali dan tunggu status service worker/cache selesai.
5. Uji PDF sebelum digunakan resmi.

CATATAN:
- Build preset Vercel: Other; Build Command kosong; Output Directory ./
- Pengiriman WhatsApp memerlukan tindakan pengguna untuk memilih kontak dan melampirkan file jika menu share perangkat tidak mendukung lampiran langsung.
- Kalibrasi koordinat PDF adalah berdasarkan master satu halaman A4 yang disediakan. Periksa hasil cetak/preview sebelum dipakai sebagai dokumen resmi.
