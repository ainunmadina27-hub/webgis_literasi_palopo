LITERASI PALOPO — PROYEK UAS 13 MATA KULIAH WEB DESIGN
Direktori Digital & Peta Sebaran Taman Baca, Perpustakaan Komunitas, serta Ruang Literasi Terbuka di Kota Palopo

CARA MENJALANKAN DI LARAGON:
1. Ekstrak file ZIP ini sehingga menghasilkan folder "literasi-palopo".
2. Pindahkan folder "literasi-palopo" ke dalam direktori:
   C:\laragon\www\literasi-palopo\
3. Buka aplikasi Laragon dan klik "Start All".
4. Buka browser dan akses:
   http://localhost/literasi-palopo/
   atau http://literasi-palopo.test

ISI FOLDER:
- index.html              : Halaman 1 (Beranda, Ringkasan Statistik & Peta Interaktif Leaflet.js)
- katalog-literasi.html   : Halaman 2 (Katalog Kartu & Filter Multi-Kriteria Kecamatan/Kategori/Akses)
- detail-literasi.html    : Halaman 3 (Halaman Detail Lokasi, Jadwal, Foto, Peta Mini & Rute Google Maps)
- statistik-literasi.html : Halaman 4 (Dasbor Grafik Chart.js, Tabel Kamus Data & Export CSV/JSON)
- tambah-literasi.html    : Halaman 5 (Form Kontribusi GPS Geolocation API & Kuesioner Uji SUS)
- css/style.css           : Desain sistem tema Navy/Indigo + Mode Terang/Gelap + Responsif Mobile-First
- js/data.js              : Dataset riil lapangan (32 titik literasi Palopo) + konversi foto Drive + localStorage
- js/app.js               : Logika interaktif penuh seluruh halaman
- assets/img/             : Gambar cadangan lokal (perpustakaan.jpg, taman-baca.jpg, pojok-baca.jpg, peta-palopo.jpg)
- database/
  ├── db_literasi_palopo.sql          : File SQL (CREATE TABLE + INSERT 32 data) siap import ke phpMyAdmin Laragon
  ├── dataset_literasi_palopo.json    : Master dataset format JSON
  └── dataset_literasi_palopo.csv     : Master dataset format CSV

CARA IMPORT DATABASE KE PHPMYADMIN (OPSIONAL UNTUK BACKEND):
1. Buka http://localhost/phpmyadmin di browser.
2. Klik tab "Import", pilih file database/db_literasi_palopo.sql, lalu klik "Go".
3. Database `db_literasi_palopo` beserta tabel `titik_literasi` (32 baris) dan `evaluasi_sus` siap digunakan.
