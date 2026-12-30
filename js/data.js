// Dataset Riil Lapangan Proyek UAS 13 — Pemetaan Titik Literasi Kota Palopo (32 Titik)
const KECAMATAN_PALOPO = [
  "Wara",
  "Wara Utara",
  "Wara Selatan",
  "Wara Timur",
  "Wara Barat",
  "Bara",
  "Telluwanua",
  "Mungkajang",
  "Sendana"
];

const INITIAL_DATASET = [
 {
    "id_literasi": "LIT-PLP-Kelompok_1-001",
    "nama_ruang_literasi": "Taman Baca Idaman Kota Palopo",
    "kategori_literasi": "Taman Baca/TBM",
    "kecamatan": "Wara",
    "latitude": -2.9949684162942583,
    "longitude": 120.19597046078215,
    "akses_kunjungan": "Terbuka Umum",
    "fokus_koleksi_kegiatan": "Kegiatan terbuka",
    "jadwal_operasional": "Setiap Hari /24 jam",
    "url_foto_suasana": "https://drive.google.com/file/d/1nQR5XL0AZOI-QwsPzoI6o-dhNNRjlIGI/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-kelompok_1-002",
    "nama_ruang_literasi": "Perpustakaan Opu Dg. Risaju",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara Utara",
    "latitude": -2.990416,
    "longitude": 120.193314,
    "akses_kunjungan": "Terbuka Umum",
    "fokus_koleksi_kegiatan": "Buku cerita anak, Contoh Dongeng",
    "jadwal_operasional": "Senin-Jumat / 07.30-16.00",
    "url_foto_suasana": "https://drive.google.com/file/d/1TMSHN7SN3xpUOnGoXaKtrdrGTnZdljTM/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-003",
    "nama_ruang_literasi": "Gedung Layanan Perpustakaan Kota Palopo",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara",
    "latitude": -3.010204761290809,
    "longitude": 120.20202321688217,
    "akses_kunjungan": "Terbuka Umum",
    "fokus_koleksi_kegiatan": "Jenis Bacaan: Karya Umum, Agama, Ilmu Sosial, Bahasa, Sains, Ilmu Terapan, Filsafat & Psikologi, Sejarah, Geografi & Biografi, Kesastraan",
    "jadwal_operasional": "Senin-Jumat / 08.00-16.00",
    "url_foto_suasana": "https://drive.google.com/file/d/1B__4W1p_A84cnQ64Tm86NH2LqWJQAcWC/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-kelompok_1-004",
    "nama_ruang_literasi": "Perpustakaan Salobulo Bersinar",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara Utara",
    "latitude": -2.985993,
    "longitude": 120.184843,
    "akses_kunjungan": "Terbuka Umum",
    "fokus_koleksi_kegiatan": "Pengajian Lansia, Dirosa",
    "jadwal_operasional": "Senin-Jumat / 08.00-17.00",
    "url_foto_suasana": "https://drive.google.com/file/d/1rG24mwmlQ0TdaFep49XSjKf5Wuztc6RR/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-005",
    "nama_ruang_literasi": "Perpustakaan Universitas Islam Negeri",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Bara",
    "latitude": -2.970792,
    "longitude": 120.187457,
    "akses_kunjungan": "Terbuka dengan Jadwal",
    "fokus_koleksi_kegiatan": "Jenis bacaannya beragam, ada tentang Islam, Ekonomi, Psikologi, Agama, Al Qur''an dan ilmu yang berkaitan",
    "jadwal_operasional": "Senin-Jumat / 07.45-17.00",
    "url_foto_suasana": "https://drive.google.com/file/d/1FkNMQxhejVLIlk3Y6mnMObeC5mUTkOiI/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-006",
    "nama_ruang_literasi": "Perpustakaan Kampus 1 Universitas Cokroaminoto Palopo",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara",
    "latitude": -3.006001,
    "longitude": 120.197435,
    "akses_kunjungan": "Terbuka Umum",
    "fokus_koleksi_kegiatan": "IPA, Matematika, Terminologi, dan Bilingual, Linguistik (Bahasa Indonesia), Ilmu Umum dan Komputer, Organisasi Umum, Perpustakaan dan Ilmu Informasi, Jurnalisme, Filsafat Logika, Konseling Etika dan Filsafat Moral, Filsafat Barat Modern, Mitos Keagamaan, Teologi Sosial, Filsafat dan Teori Agama, Agama islam, Fisika, Kimia, Ilmu Bumi, Biologi, Ilmu Tumbuhan dan Tanaman, Ilmu Hewan, Aneka Ragam Teknologi dan Ilmu Terapan, Manajemen, Kesejahteraan Rumah Tangga, Teknologi Kimia, Teknologi Biologi, Pendidikan, Seni Perkotaan dan Pertanaman, Arsitektur Menggambarkan dan Seni Dekorasi, Seni Musik, Olahraga dan Seni, Teori Kesusastraan dan Retrorika, Kesusastraan Indonesia, Teori Ilmu Sejarah, Geografi dan Perjalanan, Geografis dan Silsilah, Sejarah Umum, Ilmu Umum dan Komputer, Skripsi Informatika, Skripsi Pendidikan Biologi, Skripsi Pendidikan Matematika, Skripsi Pendidikan Bahasa Inggris, Tesis Pendidikan Matematika, Skripsi Pendidikan PPKN, Skripsi Bahasa Indonesia",
    "jadwal_operasional": "Senin-Jumat / 08:00-16:00. Sabtu / 08:00-12:00",
    "url_foto_suasana": "https://drive.google.com/file/d/10smwbLpvRgyEYGyk1ZZbUKxlX177x3FV/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-007",
    "nama_ruang_literasi": "Perpustakaan Wecudai",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara",
    "latitude": -3.006108372883557, 
    "longitude": 120.19590543423428,
    "akses_kunjungan": "Terbuka Umum",
    "fokus_koleksi_kegiatan": "Jenis Bacaan: Novel, Buku Baca Anak, Umum, Filsafat, dll",
    "jadwal_operasional": "Senin-Kamis / 08.00-15.00. Jumat / 08.00-16.00",
    "url_foto_suasana": "https://drive.google.com/file/d/1FogpAbuKe_OXPeEj_oBGPskZOwY-4ftU/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-008",
    "nama_ruang_literasi": "Perpustakaan SMAN 1 Palopo",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara Timur",
    "latitude": -2.993921,
    "longitude": 120.188159,
    "akses_kunjungan": "Terbatas Anggota/Civitas",
    "fokus_koleksi_kegiatan": "Biologi, Kimia, Fisika, Sastra, Agama, Bahasa Indonesia/Inggris, PPKN, dll",
    "jadwal_operasional": "Senin-Jumat / 07.15-15.30",
    "url_foto_suasana": "https://drive.google.com/file/d/1x5-aD78TIne2mYHog6V6cbtAE2xYCA9q/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-009",
    "nama_ruang_literasi": "Perpustakaan I La Galigo Universitas Andi Jemma",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara",
    "latitude": -3.011409,
    "longitude": 120.198238,
    "akses_kunjungan": "Terbuka Umum",
    "fokus_koleksi_kegiatan": "Jenis Bacaan: Umum, Ekonomi, Manajemen, dll",
    "jadwal_operasional": "Senin-Jumat / 08.00-16.00",
    "url_foto_suasana": "https://drive.google.com/file/d/15QaMI051wFNlUmjC5n6HB0qjcpE1tlxU/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-010",
    "nama_ruang_literasi": "Perpustakaan SMPN 7 PALOPO",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara Timur",
    "latitude": -2.9932732305261656, 
    "longitude": 120.18775317819174,
    "akses_kunjungan": "Terbatas Anggota/Civitas",
    "fokus_koleksi_kegiatan": "Kimia, Fisika, Biologi, PPKN, Bahasa Indonesia, Bahasa Inggris, dll",
    "jadwal_operasional": "Senin-Jumat / 07.15-15.30",
    "url_foto_suasana": "https://drive.google.com/file/d/1YUQuD_i2pEWUCBpgYIYFYrQWXWXa8XVZ/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-011",
    "nama_ruang_literasi": "Perpustakaan Pondok Pesantren Modern Datok Sulaiman Bagian Putri Palopo",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara",
    "latitude": -3.012244,
    "longitude": 120.199124,
    "akses_kunjungan": "Terbatas Anggota/Civitas",
    "fokus_koleksi_kegiatan": "Jenis Bacaan: Al-Qur'an, Ilmu Tajwid, Kitab Kuning, Kita Klasik, Bahasa, dll",
    "jadwal_operasional": "Senin-Jumat / 08.00-15.30",
    "url_foto_suasana": "https://drive.google.com/file/d/10NLsMGlJGiCR7tP-eAxEelJYnbS3NiJn/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-012",
    "nama_ruang_literasi": "Perpustakaan SMPN 3 palopo",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara Timur",
    "latitude": -3.010224806217101, 
    "longitude": 120.20464973390747,
    "akses_kunjungan": "Terbuka dengan Jadwal",
    "fokus_koleksi_kegiatan": "Buku Pelajaran",
    "jadwal_operasional": "Senin-Kamis / 07:30-14:30. Jumat / 07:30-11:30",
    "url_foto_suasana": "https://drive.google.com/file/d/135Uc7yBej6OZzVwRZu2Cr_dia6q0cIOr/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-013",
    "nama_ruang_literasi": "Perpustakaan SMPN 1 PALOPO",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara Timur",
    "latitude": -2.9951145715840437, 
    "longitude": 120.18761285044182,
    "akses_kunjungan": "Terbatas Anggota/Civitas",
    "fokus_koleksi_kegiatan": "Buku Pelajaran, Fisika, Kimia, Biologi, Bahasa Indonesia, Bahasa Inggris, dll",
    "jadwal_operasional": "Senin-Jumat / 07.45-16.00",
    "url_foto_suasana": "https://drive.google.com/file/d/1yGUX7uC0ElgfJ_LJLMw5_5dj4Z5fHfKO/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-014",
    "nama_ruang_literasi": "Perpustakaan SMA NEGERI 5 PALOPO",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara Selatan",
    "latitude": -3.025516,
    "longitude": 120.201603,
    "akses_kunjungan": "Terbatas Anggota/Civitas",
    "fokus_koleksi_kegiatan": "Jenis Bacaan: Bahasa Indonesia, Bahasa Inggris, Matematika, Ekonomi, Geografi, Fisika, Kimia, Agama, dll",
    "jadwal_operasional": "Senin-Jumat / 07.30-15.30",
    "url_foto_suasana": "https://drive.google.com/file/d/1pyumOBtj488-7nXy0XNSRUssTUjtRx7_/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-015",
    "nama_ruang_literasi": "Perpustakaan SMPN 4 palopo",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara Timur",
    "latitude": -3.006975,
    "longitude": 120.202814,
    "akses_kunjungan": "Terbuka dengan Jadwal",
    "fokus_koleksi_kegiatan": "Buku Pelajaran",
    "jadwal_operasional": "Senin-Jumat / 07:00-14:00",
    "url_foto_suasana": "https://drive.google.com/file/d/1dFa9u-1CQ89wcGaqUVqbj6e-2hdxa6FN/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-016",
    "nama_ruang_literasi": "Perpustakaan SMP NEGERI 10 PALOPO",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara Selatan",
    "latitude": -3.0337718963768987, 
    "longitude": 120.21067433708815,
    "akses_kunjungan": "Terbatas Anggota/Civitas",
    "fokus_koleksi_kegiatan": "Jenis Bacaan: Bahasa Indonesia, Bahasa Inggris, Matematika, Ekonomi, Geografi, Fisika, Kimia, Agama, dll",
    "jadwal_operasional": "Senin-Jumat / 08.00-15.30",
    "url_foto_suasana": "https://drive.google.com/file/d/12Tm7rDpknPlR-ap2qGYaSKTnCTxfWstD/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-kelompok_1-017",
    "nama_ruang_literasi": "Perpustakaan SMAN 6 PALOPO",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara Barat",
    "latitude": -2.997147,
    "longitude": 120.187244,
    "akses_kunjungan": "Terbatas Anggota/Civitas",
    "fokus_koleksi_kegiatan": "Buku Pelajaran, Buku Fiksi dan Non-Fiksi, Referensi, serta kegiatan membaca dan peminjaman buku siswa",
    "jadwal_operasional": "Senin-Jumat / 07.30-16.00",
    "url_foto_suasana": "https://drive.google.com/file/d/1GvdqYvGHra-q3griwt1MfKJASveK38jC/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-018",
    "nama_ruang_literasi": "Perpustakaan SMPN 2 Palopo",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara Barat",
    "latitude": -2.998498690942764, 
    "longitude": 120.18703690615486,
    "akses_kunjungan": "Terbatas Anggota/Civitas",
    "fokus_koleksi_kegiatan": "Kimia, Fisika, Biologi, PPKN, Agama, Bahasa Indonesia, Bahasa Inggris, dll",
    "jadwal_operasional": "Senin-Jumat / 07.15-15.00",
    "url_foto_suasana": "https://drive.google.com/file/d/10YgfpWJic7HmYHUA9HLQlQWFeByvCVFp/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-019",
    "nama_ruang_literasi": "Perpustakaan SMK 1 palopo",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara Utara",
    "latitude": -2.993596,
    "longitude": 120.185674,
    "akses_kunjungan": "Terbatas Anggota/Civitas",
    "fokus_koleksi_kegiatan": "Fokus Belajar Kimia, Fisika, Biologi, Bahasa Indonesia, Bahasa Inggris, dll",
    "jadwal_operasional": "Senin-Jumat / 07.45-17.00",
    "url_foto_suasana": "https://drive.google.com/file/d/1q8-7ZeVmsknN054VWtC_L9fqTjcweqND/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-020",
    "nama_ruang_literasi": "Perpustakaan SMK NEGERI 4 PALOPO",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara Selatan",
    "latitude": -3.037039279789946, 
    "longitude": 120.21968977293294,
    "akses_kunjungan": "Terbuka dengan Jadwal",
    "fokus_koleksi_kegiatan": "Jenis Bacaan:  Matematika, Bahasa Indonesia, Sejarah,  Buku Mata Pelajaran Kejuaraan, Kamus, Novel",
    "jadwal_operasional": "Senin-Jumat / 08.00-15.30",
    "url_foto_suasana": "https://drive.google.com/file/d/1BygTgY9_g8jnn4w74x1h3jGR0sLSJPtl/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-021",
    "nama_ruang_literasi": "Perpustakaan SMA IT INSAN MADANI PALOPO",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara Selatan",
    "latitude": -3.033943,
    "longitude": 120.22103,
    "akses_kunjungan": "Terbatas Anggota/Civitas",
    "fokus_koleksi_kegiatan": "Jenis Bacaan: Bahasa Indonesia, Bahasa Inggris, Matematika, Ekonomi, Geografi, Fisika, Kimia, Agama, dll",
    "jadwal_operasional": "Senin-Jumat / 08.00-15.30",
    "url_foto_suasana": "https://drive.google.com/file/d/1Aqt62DyKugLRd04Ilr_4avpLN1dhUIXK/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-022",
    "nama_ruang_literasi": "Perpustakaan Universitas Muhammadiyah Palopo",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara Selatan",
    "latitude": -3.0197813696513194, 
    "longitude": 120.20884061263754,
    "akses_kunjungan": "Terbuka Umum",
    "fokus_koleksi_kegiatan": "Jenis Bacaan: Karya Tulis Ilmiah, Skripsi, Pprosiding, Jurnal, Kamus, Kesehatan, Ekonomi, Bisnis, Manajemen, dll",
    "jadwal_operasional": "Senin-Sabtu / 08.00-15.30",
    "url_foto_suasana": "https://drive.google.com/file/d/10FopBJE6-2hNyh9uooAPfq5znbH3TCyu/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-023",
    "nama_ruang_literasi": "Ruang Baca",
    "kategori_literasi": "Pojok Baca Publik",
    "kecamatan": "Wara",
    "latitude": -3.005867,
    "longitude": 120.187371,
    "akses_kunjungan": "Terbuka Umum",
    "fokus_koleksi_kegiatan": "Novel, Komik",
    "jadwal_operasional": "Setiap Hari / 07.00-23.00",
    "url_foto_suasana": "https://drive.google.com/file/d/1IGZ1LteyehTJhoGIeZD4Jz-nbMWSR_yL/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-kelompok_1-024",
    "nama_ruang_literasi": "Perpustakaan MAN KOTA PALOPO",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Bara",
    "latitude": -2.969471,
    "longitude": 120.181764,
    "akses_kunjungan": "Terbatas Anggota/Civitas",
    "fokus_koleksi_kegiatan": "Buku Pelajaran, Buku Fiksi dan Non-Fiksi, Referensi, serta kegiatan membaca dan peminjaman buku siswa",
    "jadwal_operasional": "Senin-Jumat / 07.30-16.00",
    "url_foto_suasana": "https://drive.google.com/file/d/1ei9x-ZaBFgEFBt_kQJvVVnKBrRcgzb87/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-025",
    "nama_ruang_literasi": "Perpustakaan Universitas Cokroaminoto Palopo Kampus 3",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara",
    "latitude": -3.0084038301234353, 
    "longitude": 120.1982652042424,
    "akses_kunjungan": "Terbuka Umum",
    "fokus_koleksi_kegiatan": "Jenis Bacaan: Pedagogi, Psikologi, Pembelajaran SD, Linguistik, Karya Sastra, Skripsi",
    "jadwal_operasional": "Senin-Sabtu / 08.00-15.30",
    "url_foto_suasana": "https://drive.google.com/file/d/1tAFVGXDAXrRVbgJoMT3C7lctykDZ45Ud/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-026",
    "nama_ruang_literasi": "Perpustakaan SDN. 47 Tompotikka",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara",
    "latitude": -3.010645,
    "longitude": 120.201915,
    "akses_kunjungan": "Terbuka dengan Jadwal",
    "fokus_koleksi_kegiatan": "Buku Pendidikan, Buku Cerita, dll",
    "jadwal_operasional": "Senin-Jumat / 06:30-15:00",
    "url_foto_suasana": "https://drive.google.com/file/d/1Zv4XkLhN9pjKLMDOzh5RGr5Qm_M_8N4V/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-027",
    "nama_ruang_literasi": "Perpustakaan UPT SMKN 2 Palopo",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Bara",
    "latitude": -2.969034,
    "longitude": 120.179487,
    "akses_kunjungan": "Terbatas Anggota/Civitas",
    "fokus_koleksi_kegiatan": "Kimia, Fisika, Biologi, PPKN, Agama, Bahasa Indonesia, Bahasa Inggris, dll",
    "jadwal_operasional": "Senin-Jumat / 07.00-16.00",
    "url_foto_suasana": "https://drive.google.com/file/d/1skL_9xniv4shaILroBm8NHKngpqKuwGC/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-kelompok_1-028",
    "nama_ruang_literasi": "Perpustakaan SMAN 4 PALOPO",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Bara",
    "latitude": -2.967836411656163, 
    "longitude": 120.18502209269609,
    "akses_kunjungan": "Terbatas Anggota/Civitas",
    "fokus_koleksi_kegiatan": "Buku Pelajaran, serta kegiatan membaca dan peminjaman buku siswa",
    "jadwal_operasional": "Senin-Jumat / 07.00-16.00",
    "url_foto_suasana": "https://drive.google.com/file/d/1Ki6o7XRg9lpxMHUbaCDzQTEx99W7MYWH/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-029",
    "nama_ruang_literasi": "Perpustakaan SMAN 2 Palopo",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Bara",
    "latitude": -2.951958050017417, 
    "longitude": 120.18134953095749,
    "akses_kunjungan": "Terbatas Anggota/Civitas",
    "fokus_koleksi_kegiatan": "Kimia, Fisika, Biologi, PPKN, Agama, Bahasa Indonesia, Bahasa Inggris, dll",
    "jadwal_operasional": "Senin-Jumat / 07.15-15.00",
    "url_foto_suasana": "https://drive.google.com/file/d/1FnIM9mUlniV3SBBs9oqZokwMR27j6NlS/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-030",
    "nama_ruang_literasi": "Lapar Baca Pengurus Komisariat PMII UIN PALOPO",
    "kategori_literasi": "Komunitas Literasi",
    "kecamatan": "Wara",
    "latitude": -2.961084,
    "longitude": 120.18601,
    "akses_kunjungan": "Terbatas Anggota/Civitas",
    "fokus_koleksi_kegiatan": "Sastra Indonesia, Geopolitik, Sejarah Indonesia,  Pendidikan Agama, Hukum KUHP,  Novel, dll",
    "jadwal_operasional": "Setiap Hari / 24 jam",
    "url_foto_suasana": "https://drive.google.com/file/d/1zcHriWjvwc0ECTnIoKrRshy6axYB0jie/view?usp=drivesdk"
  }
];

const STORAGE_KEY_DATA = "literasi_palopo_dataset_v1";
const STORAGE_KEY_SUS = "literasi_palopo_sus_v1";

// Ambil dataset gabungan (32 data awal + kontribusi baru dari localStorage)
function getDatasetLiterasi() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_DATA) || "[]");
    if (Array.isArray(saved) && saved.length > 0) {
      const existingIds = new Set(INITIAL_DATASET.map(item => item.id_literasi));
      const extras = saved.filter(item => !existingIds.has(item.id_literasi));
      return [...INITIAL_DATASET, ...extras];
    }
  } catch (e) {
    console.warn("Gagal membaca localStorage:", e);
  }
  return [...INITIAL_DATASET];
}

function addTitikLiterasi(newItem) {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_DATA) || "[]");
  saved.push(newItem);
  localStorage.setItem(STORAGE_KEY_DATA, JSON.stringify(saved));
}

function resetCustomDataset() {
  localStorage.removeItem(STORAGE_KEY_DATA);
}

// Helper konversi URL Google Drive menjadi gambar thumbnail/direct preview + fallback lokal
function getFallbackImage(kategori) {
  if (kategori === "Taman Baca/TBM") return "assets/img/taman-baca.jpg";
  if (kategori === "Pojok Baca Publik") return "assets/img/pojok-baca.jpg";
  return "assets/img/perpustakaan.jpg";
}

function resolvePhotoUrl(url, kategori) {
  const fallback = getFallbackImage(kategori);
  if (!url || typeof url !== "string") return fallback;
  const trimmed = url.trim();
  // Ekstrak ID file dari pola https://drive.google.com/file/d/FILE_ID/view...
  const match = trimmed.match(/\/d\/([a-zA-Z0-9_-]+)/) || trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (match && match[1]) {
    return `https://drive.google.com/thumbnail?id=${match[1]}&sz=w800`;
  }
  return trimmed || fallback;
}

function getCategoryMeta(kategori) {
  switch (kategori) {
    case "Taman Baca/TBM":
      return { badgeClass: "t-g", dotClass: "c-g", hex: "#166e50", short: "TBM" };
    case "Pojok Baca Publik":
      return { badgeClass: "t-o", dotClass: "c-o", hex: "#a84e14", short: "PBP" };
    case "Komunitas Literasi":
      return { badgeClass: "t-p", dotClass: "c-p", hex: "#6b21a8", short: "KOM" };
    default:
      return { badgeClass: "t-b", dotClass: "c-b", hex: "#2450be", short: "PER" };
  }
}

function getAccessBadgeClass(akses) {
  if (akses === "Terbuka Umum") return "t-g";
  if (akses === "Terbuka dengan Jadwal") return "amb";
  return "t-o";
}
