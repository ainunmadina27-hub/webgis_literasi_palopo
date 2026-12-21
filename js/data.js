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
    "latitude": -2.990991,
    "longitude": 120.199778,
    "akses_kunjungan": "Terbuka Umum",
    "fokus_koleksi_kegiatan": "Kegiatan terbuka",
    "jadwal_operasional": "Setiap Hari/24 jam",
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
    "fokus_koleksi_kegiatan": "buku cerita anak, contoh dongeng",
    "jadwal_operasional": "senin -jumat , 7.30-16.00",
    "url_foto_suasana": "https://drive.google.com/file/d/1TMSHN7SN3xpUOnGoXaKtrdrGTnZdljTM/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-004",
    "nama_ruang_literasi": "Gedung Layanan Perpustakaan Kota Palopo",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara",
    "latitude": -3.009009,
    "longitude": 120.201759,
    "akses_kunjungan": "Terbuka Umum",
    "fokus_koleksi_kegiatan": "Jenis bacaan: Karya Umum, Agama, Ilmu Sosial, Bahasa, Sains, Ilmu Terapan, Filsafat & Psikologi, Sejarah, Geografi & Biografi, Kesastraan",
    "jadwal_operasional": "Senin-Jumat/ jam 8.00-16.00",
    "url_foto_suasana": "https://drive.google.com/file/d/1B__4W1p_A84cnQ64Tm86NH2LqWJQAcWC/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-kelompok_1-008",
    "nama_ruang_literasi": "Perpustakaan Salobulo Bersinar",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara Utara",
    "latitude": -2.985993,
    "longitude": 120.184843,
    "akses_kunjungan": "Terbuka Umum",
    "fokus_koleksi_kegiatan": "pengajian lansia, dirosa",
    "jadwal_operasional": "senin-jumat/08.00-17.00",
    "url_foto_suasana": "https://drive.google.com/file/d/1rG24mwmlQ0TdaFep49XSjKf5Wuztc6RR/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-009",
    "nama_ruang_literasi": "Perpustakaan Universitas Islam negeri",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Bara",
    "latitude": -2.970792,
    "longitude": 120.187457,
    "akses_kunjungan": "Terbuka dengan Jadwal",
    "fokus_koleksi_kegiatan": "Jenis bacaannya beragam, ada tentang Islam, ekonomi, psikologi, agama, Al Qur'an dan ilmu yang berkaitan",
    "jadwal_operasional": "Senin-Jumat 07.45-17.00",
    "url_foto_suasana": "https://drive.google.com/file/d/18_iYRttDXL779fL9rqNRbwj5pMhZfAuT/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-011",
    "nama_ruang_literasi": "Perpustakaan Kampus 1 Universitas Cokroaminoto Palopo",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara",
    "latitude": -3.006001,
    "longitude": 120.197435,
    "akses_kunjungan": "Terbuka Umum",
    "fokus_koleksi_kegiatan": "Ilmu pengetahuan alam, Matematika, Terminologi, dan Bilingual, linguistik (bahasa Indonesia), Ilmu umum dan komputer, Organisasi umum, Perpustakaan dan ilmu informasi, Jurnalisme, Filsafat logika, Konseling etika dan filsafat moral, filsafat barat modern, Mitos keagamaan, Teologi sosial, Filsafat dan teori agama, Agama islam, Fisika kimia ilmu bumi, Biologi, Ilmu tumbuhan dan tanaman, ilmu hewan, Aneka ragam teknologi dan ilmu terapan, Manajemen, Kesejahteraan rumah tangga, Teknologi kimia, Teknologi biologi, Pendidikan, Seni perkotaan dan pertanaman, arsitektur menggambarkan dan seni dekorasi, seni musik, olahraga dan seni, teori kesusastraan dan retrorika, kesusastraan Indonesia, teori ilmu sejarah, geografi dan perjalanan, geografis dan silsilah, sejarah umum, ilmu umum dan komputer, skripsi informatika, skripsi pendidikan Biologi, skripsi pendidikan matematika, skripsi pendidikan bahasa Inggris, tesis pendidikan matematika, skripsi pendidikan ppkn, skripsi bahasa Indonesia",
    "jadwal_operasional": "Hari Senin-Jumat pukul 08:00-16:00, hari sabtu pukul 08:00-12:00",
    "url_foto_suasana": "https://drive.google.com/file/d/10smwbLpvRgyEYGyk1ZZbUKxlX177x3FV/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-012",
    "nama_ruang_literasi": "Perpustakaan Wecudai",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara",
    "latitude": -3.006171,
    "longitude": 120.195884,
    "akses_kunjungan": "Terbuka Umum",
    "fokus_koleksi_kegiatan": "Jeni bacaan: Novel, buku baca anak, Umum, Filsafat, dll",
    "jadwal_operasional": "Senin-Kamis/Jam 08.00-15.0 Jumat: 08.00-16.00",
    "url_foto_suasana": "https://drive.google.com/file/d/1FogpAbuKe_OXPeEj_oBGPskZOwY-4ftU/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-013",
    "nama_ruang_literasi": "Perpustakaan SMAN 1 Palopo",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara Timur",
    "latitude": -2.993921,
    "longitude": 120.188159,
    "akses_kunjungan": "Terbatas Anggota/Civitas",
    "fokus_koleksi_kegiatan": "Biologi, Kimia, Fisika, Sastra, Agama, Bahasa Indonesia/Inggris, PPKN, DLL",
    "jadwal_operasional": "Hari senin sampai jumat, jam 7.15 sampai 15.30",
    "url_foto_suasana": "https://drive.google.com/file/d/1x5-aD78TIne2mYHog6V6cbtAE2xYCA9q/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-014",
    "nama_ruang_literasi": "Perpustakaan I La Galigo Universitas Andi Jemma",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara",
    "latitude": -3.011409,
    "longitude": 120.198238,
    "akses_kunjungan": "Terbuka Umum",
    "fokus_koleksi_kegiatan": "Jenis bacaan: umum, ekonomi, manajemen, dll",
    "jadwal_operasional": "Senin-Jumat/08.00-16.00",
    "url_foto_suasana": "https://drive.google.com/file/d/15QaMI051wFNlUmjC5n6HB0qjcpE1tlxU/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-015",
    "nama_ruang_literasi": "Perpustakaan SMPN 7 PALOPO",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara Timur",
    "latitude": -2.993102,
    "longitude": 120.186909,
    "akses_kunjungan": "Terbatas Anggota/Civitas",
    "fokus_koleksi_kegiatan": "Kimia, Fisika, Biologi, PPKN, Bahasa Indonesia/Inggris, DLL",
    "jadwal_operasional": "Senin sampai minggu/ dari jam 07.15-15.30 WITA",
    "url_foto_suasana": "https://drive.google.com/file/d/1YUQuD_i2pEWUCBpgYIYFYrQWXWXa8XVZ/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-016",
    "nama_ruang_literasi": "Pondok Pesantren Modern Datok Sulaiman Bagian Putri Palopo",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara",
    "latitude": -3.012244,
    "longitude": 120.199124,
    "akses_kunjungan": "Terbatas Anggota/Civitas",
    "fokus_koleksi_kegiatan": "Jenis bacaan: Al-Qur'an, Ilmu Tajwid, Kitab Kuning, Kita Klasik, Bahasa,dll",
    "jadwal_operasional": "Senin-Jumat/ 08.00-15.30",
    "url_foto_suasana": "https://drive.google.com/file/d/10NLsMGlJGiCR7tP-eAxEelJYnbS3NiJn/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-017",
    "nama_ruang_literasi": "Perpustakaan SMPN 3 palopo",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara Timur",
    "latitude": -2.983327,
    "longitude": 120.193348,
    "akses_kunjungan": "Terbuka dengan Jadwal",
    "fokus_koleksi_kegiatan": "Buku pelajaran",
    "jadwal_operasional": "Senin-kamis (7:30-14:30) jumat (7:30-11:30)",
    "url_foto_suasana": "https://drive.google.com/file/d/135Uc7yBej6OZzVwRZu2Cr_dia6q0cIOr/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-018",
    "nama_ruang_literasi": "Perpustakaan SMPN 1 PALOPO",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara Timur",
    "latitude": -2.995077,
    "longitude": 120.187412,
    "akses_kunjungan": "Terbatas Anggota/Civitas",
    "fokus_koleksi_kegiatan": "Buku pelajaran,fisika kimia biologi,BHS, Indonesian, inggris,dll",
    "jadwal_operasional": "Senin-Jumat 07.45-16.00",
    "url_foto_suasana": "https://drive.google.com/file/d/1yGUX7uC0ElgfJ_LJLMw5_5dj4Z5fHfKO/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-019",
    "nama_ruang_literasi": "SMA NEGERI 5 PALOPO",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara Selatan",
    "latitude": -3.025516,
    "longitude": 120.201603,
    "akses_kunjungan": "Terbatas Anggota/Civitas",
    "fokus_koleksi_kegiatan": "Jenis Bacaan: Bahasa Indonesia, Bahasa Inggris, Matematika, Ekonomi, Geografi, Fisika, Kimia, Agama, dll",
    "jadwal_operasional": "Senin-Jumat/ 07.30-15.30",
    "url_foto_suasana": "https://drive.google.com/file/d/1pyumOBtj488-7nXy0XNSRUssTUjtRx7_/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-020",
    "nama_ruang_literasi": "SMPN 4 palopo",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara Timur",
    "latitude": -3.006975,
    "longitude": 120.202814,
    "akses_kunjungan": "Terbuka dengan Jadwal",
    "fokus_koleksi_kegiatan": "Buku pelajaran",
    "jadwal_operasional": "Senin-jumat (7:00-14:00) sabtu (7:00-13:00",
    "url_foto_suasana": "https://drive.google.com/file/d/1dFa9u-1CQ89wcGaqUVqbj6e-2hdxa6FN/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-021",
    "nama_ruang_literasi": "SMP NEGERI 10 PALOPO",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara Selatan",
    "latitude": -3.032985,
    "longitude": 120.211194,
    "akses_kunjungan": "Terbatas Anggota/Civitas",
    "fokus_koleksi_kegiatan": "Jenis Bacaan: Bahasa Indonesia, Bahasa Inggris, Matematika, Ekonomi, Geografi, Fisika, Kimia, Agama, dll",
    "jadwal_operasional": "Senin-Jumat/ 08.00-15.30",
    "url_foto_suasana": "https://drive.google.com/file/d/12Tm7rDpknPlR-ap2qGYaSKTnCTxfWstD/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-kelompok_1-022",
    "nama_ruang_literasi": "Perpustakaan SMAN 6 PALOPO",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara Barat",
    "latitude": -2.997147,
    "longitude": 120.187244,
    "akses_kunjungan": "Terbatas Anggota/Civitas",
    "fokus_koleksi_kegiatan": "Buku pelajaran, buku fiksi dan nonfiksi, referensi, serta kegiatan membaca dan peminjaman buku siswa",
    "jadwal_operasional": "senin -jumat , 7.30-16.00",
    "url_foto_suasana": "https://drive.google.com/file/d/1GvdqYvGHra-q3griwt1MfKJASveK38jC/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-023",
    "nama_ruang_literasi": "Perpustakaan Smpn 2 Palopo",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara Barat",
    "latitude": -2.998409,
    "longitude": 120.187221,
    "akses_kunjungan": "Terbatas Anggota/Civitas",
    "fokus_koleksi_kegiatan": "Kimia, Fisika, Biologi, Ppkn, Agama, Bahasa Indonesia/Inggris, DLL",
    "jadwal_operasional": "Hari senin sampai Jumat, pukul 07.15 sampai 15.00",
    "url_foto_suasana": "https://drive.google.com/file/d/10YgfpWJic7HmYHUA9HLQlQWFeByvCVFp/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-024",
    "nama_ruang_literasi": "Perpustakaan SMK 1 palopo",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara Utara",
    "latitude": -2.993596,
    "longitude": 120.185674,
    "akses_kunjungan": "Terbatas Anggota/Civitas",
    "fokus_koleksi_kegiatan": "Fokus belajar Kimia,fisika,biologi, bahasa Indonesia, inggris,dll",
    "jadwal_operasional": "Senin-Jumat 07.45-17.00",
    "url_foto_suasana": "https://drive.google.com/file/d/1q8-7ZeVmsknN054VWtC_L9fqTjcweqND/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-025",
    "nama_ruang_literasi": "SMK NEGERI 4 PALOPO",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara Selatan",
    "latitude": -3.03694,
    "longitude": 120.21911,
    "akses_kunjungan": "Terbuka dengan Jadwal",
    "fokus_koleksi_kegiatan": "Jenis bacaan:  Matematika, Bahasa Indonesia, Sejarah,  buku mata pelajaran kejuaraan, kamus, novel",
    "jadwal_operasional": "Senin-Jumat/ 08.00-15.30",
    "url_foto_suasana": "https://drive.google.com/file/d/1BygTgY9_g8jnn4w74x1h3jGR0sLSJPtl/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-026",
    "nama_ruang_literasi": "SMA IT INSAN MADANI PALOPO",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara Selatan",
    "latitude": -3.033943,
    "longitude": 120.22103,
    "akses_kunjungan": "Terbatas Anggota/Civitas",
    "fokus_koleksi_kegiatan": "Jenis Bacaan: Bahasa Indonesia, Bahasa Inggris, Matematika, Ekonomi, Geografi, Fisika, Kimia, Agama, dll",
    "jadwal_operasional": "Senin-Jumat/ 08.00-15.30",
    "url_foto_suasana": "https://drive.google.com/file/d/1Aqt62DyKugLRd04Ilr_4avpLN1dhUIXK/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-027",
    "nama_ruang_literasi": "Perpustakaan Universitas Muhammadiyah Palopo",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara Selatan",
    "latitude": -3.019904,
    "longitude": 120.208918,
    "akses_kunjungan": "Terbuka Umum",
    "fokus_koleksi_kegiatan": "Jenis Bacaan: Karya tulis ilmiah, skripsi, prosiding, jurnal, kamus, kesehatan, ekonomi, bisnis, manajemen, dll",
    "jadwal_operasional": "Senin-Sabtu/ 08.00-15.30",
    "url_foto_suasana": "https://drive.google.com/file/d/10FopBJE6-2hNyh9uooAPfq5znbH3TCyu/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-028",
    "nama_ruang_literasi": "Ruang Baca",
    "kategori_literasi": "Pojok Baca Publik",
    "kecamatan": "Wara",
    "latitude": -3.005867,
    "longitude": 120.187371,
    "akses_kunjungan": "Terbuka Umum",
    "fokus_koleksi_kegiatan": "Novel, Komik,",
    "jadwal_operasional": "Setiap Hari pukul 07.00 sampai 23.00 WITA",
    "url_foto_suasana": "https://drive.google.com/file/d/1IGZ1LteyehTJhoGIeZD4Jz-nbMWSR_yL/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-kelompok_1-029",
    "nama_ruang_literasi": "Perpustakaan MAN KOTA PALOPO",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara Barat",
    "latitude": -2.969471,
    "longitude": 120.181764,
    "akses_kunjungan": "Terbatas Anggota/Civitas",
    "fokus_koleksi_kegiatan": "Buku pelajaran, buku fiksi dan nonfiksi, referensi, serta kegiatan membaca dan peminjaman buku siswa",
    "jadwal_operasional": "senin -jumat , 7.30-16.00",
    "url_foto_suasana": "https://drive.google.com/file/d/1ei9x-ZaBFgEFBt_kQJvVVnKBrRcgzb87/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-030",
    "nama_ruang_literasi": "Perpustakaan Universitas Cokroaminoto Palopo Kampus 3",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara",
    "latitude": -3.00828,
    "longitude": 120.198517,
    "akses_kunjungan": "Terbuka Umum",
    "fokus_koleksi_kegiatan": "Jenis bacaan: Pedagogi, Psikologi, Pembelajaran SD, Linguistik, Karya Sastra, Skripsi",
    "jadwal_operasional": "Senin-Sabtu/ 08.00-15.30",
    "url_foto_suasana": "https://drive.google.com/file/d/1tAFVGXDAXrRVbgJoMT3C7lctykDZ45Ud/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-032",
    "nama_ruang_literasi": "Perpustakaan SDN. 47 Tompotikka",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Wara",
    "latitude": -3.010645,
    "longitude": 120.201915,
    "akses_kunjungan": "Terbuka dengan Jadwal",
    "fokus_koleksi_kegiatan": "Buku pendidikan, buku cerita, dll",
    "jadwal_operasional": "Hari Senin-Jumat pukul 06:30-15:00",
    "url_foto_suasana": "https://drive.google.com/file/d/1Zv4XkLhN9pjKLMDOzh5RGr5Qm_M_8N4V/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-033",
    "nama_ruang_literasi": "Perpustakaan UPT SMKN 2 Palopo",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Bara",
    "latitude": -2.969034,
    "longitude": 120.179487,
    "akses_kunjungan": "Terbatas Anggota/Civitas",
    "fokus_koleksi_kegiatan": "Kimia, Fisika, Biologi, Ppkn, Agama, Bahasa Indonesia/Inggris, DLL",
    "jadwal_operasional": "Hari senin sampai Jumat, pukul 07.00 sampai 16.00 Wita",
    "url_foto_suasana": "https://drive.google.com/file/d/1skL_9xniv4shaILroBm8NHKngpqKuwGC/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-kelompok_1-034",
    "nama_ruang_literasi": "Perpustakaan SMAN 4 PALOPO",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Bara",
    "latitude": -2.967867,
    "longitude": 120.184841,
    "akses_kunjungan": "Terbatas Anggota/Civitas",
    "fokus_koleksi_kegiatan": "Buku pelajaran, serta kegiatan membaca dan peminjaman buku siswa",
    "jadwal_operasional": "senin -jumat , 07.00-16.00",
    "url_foto_suasana": "https://drive.google.com/file/d/1Ki6o7XRg9lpxMHUbaCDzQTEx99W7MYWH/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-036",
    "nama_ruang_literasi": "Perpustakaan SMAN 2 Palopo",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Bara",
    "latitude": -2.952329,
    "longitude": 120.1815,
    "akses_kunjungan": "Terbatas Anggota/Civitas",
    "fokus_koleksi_kegiatan": "Kimia, Fisika, Biologi, Ppkn, Agama, Bahasa Indonesia/Inggris, DLL",
    "jadwal_operasional": "Hari senin sampai Jumat, pukul 07.15 sampai 15.00",
    "url_foto_suasana": "https://drive.google.com/file/d/1FnIM9mUlniV3SBBs9oqZokwMR27j6NlS/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-kelompok_1-038",
    "nama_ruang_literasi": "Perpustakaan MAN KOTA PALOPO",
    "kategori_literasi": "Perpustakaan",
    "kecamatan": "Bara",
    "latitude": -2.969323,
    "longitude": 120.181792,
    "akses_kunjungan": "Terbatas Anggota/Civitas",
    "fokus_koleksi_kegiatan": "Buku pelajaran, buku fiksi dan nonfiksi, referensi, serta kegiatan membaca dan peminjaman buku siswa",
    "jadwal_operasional": "senin -jumat , 07.00-16.00",
    "url_foto_suasana": "https://drive.google.com/file/d/178KBrPZZ3S6X3lwzqkLGakqyxsaX51la/view?usp=drivesdk"
  },
  {
    "id_literasi": "LIT-PLP-Kelompok_1-039",
    "nama_ruang_literasi": "Lapar Baca Pengurus Komisariat PMII UIN PALOPO",
    "kategori_literasi": "Komunitas Literasi",
    "kecamatan": "Wara",
    "latitude": -2.961084,
    "longitude": 120.18601,
    "akses_kunjungan": "Terbatas Anggota/Civitas",
    "fokus_koleksi_kegiatan": "Sastra Indonesia, Geopolitik, Sejarah Indonesia,  Pendidikan Agama, Hukum KUHP,  Novel, DLL",
    "jadwal_operasional": "Setiap Hari, 24 jam",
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
