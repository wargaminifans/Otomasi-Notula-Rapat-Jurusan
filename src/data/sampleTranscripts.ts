export interface SampleTranscript {
  id: string;
  title: string;
  department: string;
  faculty: string;
  university: string;
  leader: string;
  notary: string;
  date: string;
  transcript: string;
  description: string;
}

export const SAMPLE_TRANSCRIPTS: SampleTranscript[] = [
  {
    id: 'kurikulum-obe-2026',
    title: 'Rapat Pleno Jurusan: Peninjauan Kurikulum OBE & Persiapan Akreditasi Internasional ASIIN',
    department: 'Teknik Informatika',
    faculty: 'Fakultas Ilmu Komputer',
    university: 'Universitas Indonesia Mandiri',
    leader: 'Dr. Eng. Hendra Wijaya, S.T., M.T. (Ketua Jurusan)',
    notary: 'Sarah Anindya, S.Kom., M.Cs. (Sekretaris Jurusan)',
    date: '2026-08-20',
    description: 'Pembahasan penyesuaian mata kuliah AI, RPS berbasis OBE, Capstone Project, dan timeline akreditasi ASIIN.',
    transcript: `[09:00] Dr. Hendra: Selamat pagi Bapak/Ibu dosen sekalian. Terima kasih atas kehadirannya dalam rapat pleno jurusan hari ini. Agenda utama kita adalah pertama, evaluasi kurikulum berbasis Outcome-Based Education (OBE) untuk semester ganjil 2026/2027; kedua, integrasi topik Artificial Intelligence dan Cloud Computing ke dalam mata kuliah wajib; dan ketiga, persiapan berkas akreditasi internasional ASIIN.

[09:08] Prof. Suryanto: Menanggapi kurikulum, masukan dari asosiasi dan alumni menunjukkan bahwa mata kuliah 'Dasar Pemrograman' dan 'Struktur Data' perlu menggunakan Python dan C++ secara paralel, serta kita butuh mata kuliah baru 'Rekayasa Perangkat Lunak AI' (AI Engineering) dengan bobot 3 SKS di semester 5.

[09:15] Bu Dewi (Koordinator KBK AI): Kami sepakat dengan Prof. Suryanto. Tim KBK AI sudah menyusun draf silabus untuk mata kuliah AI Engineering dan MLOps. Namun kami butuh dukungan server GPU di Laboratorium Komputasi Cerdas untuk praktikum mahasiswa.

[09:22] Pak Budi (Kepala Lab): Terkait server GPU, saat ini Lab Cerdas memiliki 2 workstation RTX 4090, namun untuk 4 kelas paralel mahasiswa kita butuh penambahan minimal 2 node server baru atau penyewaan kuota Cloud Compute (GCP/AWS). Anggaran estimasi sekitar Rp 65.000.000.

[09:30] Dr. Hendra: Baik, saya putuskan mengenai mata kuliah AI Engineering 3 SKS disetujui masuk kurikulum ganjil 2026. Untuk sarana Lab, Pak Budi bersama Bu Dewi mohon ajukan proposal pengadaan server GPU ke Dekanat paling lambat hari Jumat, 29 Agustus 2026 agar masuk anggaran RKAT Perubahan.

[09:38] Sarah (Sekjur): Bagaimana dengan format RPS OBE dan penilaian CPL (Capaian Pembelajaran Lulusan)? Beberapa dosen muda menanyakan matriks penilaian rubrik.

[09:44] Dr. Hendra: Kita sepakati seluruh dosen pengampu wajib memperbarui dokumen RPS berformat OBE lengkap dengan instrumen asesmen portofolio mata kuliah sebelum tanggal 12 September 2026. Bu Sarah dan tim Gugus Penjaminan Mutu (GPM) akan mengadakan workshop asistensi RPS pada hari Rabu depan, 27 Agustus 2026 pukul 13.00 WIB.

[09:53] Prof. Suryanto: Mengenai akreditasi ASIIN, kita butuh penunjukan PIC kriteria dan pengumpulan berkas bukti (Self-Assessment Report).

[10:02] Dr. Hendra: Untuk ASIIN, kita tunjuk Pak Dr. Rian Pratama sebagai Ketua Task Force Akreditasi ASIIN Jurusan, dibantu oleh Bu Sarah dan Bu Nurul. Draf awal SAR harus sudah terkumpul 50% pada akhir September 2026.

[10:10] Pak Rian: Siap Pak Kajur. Saya akan koordinasikan pembagian 6 kriteria ke masing-masing tim kecil mulai besok pagi.

[10:15] Dr. Hendra: Terakhir, mengenai Capstone Project skripsi, kita sepakati skema baru multi-disiplin 2-3 mahasiswa per tim diuji coba untuk angkatan 2023. Koordinator Skripsi Pak Denny mohon siapkan buku panduan revisi sebelum 5 September 2026.

[10:20] Dr. Hendra: Karena semua poin telah dibahas, rapat pleno kita tutup. Terima kasih Bapak Ibu dosen atas komitmennya. Selamat siang.`
  },
  {
    id: 'evaluasi-pembelajaran-bkd',
    title: 'Rapat Koordinasi: Evaluasi Hasil Pembelajaran Semester Genap & Verifikasi BKD Dosen',
    department: 'Sistem Informasi',
    faculty: 'Fakultas Teknologi Informasi',
    university: 'Institut Teknologi Nusantara',
    leader: 'Prof. Dr. Ir. Mochammad Arifin, M.Kom.',
    notary: 'Ahmad Fauzi, M.T.',
    date: '2026-08-15',
    description: 'Evaluasi Indeks Kepuasan Mahasiswa (IKM), monitoring batas nilai akhir di SIAKAD, dan pengisian BKD/Sister.',
    transcript: `[13:30] Prof. Arifin: Assalamu'alaikum wr wb, selamat siang rekan-rekan dosen Jurusan Sistem Informasi. Rapat koordinasi hari ini fokus pada penyelesaian input nilai di SIAKAD, evaluasi kepuasan mahasiswa per dosen, dan verifikasi pelaporan BKD SISTER semester genap.

[13:37] Ahmad Fauzi: Berdasarkan rekap Biro Akademik, masih ada 4 mata kuliah yang belum mengunggah nilai akhir melewati batas waktu 10 Agustus. Mahasiswa mulai menanyakan jadwal Kartu Hasil Studi (KHS) untuk registrasi KRS semester depan.

[13:43] Prof. Arifin: Dosen pengampu 4 mata kuliah tersebut sudah dihubungi secara pribadi. Kita beri batas toleransi mutlak hingga besok sore, 16 Agustus 2026 pukul 17.00 WIB. Jika belum tuntas, nilai sementara akan digantikan nilai penugasan rata-rata kelas oleh koordinator bidang.

[13:51] Bu Ratna: Untuk hasil kuesioner Indeks Kepuasan Mahasiswa (IKM), rata-rata jurusan kita meraih skor 3.65 dari skala 4.00. Namun ada catatan di mata kuliah 'Manajemen Proyek TI' terkait keterlambatan feedback tugas besar dan materi praktikum Scrum yang kurang aplikatif.

[14:02] Pak Dimas: Kami menerima masukan tersebut. Untuk semester ganjil mendatang, modul praktikum Manajemen Proyek TI akan kita ganti menggunakan tool industri Jira & Miro secara langsung, serta menambahkan sesi guest lecture praktisi industri startup.

[14:12] Prof. Arifin: Sangat baik Pak Dimas. Mohon Pak Dimas dan Bu Ratna finalisasi modul praktikum tersebut paling lambat tanggal 1 September 2026.

[14:20] Ahmad Fauzi: Mengenai BKD SISTER, batas akhir penarikan data kinerja penelitian dan pengabdian oleh Asesor adalah tanggal 31 Agustus 2026. Masih ada 6 dosen yang belum melengkapi bukti luaran jurnal SINTA dan HKI.

[14:28] Prof. Arifin: Keputusan rapat: Seluruh dosen wajib menyelesaikan draft klaim BKD pada tanggal 25 Agustus 2026. Pak Fauzi akan membuka meja bantuan (helpdesk) teknis di ruang dosen setiap hari kerja pukul 09.00 - 12.00 WIB. Rapat selesai, terima kasih.`
  },
  {
    id: 'anggaran-riset-kerjasama',
    title: 'Rapat Kerja Departemen: Alokasi Dana Riset Hibah Internal & Kolaborasi Industri',
    department: 'Teknik Elektro & Rekayasa Komputer',
    faculty: 'Fakultas Teknik',
    university: 'Universitas Brawijaya Perkasa',
    leader: 'Dr. Ir. Wahyu Wibowo, S.T., M.Sc.',
    notary: 'Rina Kusuma Wardani, S.T., M.Eng.',
    date: '2026-08-10',
    description: 'Pemberian hibah riset pemula dosen, kerjasama magang Merdeka Belajar dengan Telkom & PLN, serta pemeliharaan alat lab IoT.',
    transcript: `[10:00] Dr. Wahyu: Selamat pagi Bapak dan Ibu sekalian. Hari ini kita membahas alokasi dana hibah penelitian internal jurusan tahun 2026 total sebesar Rp 180.000.000, serta penandatanganan MoU program magang industri dengan PT Telkom dan PT PLN Enjiniring.

[10:10] Bu Rina: Dana Rp 180 juta diusulkan dibagi ke dalam 3 skema: (1) Hibah Dosen Pemula 6 judul @ Rp 15 juta, (2) Hibah Riset Terapan Terintegrasi MBKM 3 judul @ Rp 25 juta, dan (3) Hibah Publikasi Internasional Bereputasi (Scopus Q1/Q2) sebesar Rp 15 juta.

[10:20] Dr. Wahyu: Skema alokasi tersebut disetujui tanpa perubahan. Pengumuman Call for Proposal akan dirilis tanggal 18 Agustus 2026 oleh Sekretariat Jurusan, dengan batas pengumpulan proposal 8 September 2026. Reviewer internal ditugaskan kepada Prof. Joko dan Dr. Danang.

[10:32] Pak Danang: Terkait magang MBKM, PT Telkom menawarkan kuota 15 mahasiswa untuk divisi IoT & Smart City, sedangkan PLN membutuhkan 10 mahasiswa bidang SCADA & Power Systems. Mereka meminta seleksi berkas IPK minimal 3.25 dan portofolio proyek.

[10:45] Dr. Wahyu: Kita putuskan pembukaan pendaftaran seleksi magang MBKM dibuka mulai 22 Agustus 2026. Koordinator MBKM Pak Danang bertanggung jawab mengkoordinasikan seleksi wawancara pada 28-30 Agustus 2026. Rapat ditutup.`
  }
];
