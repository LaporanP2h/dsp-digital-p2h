DSP P2H DIGITAL V7 — SIMPLE SINGLE-PAGE & LIGHTWEIGHT

PAKET FILE:
- index.html
- app.js
- sw.js
- manifest.webmanifest
- FORM_P2H.pdf
- DSP_LOGO.png
- DSP_EMBLEM.png
- README.txt

PERUBAHAN V7 BERDASARKAN MASUKAN:
- Menghapus alur langkah 1–4 dan progress wizard.
- Setelah tombol "Buka Form Pengisian" ditekan, seluruh bagian formulir langsung tampil dalam satu halaman panjang yang dapat discroll.
- Bagian form tetap berurutan: Identitas, P2H, Daily Log Book, Dokumen.
- Menghapus tulisan "Fixed Plant"; label aplikasi menggunakan "Departemen General Affair".
- Logo DSP berada di atas formulir pengisian.
- Tema dominan putih-biru dengan pilihan Mode Siang dan Mode Malam.
- Dashboard awal disederhanakan menjadi tombol Buka Form Pengisian dan Lanjutkan Draft.
- Tombol bawah hanya Reset dan Buat PDF & Bagikan.
- PDF-lib tidak lagi diunduh saat aplikasi dibuka. Mesin PDF baru dimuat ketika pengguna menekan tombol Buat PDF.
- Service worker tidak lagi mengunduh PDF master dan pustaka PDF saat instalasi awal; file besar dimuat saat diperlukan. Aset inti dan logo tetap dicache.
- Cache diperbarui ke V7 agar perangkat mengambil versi baru.

FUNGSI YANG DIPERTAHANKAN:
- Master PDF P2H kendaraan DSP dan Daily Log Book.
- Enam perjalanan; jam, KM, HM awal dan akhir.
- Nama/tanda tangan Driver-Pembuat dan Pemeriksa.
- Nama driver perjalanan pada kolom paling kanan hanya dicetak bila perjalanan memiliki KM awal/akhir atau Job/Pekerjaan.
- Draft lokal, tanda tangan, mode siang/malam, dan pembuatan PDF.

CARA DEPLOY:
1. Extract ZIP.
2. Upload dan replace seluruh file di root repository GitHub, termasuk DSP_LOGO.png dan DSP_EMBLEM.png.
3. Commit ke branch utama dan tunggu Vercel Ready.
4. Tutup aplikasi/PWA sepenuhnya, lalu buka ulang saat online agar cache V7 terpasang.
5. Tekan Buka Form Pengisian. Semua bagian harus terlihat dalam satu halaman scroll.
6. Uji penyimpanan draft dan pembuatan PDF.

PEMERIKSAAN:
- JavaScript lolos pemeriksaan sintaks.
- Tidak ditemukan ID HTML ganda.
- Empat bagian formulir terletak dalam satu layar form.
- Mesin PDF dimuat saat diperlukan, bukan pada pembukaan awal.
- Uji akhir pada iPhone/Android dan hasil cetak PDF tetap diperlukan sebelum operasional.


V8 HOTFIX — PDF LOADER
- Memperbaiki pemuatan pdf-lib yang pada V7 hanya mencoba satu CDN.
- Loader sekarang mencoba file lokal terlebih dahulu, lalu cdnjs, jsDelivr, dan unpkg sebagai fallback.
- Service worker mengelola cache untuk ketiga host CDN agar file library yang berhasil dimuat dapat digunakan kembali saat offline.
- Cache service worker dinaikkan ke V8.
- Saat pertama kali memuat library, koneksi internet tetap diperlukan jika belum ada salinan cache lokal.
