Beringin Smart — Sistem Informasi Pengaduan Sarana dan Prasarana Sekolah

«Sistem Informasi dan Portal Pengaduan Sarana Prasarana Sekolah
SMK Negeri 1 Beringin
Kompetensi Keahlian Pengembangan Perangkat Lunak dan Gim (PPLG)
Disusun oleh: Indah Riyani — XII PPLG 3»

---

📌 Tentang Proyek

Beringin Smart merupakan aplikasi berbasis web yang dikembangkan untuk mempermudah proses penyampaian dan penanganan pengaduan sarana dan prasarana di lingkungan SMK Negeri 1 Beringin.

Aplikasi ini membantu siswa menyampaikan laporan mengenai fasilitas sekolah yang mengalami kerusakan atau membutuhkan penanganan. Laporan yang dikirimkan dapat dipantau oleh siswa, sedangkan petugas dapat melihat laporan masuk dan memperbarui status penanganannya.

Proyek ini dikembangkan dengan mengintegrasikan frontend Ionic React dan backend Laravel REST API yang terhubung dengan database MySQL.

---

⚡ Fitur Utama

1. Autentikasi Pengguna
   Sistem login untuk membedakan hak akses siswa dan petugas.

2. Dashboard Siswa
   Menampilkan halaman utama siswa dan daftar laporan pengaduan.

3. Formulir Pengaduan
   Siswa dapat mengisi laporan berupa lokasi, kategori, dan deskripsi kendala sarana prasarana.

4. Daftar Laporan
   Menampilkan laporan yang telah dikirimkan agar dapat dipantau.

5. Halaman Detail Laporan
   Menampilkan informasi lengkap mengenai laporan dan status penanganannya.

6. Dashboard Petugas
   Petugas dapat melihat laporan yang masuk dan melakukan pemantauan.

7. Pembaruan Status Laporan
   Petugas dapat menandai laporan menjadi selesai.

8. Validasi Hak Akses
   Siswa tidak dapat mengubah status laporan. Backend melakukan pemeriksaan hak akses dan menolak permintaan yang tidak memiliki izin.

---

🛠️ Teknologi yang Digunakan

Teknologi| Kegunaan
Ionic React| Pengembangan antarmuka frontend
TypeScript| Bahasa pemrograman frontend
Laravel| Pengembangan backend REST API
PHP| Bahasa pemrograman backend
MySQL| Penyimpanan database
Axios| Menghubungkan frontend dengan API
Laragon| Menjalankan lingkungan pengembangan lokal
Visual Studio Code| Editor kode

---

📁 Struktur Direktori

beringin-smart/
├── Beringin-Smart/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.tsx
│   │   │   ├── Home.tsx
│   │   │   └── Detail.tsx
│   │   ├── context/
│   │   │   └── LaporanContext.tsx
│   │   ├── services/
│   │   │   └── api.ts
│   │   └── types/
│   │       └── laporan.ts
│   └── package.json
│
├── beringin-backend/
│   ├── app/
│   ├── database/
│   ├── routes/
│   │   └── api.php
│   ├── config/
│   └── .env.example
│
├── screenshots/
│   ├── SS1_Halaman_Login.png
│   ├── SS2_Dashboard_Siswa.png
│   ├── SS3_Form_Tambah_Pengaduan.png
│   ├── SS4_Daftar_Laporan_Siswa.png
│   ├── SS5_Detail_Laporan_Siswa.png
│   ├── SS6_Dashboard_Petugas.png
│   ├── SS7_Detail_Laporan_Petugas.png
│   └── SS8_Pengujian_Keamanan_403_Forbidden.png
│
└── README.md

---

🚀 Panduan Menjalankan Aplikasi

1. Menjalankan Backend Laravel

Buka terminal pada folder backend:

cd beringin-backend

Install dependensi Laravel:

composer install

Salin file konfigurasi:

copy .env.example .env

Generate application key:

php artisan key:generate

Sesuaikan konfigurasi database pada file ".env", kemudian jalankan migrasi database:

php artisan migrate

Jalankan server backend:

php artisan serve

Backend API berjalan pada:

"http://127.0.0.1:8000"

2. Menjalankan Frontend Ionic React

Buka terminal baru pada folder frontend:

cd Beringin-Smart

Install dependensi:

npm install

Jalankan aplikasi:

npm run dev

Aplikasi frontend dapat diakses melalui alamat localhost yang ditampilkan pada terminal.

---

🛡️ Keamanan dan Hak Akses

Beringin Smart menerapkan pembagian hak akses berdasarkan role pengguna.

- Siswa: dapat membuat laporan, melihat daftar laporan, dan memantau status penanganan.
- Petugas: dapat memantau laporan dan memperbarui status laporan menjadi selesai.

Pada halaman detail laporan, tombol perubahan status hanya ditampilkan kepada petugas.

Selain validasi pada frontend, backend Laravel juga melakukan pemeriksaan hak akses. Permintaan perubahan status yang dilakukan oleh pengguna tanpa hak petugas akan ditolak dengan respons HTTP 403 Forbidden.

---

📸 Dokumentasi Screenshot

Berikut merupakan dokumentasi tampilan dan pengujian aplikasi Beringin Smart.

1. Halaman Login
2. Dashboard Siswa
3. Form Tambah Pengaduan
4. Daftar Laporan Siswa
5. Detail Laporan Siswa
6. Dashboard Petugas
7. Detail Laporan Petugas
8. Pengujian Keamanan — 403 Forbidden

Screenshot aplikasi disimpan pada folder "screenshots".

---

🧪 Pengujian Sistem

No.| Komponen Pengujian| Hasil
1| Login Siswa| Berhasil masuk ke dashboard siswa
2| Login Petugas| Berhasil masuk ke dashboard petugas
3| Tambah Pengaduan| Laporan berhasil dikirim
4| Daftar dan Detail Laporan| Data laporan dapat ditampilkan
5| Pembaruan Status oleh Petugas| Status laporan dapat ditandai selesai
6| Hak Akses Siswa| Tombol perubahan status tidak ditampilkan
7| Validasi Backend| Permintaan siswa ditolak dengan HTTP 403

---

👩‍💻 Pengembang

Indah Riyani
Kelas XII PPLG 3
SMK Negeri 1 Beringin

Proyek ini dibuat sebagai bagian dari pembelajaran Pemrograman Web dan Perangkat Bergerak (PWEB).
