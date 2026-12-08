# Jelajah Informatika IX

Situs belajar statis untuk Informatika kelas IX. Siswa dapat membuka kisi-kisi, membaca materi, berpindah ke mind map, dan mencoba latihan dengan umpan balik.

## Cakupan

- Bab 3: integrasi aplikasi perkantoran, blog, dan vlog.
- Bab 8: kejahatan/kerawanan digital, perkakas perlindungan, dan kebiasaan menjaga keamanan data.
- Kisi-kisi hanya menampilkan materi, indikator, dan jumlah soal; tidak menampilkan nomor butir atau level kognitif.
- Latihan bersifat tambahan dan tidak menyalin soal ujian.

## Membuka secara lokal

Buka `index.html` pada peramban modern. Situs tidak memerlukan akun, server aplikasi, atau koneksi ke layanan eksternal.

## GitHub Pages

Workflow `.github/workflows/pages.yml` mengunggah isi folder ini sebagai situs setelah perubahan didorong ke branch `main`.

1. Buat repository GitHub khusus untuk situs ini, lalu jadikan isi folder ini sebagai root repository.
2. Dorong file ke branch `main`.
3. Pada pengaturan repository, pilih **Settings > Pages > Build and deployment > GitHub Actions**.
4. Workflow akan menerbitkan situs dan menampilkan alamatnya pada halaman Actions/Pages.

Workspace saat ini belum terhubung ke repository GitHub, jadi konfigurasi telah disiapkan tetapi situs belum dipublikasikan.

## Mengubah materi

Konten, jumlah soal, indikator, mind map, dan latihan berada di `content.js`. Antarmuka dan interaksi berada di `app.js`, sedangkan tampilan responsif berada di `styles.css`.

Sumber materi: *Informatika untuk SMP/MTs Kelas IX* (2022), Bab 3 hlm. 39-64 dan Bab 8 hlm. 163-204.
