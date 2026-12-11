DSP P2H DIGITAL — PAKET GITHUB / VERCEL

UPLOAD SEMUA FILE INI KE ROOT REPOSITORY:
- index.html
- app.js
- sw.js
- manifest.webmanifest
- FORM_P2H.pdf

Deploy di Vercel:
Framework Preset: Other
Build Command: kosong
Output Directory: .

FITUR:
- Form mobile-first untuk HP.
- Struktur isi mengikuti master PDF yang diberikan.
- PDF dibuat dengan master PDF asli sebagai background (layout dasar, logo, tabel, garis dipertahankan).
- Tanda tangan menggunakan canvas.
- Draft isian disimpan lokal di browser.
- Service worker menyimpan aset agar aplikasi dapat dibuka offline setelah kunjungan online pertama.

CATATAN PENTING:
- Offline membutuhkan HTTPS dan minimal satu kali membuka aplikasi saat online agar cache terisi.
- Pustaka PDF (pdf-lib) diambil dari CDN dan dicache oleh service worker pada kunjungan awal.
- Pengiriman WhatsApp: browser menampilkan menu berbagi jika mendukung; jika tidak, PDF diunduh dan WhatsApp dibuka untuk lampiran manual.
- Koordinat overlay teks/tanda centang pada PDF adalah penyetelan awal prototipe; perlu diuji terhadap hasil cetak dan dikalibrasi sebelum dipakai sebagai dokumen resmi.
- Database pusat/monitoring GA belum terhubung.
