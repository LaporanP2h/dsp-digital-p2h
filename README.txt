DSP GA DIGITAL V10 — CORPORATE EDITION

Basis: DSP P2H Digital V9.1 (PDF Local Engine + approved header alignment + DSP icon assets).

Perapihan V10:
- Header aplikasi dirapikan dengan lockup lambang DSP dan identitas PT Dua Samudera Perkasa / Departemen General Affair.
- Palet putih-biru korporat dipertahankan sebagai mode siang; mode malam tetap tersedia.
- Tombol tema dan status koneksi ditata ulang agar lebih seimbang di layar HP.
- Kartu dashboard, formulir, jarak, tombol bawah, dan preview PDF diseragamkan.
- Ikon iOS/Android DSP tetap disertakan.
- Cache Service Worker dinaikkan ke V10 agar perangkat mengambil aset tampilan terbaru.

Fungsi yang dipertahankan:
- Form P2H dan Daily Log Book dalam satu halaman pengisian.
- Draft lokal dan tanda tangan.
- Mesin PDF lokal, pratinjau, unduh, dan bagikan.
- Master PDF dan koordinat PDF V9.1, termasuk koreksi header yang telah disetujui.
- Tidak ada perubahan pada data field, pemeriksaan, atau koordinat PDF.

Isi paket:
index.html, app.js, sw.js, manifest.webmanifest, FORM_P2H.pdf, master_bg.jpg,
DSP_LOGO.png, DSP_EMBLEM.png, apple-touch-icon.png, dsp-icon-192.png,
dsp-icon-512.png, README.txt.

DEPLOY:
1. Extract ZIP.
2. Upload seluruh file ke root repository dsp-digital-p2h pada branch main.
3. Replace file dengan nama yang sama.
4. Commit changes.
5. Tunggu deployment Vercel berstatus Ready.
6. Pada iPhone: hapus ikon P2H lama dari Home Screen, buka URL melalui Safari, lalu Share > Add to Home Screen.
7. Buka aplikasi baru dan periksa ikon, mode siang/malam, form, serta PDF.

Catatan: perubahan V10 berfokus pada presentasi dan cache. Hasil PDF tetap mengikuti mesin dan layout V9.1 yang sudah disetujui. Uji pada perangkat setelah deployment sebelum dipakai seluruh driver.
