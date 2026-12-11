DSP P2H DIGITAL V9 — LOCAL PDF ENGINE & PREVIEW

ISI PAKET:
- index.html
- app.js
- sw.js
- manifest.webmanifest
- FORM_P2H.pdf (master PDF asli untuk arsip/referensi)
- master_bg.jpg (render master resmi DSP pada 240 dpi, dipakai mesin PDF lokal)
- DSP_LOGO.png
- DSP_EMBLEM.png
- README.txt

PERBAIKAN UTAMA V9:
1. Pembuatan PDF tidak lagi memakai pdf-lib atau CDN eksternal. Tidak ada permintaan ke jsDelivr, cdnjs, atau unpkg saat membuat dokumen.
2. Master resmi dirender menjadi latar 240 dpi dan ikut disimpan dalam paket. Service Worker menyimpan master_bg.jpg di cache perangkat.
3. Pengisian teks, centang, dan tanda tangan dirender langsung di perangkat, kemudian dibungkus menjadi PDF satu halaman ukuran Letter sesuai ukuran master asli (612 x 792 pt).
4. Koordinat dikalibrasi ulang menggunakan halaman master asli: identitas P2H, 30 item pemeriksaan, fuel, catatan, nama/tanda tangan, header Daily Log Book, enam perjalanan, dan pengesahan bawah.
5. Setelah PDF dibuat, pratinjau tampil di dalam aplikasi. Pengguna dapat memilih Unduh PDF atau Bagikan PDF.
6. Proses pembuatan memakai canvas lokal dan kompresi JPEG; tidak menunggu unduhan pustaka eksternal.

FUNGSI YANG DIPERTAHANKAN:
- Tampilan satu halaman (single-page), tema siang/malam, logo DSP.
- Draft otomatis di perangkat.
- Delapan pemeriksaan permukaan, item komponen, dan pilihan kebocoran.
- Enam perjalanan dengan jam, KM, HM awal/akhir, rute, pekerjaan, dan driver perjalanan.
- Driver perjalanan dicetak pada kolom paling kanan hanya jika ada KM awal/akhir atau Job/Pekerjaan.
- Nama dan tanda tangan Driver/Pembuat serta Pemeriksa hanya diisi satu kali, digunakan pada bagian P2H dan pengesahan Daily Log Book.

CARA DEPLOY:
1. Extract ZIP.
2. Upload dan replace semua file di root repository GitHub, termasuk master_bg.jpg dan dua file logo PNG.
3. Commit ke branch main dan tunggu Vercel berstatus Ready.
4. Tutup aplikasi/PWA di HP sepenuhnya, buka ulang saat online agar cache V9 terpasang.
5. Isi form uji, tekan Buat PDF & Bagikan. Pratinjau harus terbuka; coba Unduh PDF dan Bagikan PDF.

CATATAN TEKNIS:
- Ukuran halaman mengikuti master sumber: Letter 612 x 792 pt, bukan A4.
- PDF keluaran menggunakan latar raster 240 dpi agar pembuatan cepat dan konsisten di browser HP. Tulisan dan tanda tangan dirender pada kanvas 240 dpi sebelum disimpan.
- Pengujian source: JavaScript lolos pemeriksaan sintaks, ID HTML tidak ganda, PDF hasil uji valid satu halaman ukuran Letter.
- Tetap lakukan uji akhir pada iPhone/Android operasional untuk memastikan alur berbagi file sesuai versi browser.
