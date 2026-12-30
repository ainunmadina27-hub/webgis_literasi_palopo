-- Database Schema & Seed Data untuk Proyek UAS 13 Web Design
-- Direktori Digital & Peta Sebaran Ruang Literasi Kota Palopo
-- Kompatibel dengan Laragon (MySQL / MariaDB)

CREATE DATABASE IF NOT EXISTS `db_literasi_palopo` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `db_literasi_palopo`;

DROP TABLE IF EXISTS `titik_literasi`;
CREATE TABLE `titik_literasi` (
  `id_literasi` VARCHAR(50) NOT NULL,
  `nama_ruang_literasi` VARCHAR(255) NOT NULL,
  `kategori_literasi` ENUM('Taman Baca/TBM', 'Perpustakaan', 'Pojok Baca Publik', 'Komunitas Literasi') NOT NULL,
  `kecamatan` VARCHAR(100) NOT NULL,
  `latitude` DECIMAL(10, 6) NOT NULL,
  `longitude` DECIMAL(10, 6) NOT NULL,
  `akses_kunjungan` ENUM('Terbuka Umum', 'Terbuka dengan Jadwal', 'Terbatas Anggota/Civitas') NOT NULL,
  `fokus_koleksi_kegiatan` TEXT NOT NULL,
  `jadwal_operasional` VARCHAR(255) NOT NULL,
  `url_foto_suasana` TEXT,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_literasi`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `titik_literasi` (`id_literasi`, `nama_ruang_literasi`, `kategori_literasi`, `kecamatan`, `latitude`, `longitude`, `akses_kunjungan`, `fokus_koleksi_kegiatan`, `jadwal_operasional`, `url_foto_suasana`) VALUES
('LIT-PLP-Kelompok_1-001', 'Taman Baca Idaman Kota Palopo', 'Taman Baca/TBM', 'Wara', -2.990991, 120.199778, 'Terbuka Umum', 'Kegiatan terbuka', 'Setiap Hari / 24 jam', 'https://drive.google.com/file/d/1nQR5XL0AZOI-QwsPzoI6o-dhNNRjlIGI/view?usp=drivesdk'),
('LIT-PLP-kelompok_1-002', 'Perpustakaan Opu Dg. Risaju', 'Perpustakaan', 'Wara Utara', -2.990416, 120.193314, 'Terbuka Umum', 'Buku cerita anak, Contoh Dongeng', 'Senin-Jumat / 07.30-16.00', 'https://drive.google.com/file/d/1TMSHN7SN3xpUOnGoXaKtrdrGTnZdljTM/view?usp=drivesdk'),
('LIT-PLP-Kelompok_1-003', 'Gedung Layanan Perpustakaan Kota Palopo', 'Perpustakaan', 'Wara', -3.009009, 120.201759, 'Terbuka Umum', 'Jenis bacaan: Karya Umum, Agama, Ilmu Sosial, Bahasa, Sains, Ilmu Terapan, Filsafat & Psikologi, Sejarah, Geografi & Biografi, Kesastraan', 'Senin-Jumat / 08.00-16.00', 'https://drive.google.com/file/d/1B__4W1p_A84cnQ64Tm86NH2LqWJQAcWC/view?usp=drivesdk'),
('LIT-PLP-kelompok_1-004', 'Perpustakaan Salobulo Bersinar', 'Perpustakaan', 'Wara Utara', -2.985993, 120.184843, 'Terbuka Umum', 'Pengajian Lansia, Dirosa', 'Senin-Jumat / 8.00-17.00', 'https://drive.google.com/file/d/1rG24mwmlQ0TdaFep49XSjKf5Wuztc6RR/view?usp=drivesdk'),
('LIT-PLP-Kelompok_1-005', 'Perpustakaan Universitas Islam Negeri', 'Perpustakaan', 'Bara', -2.970792, 120.187457, 'Terbuka dengan Jadwal', 'Jenis bacaannya beragam, ada tentang Islam, Ekonomi, Psikologi, Agama, Al Qur''an dan ilmu yang berkaitan', 'Senin-Jumat / 07.45-17.00', 'https://drive.google.com/file/d/18_iYRttDXL779fL9rqNRbwj5pMhZfAuT/view?usp=drivesdk'),
('LIT-PLP-Kelompok_1-006', 'Perpustakaan Kampus 1 Universitas Cokroaminoto Palopo', 'Perpustakaan', 'Wara', -3.006001, 120.197435, 'Terbuka Umum', 'IPA, Matematika, Terminologi, dan Bilingual, Linguistik (Bahasa Indonesia), Ilmu Umum dan Komputer, Organisasi Umum, Perpustakaan dan Ilmu Informasi, Jurnalisme, Filsafat Logika, Konseling Etika dan Filsafat Moral, Filsafat Barat Modern, Mitos Keagamaan, Teologi Sosial, Filsafat dan Teori Agama, Agama islam, Fisika, Kimia, Ilmu Bumi, Biologi, Ilmu Tumbuhan dan Tanaman, Ilmu Hewan, Aneka Ragam Teknologi dan Ilmu Terapan, Manajemen, Kesejahteraan Rumah Tangga, Teknologi Kimia, Teknologi Biologi, Pendidikan, Seni Perkotaan dan Pertanaman, Arsitektur Menggambarkan dan Seni Dekorasi, Seni Musik, Olahraga dan Seni, Teori Kesusastraan dan Retrorika, Kesusastraan Indonesia, Teori Ilmu Sejarah, Geografi dan Perjalanan, Geografis dan Silsilah, Sejarah Umum, Ilmu Umum dan Komputer, Skripsi Informatika, Skripsi Pendidikan Biologi, Skripsi Pendidikan Matematika, Skripsi Pendidikan Bahasa Inggris, Tesis Pendidikan Matematika, Skripsi Pendidikan PPKN, Skripsi Bahasa Indonesia', 'Senin-Jumat / 08:00-16:00. Sabtu / 08:00-12:00', 'https://drive.google.com/file/d/10smwbLpvRgyEYGyk1ZZbUKxlX177x3FV/view?usp=drivesdk'),
('LIT-PLP-Kelompok_1-007', 'Perpustakaan Wecudai', 'Perpustakaan', 'Wara', -3.006171, 120.195884, 'Terbuka Umum', 'Jenis Bacaan: Novel, Buku Baca Anak, Umum, Filsafat, dll', 'Senin-Kamis / 08.00-15.00. Jumat / 08.00-16.00', 'https://drive.google.com/file/d/1FogpAbuKe_OXPeEj_oBGPskZOwY-4ftU/view?usp=drivesdk'),
('LIT-PLP-Kelompok_1-008', 'Perpustakaan SMAN 1 Palopo', 'Perpustakaan', 'Wara Timur', -2.993921, 120.188159, 'Terbatas Anggota/Civitas', 'Biologi, Kimia, Fisika, Sastra, Agama, Bahasa Indonesia/Inggris, PPKN, dll', 'Senin-Jumat / 7.15-15.30', 'https://drive.google.com/file/d/1x5-aD78TIne2mYHog6V6cbtAE2xYCA9q/view?usp=drivesdk'),
('LIT-PLP-Kelompok_1-009', 'Perpustakaan I La Galigo Universitas Andi Jemma', 'Perpustakaan', 'Wara', -3.011409, 120.198238, 'Terbuka Umum', 'Jenis bacaan: Umum, Ekonomi, Manajemen, dll', 'Senin-Jumat / 08.00-16.00', 'https://drive.google.com/file/d/15QaMI051wFNlUmjC5n6HB0qjcpE1tlxU/view?usp=drivesdk'),
('LIT-PLP-Kelompok_1-010', 'Perpustakaan SMPN 7 PALOPO', 'Perpustakaan', 'Wara Timur', -2.993102, 120.186909, 'Terbatas Anggota/Civitas', 'Kimia, Fisika, Biologi, PPKN, Bahasa Indonesia, Bahasa Inggris, dll', 'Senin-Jumat / 07.15-15.30', 'https://drive.google.com/file/d/1YUQuD_i2pEWUCBpgYIYFYrQWXWXa8XVZ/view?usp=drivesdk'),
('LIT-PLP-Kelompok_1-011', 'Perpustakaan Pondok Pesantren Modern Datok Sulaiman Bagian Putri Palopo', 'Perpustakaan', 'Wara', -3.012244, 120.199124, 'Terbatas Anggota/Civitas', 'Jenis Bacaan: Al-Qur''an, Ilmu Tajwid, Kitab Kuning, Kita Klasik, Bahasa, dll', 'Senin-Jumat / 08.00-15.30', 'https://drive.google.com/file/d/10NLsMGlJGiCR7tP-eAxEelJYnbS3NiJn/view?usp=drivesdk'),
('LIT-PLP-Kelompok_1-012', 'Perpustakaan SMPN 3 palopo', 'Perpustakaan', 'Wara Timur', -2.983327, 120.193348, 'Terbuka dengan Jadwal', 'Buku Pelajaran', 'Senin-Kamis / 07:30-14:30. Jumat / 07:30-11:30', 'https://drive.google.com/file/d/135Uc7yBej6OZzVwRZu2Cr_dia6q0cIOr/view?usp=drivesdk'),
('LIT-PLP-Kelompok_1-013', 'Perpustakaan SMPN 1 PALOPO', 'Perpustakaan', 'Wara Timur', -2.995077, 120.187412, 'Terbatas Anggota/Civitas', 'Buku Pelajaran, Fisika, Kimia, Biologi, Bahasa Indonesia, Bahasa Inggris, dll', 'Senin-Jumat / 07.45-16.00', 'https://drive.google.com/file/d/1yGUX7uC0ElgfJ_LJLMw5_5dj4Z5fHfKO/view?usp=drivesdk'),
('LIT-PLP-Kelompok_1-014', 'Perpustakaan SMA NEGERI 5 PALOPO', 'Perpustakaan', 'Wara Selatan', -3.025516, 120.201603, 'Terbatas Anggota/Civitas', 'Jenis Bacaan: Bahasa Indonesia, Bahasa Inggris, Matematika, Ekonomi, Geografi, Fisika, Kimia, Agama, dll', 'Senin-Jumat / 07.30-15.30', 'https://drive.google.com/file/d/1pyumOBtj488-7nXy0XNSRUssTUjtRx7_/view?usp=drivesdk'),
('LIT-PLP-Kelompok_1-015', 'Perpustakaan SMPN 4 palopo', 'Perpustakaan', 'Wara Timur', -3.006975, 120.202814, 'Terbuka dengan Jadwal', 'Buku Pelajaran', 'Senin-Jumat / 07:00-14:00', 'https://drive.google.com/file/d/1dFa9u-1CQ89wcGaqUVqbj6e-2hdxa6FN/view?usp=drivesdk'),
('LIT-PLP-Kelompok_1-016', 'Perpustakaan SMP NEGERI 10 PALOPO', 'Perpustakaan', 'Wara Selatan', -3.032985, 120.211194, 'Terbatas Anggota/Civitas', 'Jenis Bacaan: Bahasa Indonesia, Bahasa Inggris, Matematika, Ekonomi, Geografi, Fisika, Kimia, Agama, dll', 'Senin-Jumat / 08.00-15.30', 'https://drive.google.com/file/d/12Tm7rDpknPlR-ap2qGYaSKTnCTxfWstD/view?usp=drivesdk'),
('LIT-PLP-kelompok_1-017', 'Perpustakaan SMAN 6 PALOPO', 'Perpustakaan', 'Wara Barat', -2.997147, 120.187244, 'Terbatas Anggota/Civitas', 'Buku Pelajaran, Buku Fiksi dan Non-Fiksi, Referensi, serta kegiatan membaca dan peminjaman buku siswa', 'Senin-Jumat / 07.30-16.00', 'https://drive.google.com/file/d/1GvdqYvGHra-q3griwt1MfKJASveK38jC/view?usp=drivesdk'),
('LIT-PLP-Kelompok_1-018', 'Perpustakaan SMPN 2 Palopo', 'Perpustakaan', 'Wara Barat', -2.998409, 120.187221, 'Terbatas Anggota/Civitas', 'Kimia, Fisika, Biologi, PPKN, Agama, Bahasa Indonesia, Bahasa Inggris, dll', 'Senin-Jumat / 07.15-15.00', 'https://drive.google.com/file/d/10YgfpWJic7HmYHUA9HLQlQWFeByvCVFp/view?usp=drivesdk'),
('LIT-PLP-Kelompok_1-019', 'Perpustakaan SMK 1 palopo', 'Perpustakaan', 'Wara Utara', -2.993596, 120.185674, 'Terbatas Anggota/Civitas', 'Fokus Belajar Kimia, Fisika, Biologi, Bahasa Indonesia, Bahasa Inggris, dll', 'Senin-Jumat / 07.45-17.00', 'https://drive.google.com/file/d/1q8-7ZeVmsknN054VWtC_L9fqTjcweqND/view?usp=drivesdk'),
('LIT-PLP-Kelompok_1-020', 'Perpustakaan SMK NEGERI 4 PALOPO', 'Perpustakaan', 'Wara Selatan', -3.03694, 120.21911, 'Terbuka dengan Jadwal', 'Jenis Bacaan:  Matematika, Bahasa Indonesia, Sejarah,  Buku Mata Pelajaran Kejuaraan, Kamus, Novel', 'Senin-Jumat / 08.00-15.30', 'https://drive.google.com/file/d/1BygTgY9_g8jnn4w74x1h3jGR0sLSJPtl/view?usp=drivesdk'),
('LIT-PLP-Kelompok_1-021', 'Perpustakaan SMA IT INSAN MADANI PALOPO', 'Perpustakaan', 'Wara Selatan', -3.033943, 120.22103, 'Terbatas Anggota/Civitas', 'Jenis Bacaan: Bahasa Indonesia, Bahasa Inggris, Matematika, Ekonomi, Geografi, Fisika, Kimia, Agama, dll', 'Senin-Jumat / 08.00-15.30', 'https://drive.google.com/file/d/1Aqt62DyKugLRd04Ilr_4avpLN1dhUIXK/view?usp=drivesdk'),
('LIT-PLP-Kelompok_1-022', 'Perpustakaan Universitas Muhammadiyah Palopo', 'Perpustakaan', 'Wara Selatan', -3.019904, 120.208918, 'Terbuka Umum', 'Jenis Bacaan: Karya Tulis Ilmiah, Skripsi, Pprosiding, Jurnal, Kamus, Kesehatan, Ekonomi, Bisnis, Manajemen, dll', 'Senin-Sabtu / 08.00-15.30', 'https://drive.google.com/file/d/10FopBJE6-2hNyh9uooAPfq5znbH3TCyu/view?usp=drivesdk'),
('LIT-PLP-Kelompok_1-023', 'Ruang Baca', 'Pojok Baca Publik', 'Wara', -3.005867, 120.187371, 'Terbuka Umum', 'Novel, Komik,', 'Setiap Hari / 07.00-23.00', 'https://drive.google.com/file/d/1IGZ1LteyehTJhoGIeZD4Jz-nbMWSR_yL/view?usp=drivesdk'),
('LIT-PLP-kelompok_1-024', 'Perpustakaan MAN KOTA PALOPO', 'Perpustakaan', 'Bara', -2.969471, 120.181764, 'Terbatas Anggota/Civitas', 'Buku Pelajaran, Buku Fiksi dan Non-Fiksi, Referensi, serta kegiatan membaca dan peminjaman buku siswa', 'Senin-Jumat / 07.30-16.00', 'https://drive.google.com/file/d/1ei9x-ZaBFgEFBt_kQJvVVnKBrRcgzb87/view?usp=drivesdk'),
('LIT-PLP-Kelompok_1-025', 'Perpustakaan Universitas Cokroaminoto Palopo Kampus 3', 'Perpustakaan', 'Wara', -3.00828, 120.198517, 'Terbuka Umum', 'Jenis Bacaan: Pedagogi, Psikologi, Pembelajaran SD, Linguistik, Karya Sastra, Skripsi', 'Senin-Sabtu/ 08.00-15.30', 'https://drive.google.com/file/d/1tAFVGXDAXrRVbgJoMT3C7lctykDZ45Ud/view?usp=drivesdk'),
('LIT-PLP-Kelompok_1-026', 'Perpustakaan SDN. 47 Tompotikka', 'Perpustakaan', 'Wara', -3.010645, 120.201915, 'Terbuka dengan Jadwal', 'Buku pendidikan, Buku Cerita, dll', 'Senin-Jumat / 06:30-15:00', 'https://drive.google.com/file/d/1Zv4XkLhN9pjKLMDOzh5RGr5Qm_M_8N4V/view?usp=drivesdk'),
('LIT-PLP-Kelompok_1-027', 'Perpustakaan UPT SMKN 2 Palopo', 'Perpustakaan', 'Bara', -2.969034, 120.179487, 'Terbatas Anggota/Civitas', 'Kimia, Fisika, Biologi, PPKN, Agama, Bahasa Indonesia, Bahasa Inggris, dll', 'Senin-Jumat / 07.00-16.00', 'https://drive.google.com/file/d/1skL_9xniv4shaILroBm8NHKngpqKuwGC/view?usp=drivesdk'),
('LIT-PLP-kelompok_1-028', 'Perpustakaan SMAN 4 PALOPO', 'Perpustakaan', 'Bara', -2.967867, 120.184841, 'Terbatas Anggota/Civitas', 'Buku Pelajaran, serta kegiatan membaca dan peminjaman buku siswa', 'Senin-Jumat / 07.00-16.00', 'https://drive.google.com/file/d/1Ki6o7XRg9lpxMHUbaCDzQTEx99W7MYWH/view?usp=drivesdk'),
('LIT-PLP-Kelompok_1-029', 'Perpustakaan SMAN 2 Palopo', 'Perpustakaan', 'Bara', -2.952329, 120.1815, 'Terbatas Anggota/Civitas', 'Kimia, Fisika, Biologi, PPKN, Agama, Bahasa Indonesia, Bahasa Inggris, dll', 'Senin-Jumat / 07.15-15.00', 'https://drive.google.com/file/d/1FnIM9mUlniV3SBBs9oqZokwMR27j6NlS/view?usp=drivesdk'),
('LIT-PLP-Kelompok_1-030', 'Lapar Baca Pengurus Komisariat PMII UIN PALOPO', 'Komunitas Literasi', 'Wara', -2.961084, 120.18601, 'Terbatas Anggota/Civitas', 'Sastra Indonesia, Geopolitik, Sejarah Indonesia,  Pendidikan Agama, Hukum KUHP,  Novel, DLL', 'Setiap Hari / 24 jam', 'https://drive.google.com/file/d/1zcHriWjvwc0ECTnIoKrRshy6axYB0jie/view?usp=drivesdk');

DROP TABLE IF EXISTS `evaluasi_sus`;
CREATE TABLE `evaluasi_sus` (
  `id_responden` INT AUTO_INCREMENT PRIMARY KEY,
  `nama_responden` VARCHAR(150) NOT NULL,
  `peran_responden` VARCHAR(100) NOT NULL,
  `q1` TINYINT NOT NULL, `q2` TINYINT NOT NULL, `q3` TINYINT NOT NULL, `q4` TINYINT NOT NULL, `q5` TINYINT NOT NULL,
  `q6` TINYINT NOT NULL, `q7` TINYINT NOT NULL, `q8` TINYINT NOT NULL, `q9` TINYINT NOT NULL, `q10` TINYINT NOT NULL,
  `skor_sus` DECIMAL(5,2) NOT NULL,
  `submitted_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;