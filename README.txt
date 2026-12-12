DSP P2H DIGITAL V9.2 — CONDITION NOTES LAYOUT PATCH

Perubahan tunggal:
- Catatan Kondisi Unit diberi inset kiri lebih lega.
- Posisi teks diturunkan sedikit agar terpisah dari judul.
- Lebar pembungkus teks disesuaikan agar tidak melewati batas kotak.
- Kapasitas baris dinaikkan menjadi 5 baris.

Tidak diubah:
- Master PDF dan ukuran halaman.
- Header P2H yang sudah disetujui pada V9.1.
- Tabel pemeriksaan, Fuel, tanda tangan, Daily Log Book.
- Mesin PDF lokal, preview, unduh, bagikan.
- Identitas/logo aplikasi dan ikon iPhone/Android.

Deploy:
1. Extract ZIP.
2. Upload dan replace seluruh 12 file di root repository GitHub.
3. Commit ke branch main.
4. Tunggu Vercel Ready.
5. Tutup aplikasi/PWA di HP, lalu buka kembali.

QA:
- JavaScript diperiksa dengan node --check.
- ZIP diuji integritasnya.
- Validasi visual akhir dilakukan melalui PDF hasil pengisian di perangkat.
