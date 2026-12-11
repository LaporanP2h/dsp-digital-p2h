DSP P2H DIGITAL V6 — CORPORATE BRAND & DAY/NIGHT MODE

PAKET ROOT:
- index.html
- app.js
- sw.js
- manifest.webmanifest
- FORM_P2H.pdf
- DSP_LOGO.png
- DSP_EMBLEM.png
- README.txt

PEMBARUAN V6:
- Warna dominan mode siang putih dan biru mengikuti identitas logo DSP.
- Tombol Mode Siang / Mode Malam tersedia pada header.
- Preferensi tema disimpan pada perangkat dan dipakai kembali saat aplikasi dibuka.
- Logo resmi DSP dari file yang diberikan dipasang pada header aplikasi.
- Logo lengkap DSP ditampilkan pada panel putih di atas formulir pengisian agar tulisan logo tetap terbaca dalam mode siang maupun malam.
- Logo DSP dan emblem ikut dimasukkan ke cache offline.
- Cache service worker dinaikkan ke versi V6.

FUNGSI YANG DIPERTAHANKAN:
- Dashboard dan alur bertahap 4 langkah.
- Master PDF P2H kendaraan dan Daily Log Book tetap dipakai.
- Enam perjalanan, KM/HM dan jam Awal/Akhir.
- Input nama/tanda tangan Driver/Pembuat satu kali dan Pemeriksa satu kali.
- Kolom Driver perjalanan di PDF hanya terisi jika ada KM awal/akhir atau Job/Pekerjaan.
- Draft lokal, tanda tangan, dan pembuatan PDF.

PEMASANGAN:
1. Extract ZIP.
2. Upload dan replace seluruh file yang ada di root repository GitHub dengan semua file dalam paket ini (termasuk dua file PNG logo).
3. Commit ke branch utama.
4. Tunggu deployment Vercel selesai.
5. Tutup PWA/browser sepenuhnya, buka ulang aplikasi saat online agar cache V6 terpasang.
6. Coba Mode Siang dan Mode Malam; pastikan logo tampil; lakukan satu pengujian PDF.

QA:
- Ketiga file JavaScript lolos pemeriksaan sintaks.
- Tidak ditemukan ID HTML ganda.
- Tombol tema dan penyimpanan preferensi tema telah diperiksa pada source.
- Tampilan visual aktual dan hasil PDF tetap perlu diverifikasi pada perangkat target setelah deployment.
