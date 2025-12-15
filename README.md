# Website Sekolah Modern - Dashboard Responsif

Website sekolah modern dengan dashboard responsif yang dibangun menggunakan HTML, CSS, dan JavaScript.

## Fitur Utama

1. **Halaman Login** dengan validasi JavaScript
2. **Dashboard Utama** dengan sidebar navigasi dan statistik
3. **Ruang Murid** - Manajemen data siswa (CRUD)
4. **Ruang Guru** - Manajemen data guru (CRUD)
5. **Administrasi** - Manajemen kelas dan jadwal
6. **Mata Pelajaran** - Daftar mata pelajaran dan modul
7. **Bank Soal** - Sistem manajemen soal (pilihan ganda & essay)
8. **Absensi** - Sistem pencatatan kehadiran siswa
9. **Pengumuman** - CRUD pengumuman sekolah
10. **Profil User** - Manajemen profil pengguna

## Fitur Tambahan

- Desain modern seperti dashboard admin profesional
- Sidebar yang bisa di-collapse
- Dark mode & light mode
- Notifikasi di pojok atas
- Tabel interaktif dengan sorting, searching, dan pagination
- Penyimpanan data menggunakan localStorage
- Responsif dan mobile-friendly
- Warna biru-putih dengan gaya modern
- Menggunakan font "Poppins"

## Instalasi dan Penggunaan

1. Clone atau download proyek ini
2. Buka file `index.html` di browser web
3. Login dengan kredensial berikut:
   - Username: `admin`, Password: `password123` (Administrator)
   - Username: `guru`, Password: `password123` (Guru)
   - Username: `siswa`, Password: `password123` (Siswa)

## Struktur Folder
project-sekolah/
│
├── index.html          # Halaman Login
├── dashboard.html      # Halaman Beranda
├── siswa.html          # Ruang Murid
├── guru.html           # Ruang Guru
├── admin.html          # Administrasi
├── mapel.html          # Mata Pelajaran
├── soal.html           # Soal Siswa
├── absensi.html        # Absensi
├── pengumuman.html     # Pengumuman
├── profil.html         # Profil User
│
├── css/
│   ├── style.css       # CSS Utama
│   └── responsive.css  # CSS Responsif
│
├── js/
│   ├── main.js         # JavaScript Utama
│   ├── auth.js         # Autentikasi
│   └── crud.js         # CRUD Operations
│
├── assets/
│   ├── images/
│   │   ├── logo.png
│   │   └── user-default.png
│   └── icons/
│
└── README.md

## Teknologi yang Digunakan

- **HTML5** - Struktur website
- **CSS3** - Styling dengan variabel CSS dan Flexbox/Grid
- **JavaScript (ES6)** - Logika aplikasi dan manipulasi DOM
- **Font Awesome** - Ikon
- **Google Fonts (Poppins)** - Font utama
- **LocalStorage** - Penyimpanan data di browser

## Data Contoh

Aplikasi sudah dilengkapi dengan data contoh untuk:
- 3 siswa
- 2 guru
- 5 mata pelajaran
- 5 kelas
- 3 pengumuman
- 2 soal
- Data absensi harian

## Fitur CRUD

Semua modul (Siswa, Guru, Mata Pelajaran, Pengumuman, Soal, Absensi, Kelas) mendukung operasi CRUD lengkap:
- **Create** (Tambah data baru)
- **Read** (Lihat data)
- **Update** (Edit data)
- **Delete** (Hapus data)

## Browser Support

Aplikasi ini kompatibel dengan browser modern:
- Chrome 60+
- Firefox 55+
- Safari 10+
- Edge 16+

## Catatan

- Data disimpan di localStorage browser, sehingga data akan hilang jika cache browser dibersihkan
- Untuk penggunaan produksi, disarankan untuk mengimplementasikan backend dengan database
- Aplikasi ini dirancang sebagai prototipe untuk sistem manajemen sekolah

## Lisensi

Proyek ini dibuat untuk tujuan edukasi dan dapat digunakan secara bebas.