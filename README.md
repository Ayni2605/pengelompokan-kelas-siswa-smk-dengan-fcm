# FCM Classify — Prototype React

Prototype web untuk pengelompokan kelas siswa menggunakan algoritma Fuzzy C-Means (FCM), berdasarkan jurnal:

**Penerapan Fuzzy C-Means Dalam Penentuan Kelas Siswa di Sekolah Menengah Kejuruan**  
Fusthotun N.M. Falah, Yustina R.W. Utami, Wawan L.Y. Saptomo — Jurnal TIKomSiN, Vol. 12 No. 1, April 2024, hlm. 41–48.

## Menjalankan aplikasi

Pastikan Node.js dan npm sudah terpasang.

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Vite (biasanya http://localhost:5173).

Untuk build produksi:

```bash
npm run build
npm run preview
```

## Fitur
- Dashboard ringkasan.
- CRUD data siswa.
- Dataset awal 26 siswa dari Tabel 1 jurnal (X1 = rata-rata nilai produktif, X2 = nilai sikap dan kepribadian).
- Pengaturan parameter FCM sesuai jurnal: c=2, m=2, MaxIter=100, ξ=10^-6, P0=0, t=1.
- Perhitungan FCM iteratif dengan inisialisasi acak deterministik agar hasil dapat direproduksi.
- Tampilan pusat klaster, fungsi objektif, perubahan matriks partisi, riwayat iterasi, dan derajat keanggotaan.
- Ekspor hasil ke CSV.
- Penyimpanan data dan parameter di localStorage browser.
- Simulasi pengelolaan akun.

## Catatan penting
1. Jurnal melaporkan hasil akhir 21 siswa pada Cluster 1 (kelas industri PLN) dan 5 siswa pada Cluster 2 (kelas reguler), serta Silhouette Coefficient global 0,81 (Strong Structure).
2. Prototype menghitung FCM dari data yang aktif. Karena matriks partisi awal pada FCM dibangkitkan acak, angka keanggotaan rinci dapat berbeda dari tabel jurnal. Seed acak dibuat tetap agar proses prototype konsisten saat diulang dengan data dan parameter yang sama.
3. Nilai Silhouette Coefficient 0,81 pada halaman hasil ditampilkan sebagai nilai yang dilaporkan jurnal, bukan dihitung ulang oleh prototype.
4. Pemetaan nama klaster menggunakan pusat nilai produktif: klaster dengan pusat X1 lebih tinggi dilabeli kelas industri PLN, dan klaster dengan pusat X1 lebih rendah dilabeli kelas reguler. Ini mengikuti identifikasi hasil pada jurnal.
5. Halaman akun adalah simulasi frontend. Belum ada autentikasi, backend, atau database server.
6. Prototype ini merupakan implementasi demonstrasi untuk presentasi, bukan sistem keputusan penerimaan kelas industri yang siap dipakai tanpa validasi pihak sekolah.
