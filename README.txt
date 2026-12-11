DSP P2H DIGITAL V9.1 — HEADER ALIGNMENT HOTFIX

Perubahan tunggal:
- Posisi teks pada baris identitas/header P2H (Tanggal, No. Unit, KM/HM, Lokasi) diturunkan dari koordinat y=169 ke y=186.
- Centang Shift diturunkan dari y=166 ke y=181.
- Perubahan hanya mengenai header identitas P2H halaman pertama.

Tidak diubah:
- Daily Log Book.
- Tabel pemeriksaan dan seluruh koordinat item.
- Kolom Fuel dan catatan.
- Tanda tangan.
- Master PDF, ukuran halaman, kompresi, preview, unduh, dan bagikan.

Deploy:
1. Extract ZIP.
2. Upload dan replace seluruh file di root repository GitHub.
3. Commit ke branch main.
4. Tunggu Vercel Ready.
5. Tutup PWA/browser di HP dan buka ulang agar cache V9.1 terpasang.

QA:
- Perubahan dibatasi pada enam koordinat header.
- JavaScript syntax dan integritas ZIP diperiksa.
- Validasi visual akhir tetap dilakukan melalui PDF hasil pengisian di perangkat.
