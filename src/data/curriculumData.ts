export interface ConceptNode {
  id: string;
  title: string;
  shortLabel: string;
  branch: 'pusat' | 'hakikat' | 'jenis' | 'struktur' | 'kaidah' | 'pustaka';
  parentId?: string;
  x: number;
  y: number;
  summary: string;
  keyPoints: string[];
  grade9Example: string;
  tip: string;
}

export interface ConceptEdge {
  from: string;
  to: string;
}

export interface ArticleTypeInfo {
  id: string;
  name: string;
  subtitle: string;
  purpose: string;
  dataSource: string;
  structure: string[];
  languageStyle: string;
  targetAudience: string;
  grade9TitleExample: string;
  sampleSnippet: {
    lead: string;
    methodOrFlow: string;
    conclusion: string;
  };
}

export interface AnatomySection {
  id: string;
  order: string;
  title: string;
  rule: string;
  lengthGuide: string;
  example: string;
}

export interface LanguageRule {
  id: string;
  title: string;
  explanation: string;
  doExample: string;
  dontExample: string;
}

export interface SentenceComparison {
  id: string;
  topic: string;
  incorrect: string;
  correct: string;
  reason: string;
}

export interface CitationStyleGuide {
  id: 'apa7' | 'mla9' | 'chicago' | 'vancouver' | 'ieee' | 'eyd';
  name: string;
  fullName: string;
  discipline: string;
  orderRule: string;
  authorRule: string;
  titleRule: string;
  inTextRule: string;
  keyCharacteristics: string[];
}

export interface SourceMatrixItem {
  id: string;
  sourceType: string;
  description: string;
  apa7: { formatted: string; inText: string };
  mla9: { formatted: string; inText: string };
  chicago: { formatted: string; inText: string };
  vancouver: { formatted: string; inText: string };
  ieee: { formatted: string; inText: string };
}

export interface QuizQuestion {
  id: number;
  category: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const BRANCH_META: Record<
  ConceptNode['branch'],
  { label: string; color: string; bgLight: string; borderLight: string }
> = {
  pusat: {
    label: 'Inti Materi',
    color: '#0F172A',
    bgLight: '#F1F5F9',
    borderLight: '#0F172A',
  },
  hakikat: {
    label: 'Hakikat & Ciri',
    color: '#1D4ED8',
    bgLight: '#EFF6FF',
    borderLight: '#93C5FD',
  },
  jenis: {
    label: 'Jenis Artikel',
    color: '#047857',
    bgLight: '#ECFDF5',
    borderLight: '#6EE7B7',
  },
  struktur: {
    label: 'Struktur IMRAD',
    color: '#B45309',
    bgLight: '#FFFBEB',
    borderLight: '#FCD34D',
  },
  kaidah: {
    label: 'Kaidah Bahasa',
    color: '#7C3AED',
    bgLight: '#F5F3FF',
    borderLight: '#C4B5FD',
  },
  pustaka: {
    label: 'Daftar Pustaka',
    color: '#BE123C',
    bgLight: '#FFF1F2',
    borderLight: '#FDA4AF',
  },
};

export const CONCEPT_NODES: ConceptNode[] = [
  {
    id: 'artikel-ilmiah',
    title: 'Artikel Ilmiah (Kelas IX)',
    shortLabel: 'Artikel Ilmiah',
    branch: 'pusat',
    x: 450,
    y: 260,
    summary:
      'Tulisan faktual dan sistematis yang mengkaji suatu permasalahan dengan metode ilmiah serta kaidah bahasa baku untuk dipublikasikan di jurnal, majalah ilmiah, atau forum pelajar.',
    keyPoints: [
      'Berlandaskan data empiris (pengamatan/percobaan) atau kajian teori tepercaya.',
      'Disusun mengikuti kerangka berpikir logis dari masalah menuju simpulan.',
      'Wajib mencantumkan sumber rujukan secara jujur untuk mencegah plagiarisme.',
    ],
    grade9Example:
      'Contoh karya Kelas IX: artikel proyek IPA tentang efektivitas filter air sederhana berbahan arang aktif dan pasir silika.',
    tip: 'Klik salah satu cabang di sekitar pusat untuk mempelajari detail setiap topik.',
  },
  // Branch 1: Hakikat & Ciri (Top Left)
  {
    id: 'hakikat-ciri',
    title: 'Hakikat & Ciri Ilmiah',
    shortLabel: 'Hakikat & Ciri',
    branch: 'hakikat',
    parentId: 'artikel-ilmiah',
    x: 205,
    y: 120,
    summary:
      'Artikel ilmiah berbeda dari cerpen atau opini bebas karena terikat pada kebenaran fakta, kejujuran data, serta penalaran yang dapat diuji ulang.',
    keyPoints: [
      'Objektif: berdasarkan fakta lapangan, bukan perasaan pribadi penulis.',
      'Sistematis: tersusun berurutan sesuai struktur yang disepakati.',
      'Empiris & Logis: dapat diamati/diuji dan masuk akal.',
    ],
    grade9Example:
      'Alih-alih menulis "tanaman tumbuh sangat subur sekali", tulis "tinggi rata-rata tanaman meningkat 4,2 cm dalam 14 hari".',
    tip: 'Ciri utama bahasa ilmiah adalah terukur dan bebas dari bias emosi.',
  },
  {
    id: 'objektif-empiris',
    title: 'Objektivitas & Kejujuran Data',
    shortLabel: 'Objektif & Empiris',
    branch: 'hakikat',
    parentId: 'hakikat-ciri',
    x: 85,
    y: 55,
    summary:
      'Setiap pernyataan dalam artikel ilmiah harus didukung bukti nyata, pengukuran, atau rujukan pustaka yang sahih.',
    keyPoints: [
      'Data percobaan tidak boleh direkayasa agar sesuai dugaan awal.',
      'Jika hipotesis tidak terbukti, tetap laporkan apa adanya secara jujur.',
      'Gunakan angka dan satuan baku (SI) untuk menjelaskan hasil pengamatan.',
    ],
    grade9Example:
      'Menyertakan tabel pengamatan pH air sebelum dan sesudah penyaringan selama 3 kali ulangan.',
    tip: 'Data yang gagal membuktikan hipotesis tetap bernilai ilmiah jika dijelaskan penyebabnya.',
  },
  // Branch 2: Jenis Artikel (Top Right)
  {
    id: 'jenis-artikel',
    title: 'Jenis-Jenis Artikel Ilmiah',
    shortLabel: 'Jenis Artikel',
    branch: 'jenis',
    parentId: 'artikel-ilmiah',
    x: 695,
    y: 120,
    summary:
      'Berdasarkan cara memperoleh data dan sasaran pembacanya, artikel ilmiah terbagi menjadi artikel hasil penelitian, konseptual, tinjauan pustaka, ilmiah populer, serta laporan KIR.',
    keyPoints: [
      'Artikel Penelitian: menyajikan data primer dari eksperimen atau survei.',
      'Artikel Konseptual: mengkaji teori/gagasan baru dari sumber pustaka.',
      'Artikel Populer: menyajikan sains dengan bahasa ringan untuk publik.',
    ],
    grade9Example:
      'Siswa Kelas IX umumnya menulis Laporan KIR/Penelitian sederhana atau Artikel Ilmiah Populer untuk mading dan lomba.',
    tip: 'Pilih jenis artikel sesuai tujuan: lomba riset memakai struktur IMRAD, sedangkan majalah sekolah memakai gaya populer.',
  },
  {
    id: 'penelitian-vs-populer',
    title: 'Penelitian vs Populer',
    shortLabel: 'Penelitian & Populer',
    branch: 'jenis',
    parentId: 'jenis-artikel',
    x: 815,
    y: 55,
    summary:
      'Perbedaan mendasar terletak pada kekakuan struktur dan ragam bahasa. Artikel penelitian memakai bahasa formal teknis, sedangkan artikel populer memakai bahasa komunikatif.',
    keyPoints: [
      'Artikel penelitian wajib memuat Abstrak, Metode, dan Daftar Pustaka formal.',
      'Artikel populer memakai judul menarik, paragraf pendek, dan tanpa bab kaku.',
      'Keduanya tetap wajib berdasar fakta ilmiah yang dapat dipertanggungjawabkan.',
    ],
    grade9Example:
      'Judul Penelitian: "Pengaruh Intensitas Cahaya terhadap Pertumbuhan Kecambah Kacang Hijau". Judul Populer: "Mengapa Tauge di Tempat Gelap Tumbuh Lebih Panjang?".',
    tip: 'Artikel populer bukan karangan fiksi; isinya tetap bersumber dari riset ilmiah.',
  },
  // Branch 3: Struktur IMRAD (Left)
  {
    id: 'struktur-baku',
    title: 'Struktur Baku (IMRAD)',
    shortLabel: 'Struktur IMRAD',
    branch: 'struktur',
    parentId: 'artikel-ilmiah',
    x: 155,
    y: 270,
    summary:
      'Mayoritas artikel hasil penelitian mengikuti pola internasional IMRAD (Introduction, Methods, Results, and Discussion) yang didahului Judul serta Abstrak dan ditutup Simpulan serta Daftar Pustaka.',
    keyPoints: [
      'Judul & Identitas: ringkas (maks. 12–15 kata), nama penulis tanpa gelar.',
      'Abstrak: ringkasan utuh 150–250 kata beserta 3–5 kata kunci.',
      'Inti (IMRAD): Pendahuluan, Metode, Hasil, dan Pembahasan.',
    ],
    grade9Example:
      'Pada tugas Bahasa Indonesia Kelas IX, struktur inti disederhanakan menjadi Pendahuluan, Pembahasan/Metode-Hasil, Penutup, dan Daftar Pustaka.',
    tip: 'Judul tidak boleh diakhiri tanda titik dan tidak menggunakan singkatan yang tidak lazim.',
  },
  {
    id: 'bagian-inti',
    title: 'Pendahuluan hingga Simpulan',
    shortLabel: 'Inti & Penutup',
    branch: 'struktur',
    parentId: 'struktur-baku',
    x: 75,
    y: 390,
    summary:
      'Pendahuluan menjelaskan alasan pentingnya masalah, Metode menjelaskan cara kerja agar bisa diulang orang lain, Pembahasan menafsirkan data, dan Simpulan menjawab rumusan masalah.',
    keyPoints: [
      'Pendahuluan memuat latar belakang, rumusan masalah, dan tujuan.',
      'Metode merinci alat, bahan, waktu, tempat, serta teknik pengumpulan data.',
      'Simpulan harus ringkas, langsung menjawab tujuan, tanpa mengulang angka mentah berlebih.',
    ],
    grade9Example:
      'Rumusan masalah: "Apakah penambahan kulit pisang memengaruhi laju pertumbuhan sawi?" -> Simpulan langsung menjawab "Ya, pupuk cair kulit pisang meningkatkan..."',
    tip: 'Pastikan jumlah pertanyaan di Rumusan Masalah selaras dengan poin di Simpulan.',
  },
  // Branch 4: Kaidah Bahasa (Bottom)
  {
    id: 'kaidah-bahasa',
    title: 'Kaidah Kebahasaan & EYD V',
    shortLabel: 'Kaidah Bahasa',
    branch: 'kaidah',
    parentId: 'artikel-ilmiah',
    x: 340,
    y: 435,
    summary:
      'Penulisan artikel ilmiah di Indonesia wajib mematuhi Ejaan Bahasa Indonesia yang Disempurnakan Edisi Kelima (EYD V), KBBI untuk kata baku, serta aturan kalimat efektif.',
    keyPoints: [
      'Menggunakan kata baku sesuai KBBI (misal: analisis, mengubah, praktik, objek).',
      'Makna denotatif (makna sebenarnya), menghindari majas dan ungkapan hiperbolis.',
      'Menghindari kata ganti orang pertama ("saya", "aku"); gunakan kalimat pasif atau "peneliti".',
    ],
    grade9Example:
      'Benar: "Berdasarkan hasil uji coba, air saringan memenuhi standar kejernihan." Salah: "Menurut saya pribadi, airnya jadi bening banget."',
    tip: 'Periksa selalu penulisan kata depan "di" (di sekolah) vs imbuhan "di-" (diteliti).',
  },
  {
    id: 'etika-kutipan',
    title: 'Istilah Asing & Anti-Plagiarisme',
    shortLabel: 'EYD & Sitasi',
    branch: 'kaidah',
    parentId: 'kaidah-bahasa',
    x: 215,
    y: 485,
    summary:
      'Istilah asing yang belum diserap serta nama ilmiah makhluk hidup ditulis miring (italik). Setiap gagasan yang diambil dari orang lain wajib disertai kutipan dan parafrase.',
    keyPoints: [
      'Nama spesies ditulis miring dengan huruf pertama genus kapital: Oryza sativa.',
      'Kutipan langsung pendek (< 40 kata) diapit tanda petik ganda dalam paragraf.',
      'Parafrase: menulis ulang ide sumber dengan kalimat sendiri sambil tetap menyebut penulis.',
    ],
    grade9Example:
      'Menurut Rahmawati (2023), pencemaran mikroplastik dapat mengganggu rantai makanan perairan.',
    tip: 'Menyalin kalimat dari internet tanpa mencantumkan sumber termasuk tindakan plagiarisme.',
  },
  // Branch 5: Daftar Pustaka (Bottom Right)
  {
    id: 'daftar-pustaka',
    title: 'Daftar Pustaka Baku',
    shortLabel: 'Daftar Pustaka',
    branch: 'pustaka',
    parentId: 'artikel-ilmiah',
    x: 640,
    y: 380,
    summary:
      'Daftar pustaka adalah daftar lengkap seluruh sumber rujukan (buku, jurnal, laman web resmi, laporan) yang dikutip dalam tubuh artikel ilmiah.',
    keyPoints: [
      'Gelar akademik penulis (Dr., Prof., S.Pd., M.Si.) tidak pernah dicantumkan.',
      'Setiap sumber yang ditulis di Daftar Pustaka harus benar-benar dikutip di dalam teks.',
      'Gunakan satu gaya selingkung secara konsisten dari awal hingga akhir.',
    ],
    grade9Example:
      'Nama penulis "Dr. Ahmad Fauzi, M.Pd." ditulis terbalik menjadi "Fauzi, Ahmad." (MLA/Chicago) atau "Fauzi, A." (APA/Vancouver).',
    tip: 'Jangan mencampuradukkan gaya APA dan Vancouver dalam satu artikel yang sama.',
  },
  {
    id: 'gaya-internasional',
    title: 'APA 7, MLA, Chicago, Vancouver & IEEE',
    shortLabel: 'Gaya Kutipan Baku',
    branch: 'pustaka',
    parentId: 'daftar-pustaka',
    x: 785,
    y: 455,
    summary:
      'Terdapat berbagai standar internasional penulisan daftar pustaka: sistem penulis-tahun (APA 7, Chicago Author-Date), penulis-halaman (MLA 9), serta sistem bernomor (Vancouver, IEEE).',
    keyPoints: [
      'APA 7: Penulis, A. A. (Tahun). Judul miring. Penerbit. (Urut alfabetis)',
      'MLA 9: Penulis Terakhir, Pertama. Judul Miring. Penerbit, Tahun. (Urut alfabetis)',
      'Vancouver & IEEE: Menggunakan angka [1] atau 1. sesuai urutan kemunculan di teks.',
    ],
    grade9Example:
      'Untuk mata pelajaran Bahasa Indonesia SMP umumnya memakai pola APA/EYD alfabetis, sedangkan proyek IPA/Biologi sering mengenalkan Vancouver.',
    tip: 'Gunakan Laboratorium Daftar Pustaka di bagian bawah untuk mencoba semua gaya secara langsung.',
  },
];

export const CONCEPT_EDGES: ConceptEdge[] = [
  { from: 'artikel-ilmiah', to: 'hakikat-ciri' },
  { from: 'hakikat-ciri', to: 'objektif-empiris' },
  { from: 'artikel-ilmiah', to: 'jenis-artikel' },
  { from: 'jenis-artikel', to: 'penelitian-vs-populer' },
  { from: 'artikel-ilmiah', to: 'struktur-baku' },
  { from: 'struktur-baku', to: 'bagian-inti' },
  { from: 'artikel-ilmiah', to: 'kaidah-bahasa' },
  { from: 'kaidah-bahasa', to: 'etika-kutipan' },
  { from: 'artikel-ilmiah', to: 'daftar-pustaka' },
  { from: 'daftar-pustaka', to: 'gaya-internasional' },
];

export const ARTICLE_TYPES: ArticleTypeInfo[] = [
  {
    id: 'hasil-penelitian',
    name: 'Artikel Hasil Penelitian',
    subtitle: 'Original Research Article',
    purpose:
      'Melaporkan temuan baru yang diperoleh dari pengamatan langsung, eksperimen laboratorium, atau survei lapangan.',
    dataSource: 'Data primer (hasil percobaan, pengukuran, angket, atau wawancara sendiri).',
    structure: [
      'Judul & Identitas Penulis',
      'Abstrak & Kata Kunci',
      'Pendahuluan',
      'Metode Penelitian',
      'Hasil & Pembahasan',
      'Simpulan & Daftar Pustaka',
    ],
    languageStyle: 'Formal, teknis, baku (EYD V), objektif, dan banyak menggunakan kalimat pasif.',
    targetAudience: 'Peneliti, guru pembimbing, juri lomba ilmiah, dan pembaca akademis.',
    grade9TitleExample:
      'Efektivitas Ekstrak Daun Pepaya (Carica papaya) sebagai Pestisida Nabati terhadap Hama Ulat Grayak',
    sampleSnippet: {
      lead: 'Penggunaan pestisida sintetis secara berlebihan dapat mencemari tanah. Penelitian ini menguji konsentrasi ekstrak daun pepaya 15%, 30%, dan 45% pada tanaman sawi.',
      methodOrFlow:
        'Metode eksperimen dilakukan menggunakan Rancangan Acak Lengkap dengan 4 perlakuan dan 3 kali pengulangan selama 7 hari pengamatan.',
      conclusion:
        'Konsentrasi 45% memberikan tingkat kematian hama tertinggi sebesar 86,7% tanpa merusak daun tanaman uji.',
    },
  },
  {
    id: 'konseptual',
    name: 'Artikel Konseptual (Non-Penelitian)',
    subtitle: 'Conceptual / Theoretical Article',
    purpose:
      'Membahas suatu isu atau konsep secara mendalam dengan menganalisis teori-teori yang sudah ada dan mengajukan gagasan baru.',
    dataSource: 'Data sekunder (buku referensi, jurnal ilmiah terdahulu, dokumen kebijakan, ensiklopedia).',
    structure: [
      'Judul & Identitas Penulis',
      'Abstrak & Kata Kunci',
      'Pendahuluan',
      'Bagian Inti / Pembahasan Subtopik',
      'Penutup / Simpulan',
      'Daftar Pustaka',
    ],
    languageStyle: 'Formal, argumentatif, analitis, dan mengutip banyak pendapat ahli.',
    targetAudience: 'Pelajar, mahasiswa, pendidik, dan masyarakat pemerhati bidang terkait.',
    grade9TitleExample:
      'Peran Literasi Digital dalam Mencegah Penyebaran Hoaks di Kalangan Pelajar Sekolah Menengah Pertama',
    sampleSnippet: {
      lead: 'Tingginya penggunaan media sosial oleh remaja menuntut kemampuan verifikasi informasi sejak bangku SMP.',
      methodOrFlow:
        'Kajian dilakukan dengan membandingkan konsep literasi digital menurut UNESCO dan temuan survei kominfo tahun 2023–2024.',
      conclusion:
        'Integrasi latihan cek fakta ke dalam mata pelajaran Bahasa Indonesia dan Informatika menjadi strategi paling efektif.',
    },
  },
  {
    id: 'populer',
    name: 'Artikel Ilmiah Populer',
    subtitle: 'Popular Science Article',
    purpose:
      'Menyampaikan pengetahuan atau temuan ilmiah kepada masyarakat umum dengan bahasa yang ringan, menarik, dan mudah dicerna.',
    dataSource: 'Fakta ilmiah dan hasil riset terpercaya yang disederhanakan tanpa mengurangi kebenarannya.',
    structure: [
      'Judul Menarik (Pancingan Rasa Ingin Tahu)',
      'Teras / Lead Pembuka',
      'Tubuh Tulisan (Subjudul Fleksibel)',
      'Penutup / Refleksi Ringan',
    ],
    languageStyle: 'Semi-formal hingga komunikatif, menghindari istilah teknis rumit atau langsung menjelaskannya dengan analogi.',
    targetAudience: 'Pembaca majalah sekolah, surat kabar, blog edukasi, dan masyarakat luas.',
    grade9TitleExample:
      'Mengapa Es Batu Mengapung di Air dan Bagaimana Sifat Ini Menyelamatkan Ikan di Kutub?',
    sampleSnippet: {
      lead: 'Pernahkah kamu memperhatikan es batu di gelas teh manismu selalu berada di permukaan? Padahal, benda padat umumnya lebih berat dan tenggelam.',
      methodOrFlow:
        'Fenomena ini terjadi karena anomali air. Saat membeku pada suhu 0°C, molekul air membentuk struktur heksagonal berongga sehingga massa jenis es lebih kecil daripada air cair.',
      conclusion:
        'Berkat sifat unik ini, permukaan danau beku membentuk lapisan pelindung sehingga ikan tetap hidup di air bagian bawah.',
    },
  },
  {
    id: 'tinjauan-pustaka',
    name: 'Artikel Tinjauan Pustaka',
    subtitle: 'Literature Review Article',
    purpose:
      'Merangkum, membandingkan, dan mengevaluasi puluhan hasil penelitian sebelumnya pada topik tertentu untuk menemukan celah penelitian.',
    dataSource: 'Kumpulan artikel jurnal penelitian terdahulu yang diterbitkan dalam rentang waktu tertentu.',
    structure: [
      'Judul & Identitas',
      'Abstrak',
      'Pendahuluan',
      'Metode Penelusuran Sumber',
      'Sintesis & Perbandingan Temuan',
      'Simpulan & Daftar Pustaka',
    ],
    languageStyle: 'Formal, objektif, membandingkan antar-penulis secara kritis dan sistematis.',
    targetAudience: 'Peneliti, pelajar penyusun proyek riset, dan penulis karya ilmiah lanjutan.',
    grade9TitleExample:
      'Tinjauan Pemanfaatan Limbah Plastik PET sebagai Bahan Tambahan Paving Block Ramah Lingkungan',
    sampleSnippet: {
      lead: 'Berbagai penelitian di Indonesia telah menguji campuran plastik PET untuk bahan bangunan, tetapi komposisi optimalnya masih bervariasi.',
      methodOrFlow:
        'Artikel ini membandingkan 8 studi yang diterbitkan antara 2020–2024 terkait rasio pasir-plastik dan uji kuat tekan.',
      conclusion:
        'Komposisi plastik 20–25% secara konsisten menghasilkan kuat tekan yang memenuhi standar SNI untuk jalan lingkungan.',
    },
  },
  {
    id: 'kir-praktikum',
    name: 'Karya Ilmiah Remaja (KIR) & Laporan Riset SMP',
    subtitle: 'Youth Scientific Paper (Kelas IX)',
    purpose:
      'Melatih siswa SMP menerapkan metode ilmiah secara utuh untuk memecahkan masalah nyata di lingkungan sekolah atau masyarakat.',
    dataSource: 'Observasi lingkungan sekolah, wawancara warga sekolah, atau percobaan alat sederhana.',
    structure: [
      'Judul & Nama Siswa/Pembimbing',
      'Abstrak Singkat',
      'Bab I Pendahuluan',
      'Bab II Tinjauan Pustaka',
      'Bab III Metode Penelitian',
      'Bab IV Hasil & Pembahasan',
      'Bab V Simpulan & Daftar Pustaka',
    ],
    languageStyle: 'Baku (EYD V), runtut, jelas, dan mengutamakan kejelasan langkah kerja.',
    targetAudience: 'Guru mata pelajaran, pembina KIR, dan dewan juri Olimpiade Penelitian Siswa Indonesia (OPSI).',
    grade9TitleExample:
      'Rancang Bangun Alat Penyiram Tanaman Otomatis Berbasis Sensor Kelembapan Tanah di Kebun Sekolah',
    sampleSnippet: {
      lead: 'Tanaman di taman kelas sering layu saat libur panjang karena tidak ada yang menyiram secara rutin.',
      methodOrFlow:
        'Siswa merangkai sensor soil moisture, mikrokontroler sederhana, dan pompa mini 5V, lalu menguji ketepatan penyiraman selama 14 hari.',
      conclusion:
        'Alat mampu menjaga kelembapan tanah stabil pada rentang 55–65% dan menghemat air hingga 35%.',
    },
  },
];

export const ANATOMY_SECTIONS: AnatomySection[] = [
  {
    id: 'judul',
    order: '01',
    title: 'Judul & Identitas Penulis',
    rule: 'Judul menggambarkan inti isi secara spesifik, ringkas, tidak berupa kalimat tanya (untuk penelitian formal), dan tidak diakhiri tanda titik. Nama penulis ditulis lengkap tanpa gelar akademik maupun jabatan.',
    lengthGuide: 'Idealnya 8–15 kata',
    example:
      'Judul: Pengaruh Lama Fermentasi terhadap Kadar Asam Laktat Yoghurt Susu Kedelai | Penulis: Nadia Putri Pratama (SMP Negeri 1)',
  },
  {
    id: 'abstrak',
    order: '02',
    title: 'Abstrak & Kata Kunci',
    rule: 'Ditulis dalam 1 paragraf utuh berisi latar belakang singkat, tujuan, metode, hasil utama, dan simpulan. Disertai 3–5 kata kunci (keywords) yang diurutkan secara alfabetis.',
    lengthGuide: '150–250 kata, spasi tunggal',
    example:
      'Kata kunci: fermentasi, kedelai, laktat, probiotik, yoghurt.',
  },
  {
    id: 'pendahuluan',
    order: '03',
    title: 'Pendahuluan',
    rule: 'Memaparkan latar belakang masalah (dari umum ke khusus/piramida terbalik), kesenjangan fakta dan harapan, rumusan masalah, serta tujuan penulisan secara jelas.',
    lengthGuide: '15–20% dari total panjang artikel',
    example:
      'Sampah organik kantin sekolah mencapai 12 kg/hari, namun belum dimanfaatkan menjadi kompos cair.',
  },
  {
    id: 'metode',
    order: '04',
    title: 'Metode Penelitian / Kajian',
    rule: 'Menjelaskan waktu dan tempat, alat dan bahan, rancangan percobaan atau cara pengumpulan data, serta cara menganalisis data agar penelitian dapat diulang oleh orang lain.',
    lengthGuide: '15–20% dari total panjang artikel',
    example:
      'Pengukuran dilakukan setiap pukul 07.00 WIB menggunakan penggaris berskala milimeter pada 15 sampel tanaman.',
  },
  {
    id: 'hasil',
    order: '05',
    title: 'Hasil & Pembahasan',
    rule: 'Menyajikan data temuan melalui tabel/grafik bernomor urut (Tabel 1, Gambar 1) diikuti penafsiran ilmiah mengapa hasil tersebut terjadi dan membandingkannya dengan teori atau penelitian sebelumnya.',
    lengthGuide: '40–50% dari total panjang artikel',
    example:
      'Berdasarkan Tabel 1, kelompok perlakuan B tumbuh lebih cepat karena nitrogen memicu pembentukan klorofil (Sari, 2022).',
  },
  {
    id: 'simpulan',
    order: '06',
    title: 'Simpulan & Saran',
    rule: 'Simpulan ditulis dalam bentuk kalimat pernyataan padat yang langsung menjawab rumusan masalah tanpa memasukkan data baru. Saran harus spesifik dan realistis.',
    lengthGuide: '1–2 paragraf ringkas',
    example:
      'Penambahan kompos daun kering 20% efektif mempercepat pertumbuhan sawi. Penelitian lanjutan disarankan menguji jenis tanah liat.',
  },
  {
    id: 'pustaka',
    order: '07',
    title: 'Daftar Pustaka',
    rule: 'Mencantumkan seluruh referensi yang dikutip di dalam teks menggunakan satu gaya penulisan baku (APA 7, MLA 9, Chicago, Vancouver, atau IEEE) secara konsisten.',
    lengthGuide: 'Minimal 5 sumber kredibel (untuk tugas Kelas IX)',
    example:
      'Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi. (2022). Ejaan Bahasa Indonesia yang Disempurnakan (Edisi V). Badan Bahasa.',
  },
];

export const LANGUAGE_RULES: LanguageRule[] = [
  {
    id: 'kata-baku',
    title: '1. Penggunaan Kata Baku (KBBI)',
    explanation:
      'Artikel ilmiah wajib menggunakan kosakata baku sesuai Kamus Besar Bahasa Indonesia (KBBI) serta menghindari kata percakapan sehari-hari atau singkatan pesan singkat.',
    doExample: 'analisis, mengubah, praktik, objek, kualitas, izin, sistem, risiko, teknik.',
    dontExample: 'analisa, merubah, praktek, obyek, kwalitas, ijin, sistim, resiko, tehnik.',
  },
  {
    id: 'eyd-v',
    title: '2. Kepatuhan terhadap EYD Edisi V',
    explanation:
      'Memperhatikan pemakaian huruf kapital (nama geografi, judul buku), huruf miring (istilah asing dan nama Latin), tanda baca koma sebelum "sedangkan/melainkan", serta pemisahan kata depan "di/ke/dari".',
    doExample: 'Penelitian ini dilakukan di laboratorium menggunakan bakteri Escherichia coli.',
    dontExample: 'Penelitian ini dilakukan dilaboratorium menggunakan bakteri escherichia coli.',
  },
  {
    id: 'objektif-pasif',
    title: '3. Objektivitas & Penghindaran Kata Ganti Pribadi',
    explanation:
      'Hindari kata ganti orang pertama atau kedua ("saya", "aku", "kami", "kita", "kamu"). Gunakan bentuk kalimat pasif atau sebutan netral seperti "peneliti" atau "penulis".',
    doExample: 'Sampel air diuji menggunakan kertas lakmus sebanyak tiga kali.',
    dontExample: 'Saya dan teman-teman mencoba mengecek airnya pakai kertas lakmus tiga kali.',
  },
  {
    id: 'denotatif',
    title: '4. Makna Denotatif & Tidak Emosional',
    explanation:
      'Kata yang dipilih harus bermakna lugas (denotatif) agar tidak menimbulkan penafsiran ganda. Hindari ungkapan puitis, majas, atau kata sifat yang berlebihan ("sangat dahsyat", "luar biasa").',
    doExample: 'Suhu larutan meningkat dari 25°C menjadi 68°C dalam waktu 5 menit.',
    dontExample: 'Suhu larutan melonjak drastis bagaikan api yang membakar dengan cepat.',
  },
  {
    id: 'kalimat-efektif',
    title: '5. Kalimat Efektif (Berpola SPOK Jelas)',
    explanation:
      'Setiap kalimat harus memiliki subjek dan predikat yang jelas, tidak bertele-tele, dan tidak mengalami pemborosan kata (pleonasme) seperti "agar supaya", "para siswa-siswa", atau "adalah merupakan".',
    doExample: 'Para siswa kelas IX mengamati struktur sel bawang merah melalui mikroskop.',
    dontExample: 'Bagi para siswa-siswa kelas IX semuanya mengamati struktur sel daripada bawang merah.',
  },
  {
    id: 'anti-plagiarisme',
    title: '6. Etika Kutipan & Anti-Plagiarisme',
    explanation:
      'Mengakui sumber ide orang lain dengan cara sitasi dalam teks (in-text citation). Kutipan langsung < 40 kata diapit tanda petik ("..."), sedangkan ≥ 40 kata ditulis terpisah menjorok tanpa tanda petik.',
    doExample: 'Menurut Keraf (2010), paragraf yang baik memiliki kesatuan gagasan dan kepaduan antarkalimat.',
    dontExample: 'Menyalin satu paragraf utuh dari blog atau ensiklopedia tanpa menyebut penulis dan tahunnya.',
  },
];

export const SENTENCE_COMPARISONS: SentenceComparison[] = [
  {
    id: 'c1',
    topic: 'Kata Baku & Kata Depan',
    incorrect: 'Menurut analisa kami, kegiatan praktek diluar ruangan sangat merubah minat belajar siswa.',
    correct: 'Berdasarkan hasil analisis, kegiatan praktik di luar ruangan memengaruhi minat belajar siswa.',
    reason:
      '"analisa" tidak baku (bakunya: analisis); "praktek" tidak baku (bakunya: praktik); kata depan "di luar" harus dipisah; bentuk baku dari "merubah" adalah "mengubah" atau "memengaruhi"; kata "kami" diganti ungkapan objektif.',
  },
  {
    id: 'c2',
    topic: 'Pemborosan Kata & Subjek Hilang',
    incorrect: 'Di dalam bab ini akan membahas tentang cara pembuatan filter air yang sangat efektif sekali.',
    correct: 'Bab ini membahas cara pembuatan filter air yang efektif.',
    reason:
      'Meletakkan kata depan "Di dalam" di depan subjek membuat kalimat kehilangan subjek. Kata "membahas" tidak perlu diikuti "tentang", dan "sangat ... sekali" merupakan bentuk jamak berlebihan.',
  },
  {
    id: 'c3',
    topic: 'Penulisan Nama Ilmiah & Satuan',
    incorrect: 'Tanaman Padi (oryza sativa) membutuhkan 200 ml. air setiap harinya.',
    correct: 'Tanaman padi (Oryza sativa) membutuhkan 200 mL air setiap hari.',
    reason:
      'Nama jenis tanaman ("padi") ditulis huruf kecil jika bukan awal kalimat. Nama ilmiah ditulis miring dengan huruf pertama genus kapital dan spesies kecil. Satuan SI "mL" tidak diikuti tanda titik di tengah kalimat.',
  },
  {
    id: 'c4',
    topic: 'Penggunaan "di mana" yang Salah',
    incorrect: 'Sekolah di mana penelitian ini dilakukan memiliki taman hidroponik.',
    correct: 'Sekolah tempat penelitian ini dilakukan memiliki taman hidroponik.',
    reason:
      'Dalam bahasa Indonesia baku, kata "di mana" adalah kata tanya, bukan kata penghubung (terjemahan harfiah dari "where" dalam bahasa Inggris). Gunakan "tempat" atau "yang".',
  },
  {
    id: 'c5',
    topic: 'Objektivitas vs Subjektivitas',
    incorrect: 'Saya rasa sampah plastik di kantin bikin lingkungan sekolah jadi jorok dan menyebalkan.',
    correct: 'Tingginya timbulan sampah plastik di kantin menurunkan kebersihan dan estetika lingkungan sekolah.',
    reason:
      'Kalimat ilmiah menghindari kata ganti "Saya", kata tidak baku ("bikin", "jadi", "jorok"), serta penilaian emosional ("menyebalkan").',
  },
  {
    id: 'c6',
    topic: 'Tanda Baca Koma & Konjungsi',
    incorrect: 'Kelompok A diberi pupuk cair sedangkan kelompok B hanya disiram air biasa.',
    correct: 'Kelompok A diberi pupuk cair, sedangkan kelompok B hanya disiram air biasa.',
    reason:
      'Menurut EYD V, tanda koma wajib dipakai sebelum kata penghubung pertentangan seperti "sedangkan", "melainkan", dan "kecuali".',
  },
];

export const CITATION_STYLES_INFO: CitationStyleGuide[] = [
  {
    id: 'apa7',
    name: 'APA 7th Edition',
    fullName: 'American Psychological Association (Edisi ke-7)',
    discipline: 'Pendidikan, Psikologi, Ilmu Sosial, & Bahasa Indonesia SMP/SMA',
    orderRule: 'Diurutkan secara alfabetis berdasarkan nama belakang penulis pertama (A–Z) dengan indentasi gantung (hanging indent).',
    authorRule: 'Nama Belakang, Inisial Nama Depan. (contoh: Pratama, B. S.). Maksimal 20 penulis ditulis lengkap; gunakan "&" sebelum penulis terakhir.',
    titleRule: 'Judul buku dimiringkan dengan huruf kapital hanya di kata pertama dan setelah titik dua (sentence case). Judul artikel jurnal ditulis tegak tanpa tanda petik.',
    inTextRule: 'Sistem Penulis-Tahun: (Pratama, 2024) atau Pratama (2024). Untuk kutipan langsung tambahkan halaman: (Pratama, 2024, hlm. 15).',
    keyCharacteristics: [
      'Tahun terbit langsung berada di dalam kurung tepat setelah nama penulis.',
      'Di APA 7, kota terbit penerbit buku TIDAK lagi dicantumkan.',
      'URL/DOI ditulis langsung sebagai tautan penuh (https://doi.org/...) tanpa kata "Retrieved from".',
    ],
  },
  {
    id: 'mla9',
    name: 'MLA 9th Edition',
    fullName: 'Modern Language Association (Edisi ke-9)',
    discipline: 'Bahasa, Sastra, Seni, & Humaniora',
    orderRule: 'Diurutkan alfabetis berdasarkan nama belakang penulis (A–Z) dengan indentasi gantung.',
    authorRule: 'Nama Belakang, Nama Depan Lengkap. (contoh: Pratama, Budi). Jika 2 penulis: Pratama, Budi, dan Dewi Lestari. Jika 3+ penulis: Pratama, Budi, et al.',
    titleRule: 'Judul ditulis dengan huruf kapital di setiap kata penting (Title Case). Judul buku/jurnal dimiringkan; judul artikel diapit tanda petik ganda ("...").',
    inTextRule: 'Sistem Penulis-Halaman tanpa koma dan tanpa tahun: (Pratama 15) atau Pratama menyebutkan bahwa ... (15).',
    keyCharacteristics: [
      'Tahun terbit diletakkan di bagian akhir setelah nama penerbit.',
      'Menggunakan konsep "Container" (wadah karya) seperti nama jurnal atau nama situs web yang dimiringkan.',
      'Tidak mencantumkan singkatan "p." atau "hlm." di dalam kutipan teks, cukup nomor halaman.',
    ],
  },
  {
    id: 'chicago',
    name: 'Chicago 17th Style',
    fullName: 'The Chicago Manual of Style (Edisi ke-17)',
    discipline: 'Sejarah, Humaniora, & Penerbitan Buku (Sistem Author-Date / Catatan Kaki)',
    orderRule: 'Diurutkan alfabetis berdasarkan nama belakang penulis (A–Z) dengan indentasi gantung.',
    authorRule: 'Nama Belakang, Nama Depan Lengkap. Penulis kedua dan seterusnya ditulis normal (contoh: Pratama, Budi, dan Dewi Lestari).',
    titleRule: 'Judul buku dimiringkan dengan Title Case. Judul artikel jurnal ditulis tegak dan diapit tanda petik ganda ("...").',
    inTextRule: 'Author-Date: (Pratama 2024, 15) tanpa koma antara nama dan tahun. Untuk catatan kaki (Notes): menggunakan angka superskrip¹ di teks.',
    keyCharacteristics: [
      'Mencantumkan Kota Terbit diikuti tanda titik dua sebelum Nama Penerbit (contoh: Jakarta: Gramedia).',
      'Memiliki dua variasi resmi: Author-Date (untuk sains/sosial) dan Notes-Bibliography (untuk sejarah/sastra).',
      'Nama depan penulis ditulis lengkap (tidak disingkat inisial).',
    ],
  },
  {
    id: 'vancouver',
    name: 'Vancouver Style',
    fullName: 'Uniform Requirements for Manuscripts (ICMJE / Sistem Numerik)',
    discipline: 'Kedokteran, Biologi, Kesehatan, Pertanian, & IPA Terapan',
    orderRule: 'Diurutkan BERDASARKAN URUTAN KEMUNCULAN nomor sitasi di dalam tubuh artikel (1, 2, 3...), BUKAN alfabetis.',
    authorRule: 'Nama Belakang InisialTanpaTitik (contoh: Pratama BS, Lestari D.). Jika lebih dari 6 penulis, tulis 6 pertama lalu "et al." atau "dkk.".',
    titleRule: 'TIDAK ADA huruf miring (italik) sama sekali untuk judul buku maupun nama jurnal. Judul memakai sentence case.',
    inTextRule: 'Angka dalam kurung (1) atau superskrip¹ tepat setelah pernyataan yang dikutip.',
    keyCharacteristics: [
      'Sangat hemat tanda baca: tidak ada koma antara nama belakang dan inisial nama depan.',
      'Nama jurnal sering disingkat sesuai standar internasional (misal: J Pendidik IPA).',
      'Penulisan tahun buku berada di bagian akhir setelah titik koma: Penerbit; Tahun.',
    ],
  },
  {
    id: 'ieee',
    name: 'IEEE Style',
    fullName: 'Institute of Electrical and Electronics Engineers',
    discipline: 'Informatika, Elektronika, Robotika, Rekayasa & KIR Teknologi',
    orderRule: 'Diurutkan BERDASARKAN URUTAN KEMUNCULAN di dalam naskah dengan nomor dalam kurung siku [1], [2], [3].',
    authorRule: 'Inisial Nama Depan ditulis DI DEPAN Nama Belakang (tidak dibalik!), contoh: B. S. Pratama dan D. Lestari.',
    titleRule: 'Judul artikel atau bab diapit tanda petik ("..."); judul buku atau nama jurnal dimiringkan.',
    inTextRule: 'Menggunakan kurung siku tepat di dalam kalimat, misalnya: "Penelitian sebelumnya [1] menunjukkan..." atau "...telah diuji [2, hlm. 4]."',
    keyCharacteristics: [
      'Nama penulis tidak dibalik (Inisial terlebih dahulu baru Nama Belakang).',
      'Nomor referensi selalu berada di dalam tanda kurung siku [1].',
      'Bulan dan tahun sering disingkat dalam gaya bahasa Inggris atau ditulis lengkap dalam naskah Indonesia.',
    ],
  },
  {
    id: 'eyd',
    name: 'Aturan Umum Indonesia (EYD V)',
    fullName: 'Pedoman Umum Penulisan Daftar Pustaka Bahasa Indonesia',
    discipline: 'Kurikulum SMP/SMA Bahasa Indonesia (Adaptasi Gaya Selingkung Nasional)',
    orderRule: 'Diurutkan secara alfabetis (A–Z). Jika satu penulis memiliki dua karya di tahun yang sama, tambahkan huruf a, b setelah tahun (2024a, 2024b).',
    authorRule: 'Nama Belakang, Nama Depan. Gelar akademik (Dr., Ir., S.Pd., M.Pd.) dan gelar kebangsawanan TIDAK dicantumkan. Jika lebih dari 3 penulis dapat menggunakan "dkk.".',
    titleRule: 'Judul buku dicetak miring; judul artikel dari jurnal/media cetak diapit tanda petik ganda ("...").',
    inTextRule: 'Menggunakan pola (Nama Belakang, Tahun: Halaman), misalnya: (Pratama, 2024: 15) atau Menurut Pratama (2024: 15).',
    keyCharacteristics: [
      'Kata sambung bahasa Indonesia digunakan sesuai konteks ("dan", "dkk.", "hlm.", "Diakses pada").',
      'Jika nama penulis terdiri atas satu kata (misal: Koentjaraningrat), nama tidak perlu dibalik.',
      'Nama Tionghoa yang sudah menempatkan marga di depan (misal: Tan Malaka) umumnya tidak dibalik.',
    ],
  },
];

export const SOURCE_MATRIX: SourceMatrixItem[] = [
  {
    id: 'book-1',
    sourceType: 'Buku (1 Penulis)',
    description: 'Penulis: Budi Santoso | Tahun: 2023 | Judul: Metode Penelitian Sederhana untuk Remaja | Kota: Bandung | Penerbit: Pustaka Pelajar',
    apa7: {
      formatted: 'Santoso, B. (2023). Metode penelitian sederhana untuk remaja. Pustaka Pelajar.',
      inText: '(Santoso, 2023)',
    },
    mla9: {
      formatted: 'Santoso, Budi. Metode Penelitian Sederhana untuk Remaja. Pustaka Pelajar, 2023.',
      inText: '(Santoso 42)',
    },
    chicago: {
      formatted: 'Santoso, Budi. 2023. Metode Penelitian Sederhana untuk Remaja. Bandung: Pustaka Pelajar.',
      inText: '(Santoso 2023, 42)',
    },
    vancouver: {
      formatted: '1. Santoso B. Metode penelitian sederhana untuk remaja. Bandung: Pustaka Pelajar; 2023.',
      inText: '(1)',
    },
    ieee: {
      formatted: '[1] B. Santoso, Metode Penelitian Sederhana untuk Remaja. Bandung: Pustaka Pelajar, 2023.',
      inText: '[1]',
    },
  },
  {
    id: 'book-2',
    sourceType: 'Buku (2 Penulis)',
    description: 'Penulis: Dewi Lestari & Raka Wijaya | Tahun: 2022 | Judul: Ekologi Perairan Darat | Kota: Jakarta | Penerbit: Bumi Aksara',
    apa7: {
      formatted: 'Lestari, D., & Wijaya, R. (2022). Ekologi perairan darat. Bumi Aksara.',
      inText: '(Lestari & Wijaya, 2022)',
    },
    mla9: {
      formatted: 'Lestari, Dewi, dan Raka Wijaya. Ekologi Perairan Darat. Bumi Aksara, 2022.',
      inText: '(Lestari dan Wijaya 18)',
    },
    chicago: {
      formatted: 'Lestari, Dewi, dan Raka Wijaya. 2022. Ekologi Perairan Darat. Jakarta: Bumi Aksara.',
      inText: '(Lestari dan Wijaya 2022, 18)',
    },
    vancouver: {
      formatted: '2. Lestari D, Wijaya R. Ekologi perairan darat. Jakarta: Bumi Aksara; 2022.',
      inText: '(2)',
    },
    ieee: {
      formatted: '[2] D. Lestari dan R. Wijaya, Ekologi Perairan Darat. Jakarta: Bumi Aksara, 2022.',
      inText: '[2]',
    },
  },
  {
    id: 'journal',
    sourceType: 'Artikel Jurnal Ilmiah (dengan DOI)',
    description: 'Penulis: Siti Rahmawati | Tahun: 2024 | Judul: Pengolahan Sampah Organik Berbasis Maggot | Jurnal: Jurnal Pendidikan IPA Indonesia | Vol. 13(2), hlm. 112–120',
    apa7: {
      formatted:
        'Rahmawati, S. (2024). Pengolahan sampah organik berbasis maggot. Jurnal Pendidikan IPA Indonesia, 13(2), 112–120. https://doi.org/10.15294/jpii.v13i2.45120',
      inText: '(Rahmawati, 2024)',
    },
    mla9: {
      formatted:
        'Rahmawati, Siti. "Pengolahan Sampah Organik Berbasis Maggot." Jurnal Pendidikan IPA Indonesia, vol. 13, no. 2, 2024, hlm. 112–120, https://doi.org/10.15294/jpii.v13i2.45120.',
      inText: '(Rahmawati 114)',
    },
    chicago: {
      formatted:
        'Rahmawati, Siti. 2024. "Pengolahan Sampah Organik Berbasis Maggot." Jurnal Pendidikan IPA Indonesia 13 (2): 112–120. https://doi.org/10.15294/jpii.v13i2.45120.',
      inText: '(Rahmawati 2024, 114)',
    },
    vancouver: {
      formatted:
        '3. Rahmawati S. Pengolahan sampah organik berbasis maggot. J Pendidik IPA Indones. 2024;13(2):112-20. doi:10.15294/jpii.v13i2.45120.',
      inText: '(3)',
    },
    ieee: {
      formatted:
        '[3] S. Rahmawati, "Pengolahan sampah organik berbasis maggot," Jurnal Pendidikan IPA Indonesia, vol. 13, no. 2, hlm. 112–120, 2024, doi: 10.15294/jpii.v13i2.45120.',
      inText: '[3]',
    },
  },
  {
    id: 'website',
    sourceType: 'Artikel Situs Web Resmi',
    description: 'Penulis/Lembaga: Badan Riset dan Inovasi Nasional | Tahun: 2024 | Judul: Potensi Energi Surya di Indonesia | Situs: BRIN | URL: https://brin.go.id/energi-surya',
    apa7: {
      formatted:
        'Badan Riset dan Inovasi Nasional. (2024). Potensi energi surya di Indonesia. BRIN. https://brin.go.id/energi-surya',
      inText: '(Badan Riset dan Inovasi Nasional [BRIN], 2024)',
    },
    mla9: {
      formatted:
        'Badan Riset dan Inovasi Nasional. "Potensi Energi Surya di Indonesia." BRIN, 2024, https://brin.go.id/energi-surya. Diakses 10 Okt. 2024.',
      inText: '(BRIN)',
    },
    chicago: {
      formatted:
        'Badan Riset dan Inovasi Nasional. 2024. "Potensi Energi Surya di Indonesia." BRIN. Diakses 10 Oktober 2024. https://brin.go.id/energi-surya.',
      inText: '(BRIN 2024)',
    },
    vancouver: {
      formatted:
        '4. Badan Riset dan Inovasi Nasional. Potensi energi surya di Indonesia [Internet]. Jakarta: BRIN; 2024 [dikutip 10 Okt 2024]. Tersedia dari: https://brin.go.id/energi-surya',
      inText: '(4)',
    },
    ieee: {
      formatted:
        '[4] Badan Riset dan Inovasi Nasional, "Potensi energi surya di Indonesia," BRIN, 2024. [Daring]. Tersedia: https://brin.go.id/energi-surya.',
      inText: '[4]',
    },
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    category: 'Hakikat & Ciri',
    question: 'Manakah kalimat berikut yang paling memenuhi syarat objektivitas dalam artikel ilmiah?',
    options: [
      'Menurut perasaan saya, tanaman tomat itu tumbuh sangat subur sekali.',
      'Berdasarkan pengamatan selama 14 hari, tinggi tanaman tomat bertambah rata-rata 6,4 cm.',
      'Wah, pupuk kompos buatan kelompok kami ternyata sangat luar biasa hebat.',
      'Kami rasa semua siswa pasti setuju kalau kompos itu bagus untuk lingkungan.',
    ],
    correctIndex: 1,
    explanation:
      'Artikel ilmiah bersifat objektif dan terukur (empiris), yakni menyajikan angka dan bukti nyata tanpa kata ganti pribadi ("saya/kami") atau penilaian emosional.',
  },
  {
    id: 2,
    category: 'Jenis Artikel Ilmiah',
    question:
      'Seorang siswa Kelas IX menulis artikel tentang prinsip kerja panel surya untuk dimuat di majalah dinding sekolah dengan bahasa santai dan analogi sehari-hari. Jenis artikel tersebut adalah...',
    options: [
      'Artikel hasil penelitian eksperimental',
      'Artikel tinjauan pustaka sistematis',
      'Artikel ilmiah populer',
      'Disertasi doktoral',
    ],
    correctIndex: 2,
    explanation:
      'Artikel ilmiah populer menyajikan konsep atau fakta sains yang valid dengan bahasa komunikatif dan struktur fleksibel agar mudah dipahami pembaca umum.',
  },
  {
    id: 3,
    category: 'Struktur IMRAD',
    question: 'Dalam struktur artikel hasil penelitian IMRAD, di bagian manakah peneliti merinci alat, bahan, serta cara pengambilan data?',
    options: [
      'Abstrak',
      'Pendahuluan',
      'Metode Penelitian',
      'Simpulan dan Saran',
    ],
    correctIndex: 2,
    explanation:
      'Metode Penelitian (Methods) berisi rincian alat, bahan, subjek, serta prosedur kerja sehingga penelitian dapat diuji ulang oleh peneliti lain.',
  },
  {
    id: 4,
    category: 'Kaidah EYD V',
    question: 'Penulisan kata baku dan nama ilmiah yang paling tepat menurut EYD Edisi V adalah...',
    options: [
      'Analisa terhadap pertumbuhan tanaman padi (oryza sativa) dilakukan dilaboratorium.',
      'Analisis terhadap pertumbuhan tanaman padi (Oryza sativa) dilakukan di laboratorium.',
      'Analisa terhadap pertumbuhan tanaman Padi (Oryza Sativa) dilakukan di laboratorium.',
      'Analisis terhadap pertumbuhan tanaman padi (oryza sativa) di lakukan di laboratorium.',
    ],
    correctIndex: 1,
    explanation:
      'Kata bakunya adalah "analisis" (bukan analisa). Nama ilmiah ditulis miring dengan huruf pertama genus kapital dan spesies kecil (Oryza sativa). Kata depan "di laboratorium" ditulis terpisah.',
  },
  {
    id: 5,
    category: 'Aturan Daftar Pustaka',
    question:
      'Jika penulis buku bernama lengkap "Prof. Dr. Ahmad Fauzi, M.Pd.", bagaimanakah penulisan nama yang benar pada daftar pustaka gaya APA 7?',
    options: [
      'Prof. Dr. Fauzi, Ahmad, M.Pd.',
      'Fauzi, A.',
      'Ahmad Fauzi, M.Pd.',
      'Fauzi, Ahmad, Dr.',
    ],
    correctIndex: 1,
    explanation:
      'Gelar akademik maupun gelar kehormatan tidak pernah ditulis dalam daftar pustaka. Pada gaya APA 7, nama belakang ditulis lengkap lalu diikuti inisial nama depan (Fauzi, A.).',
  },
  {
    id: 6,
    category: 'Gaya APA 7 vs Chicago',
    question:
      'Perbedaan mencolok antara daftar pustaka buku gaya APA Edisi ke-7 dan Chicago Edisi ke-17 adalah...',
    options: [
      'APA 7 tidak mencantumkan kota terbit penerbit, sedangkan Chicago mencantumkan kota terbit.',
      'APA 7 menggunakan nomor urut [1], sedangkan Chicago menggunakan abjad.',
      'Chicago menyingkat nama depan menjadi inisial, sedangkan APA 7 menulis nama depan lengkap.',
      'APA 7 meletakkan tahun terbit di paling akhir setelah penerbit.',
    ],
    correctIndex: 0,
    explanation:
      'Mulai APA Edisi ke-7, kota terbit dihapus sehingga langsung mencantumkan nama penerbit setelah judul buku, sedangkan Chicago tetap menuliskan "Kota: Penerbit".',
  },
  {
    id: 7,
    category: 'Gaya Vancouver',
    question: 'Bagaimanakah aturan pengurutan daftar pustaka pada gaya Vancouver?',
    options: [
      'Diurutkan secara alfabetis (A–Z) berdasarkan nama belakang penulis pertama.',
      'Diurutkan dari tahun terbit paling baru hingga paling lama.',
      'Diurutkan sesuai nomor urut kemunculan kutipan pertama kali di dalam naskah.',
      'Diurutkan berdasarkan jenis sumber: buku dahulu baru internet.',
    ],
    correctIndex: 2,
    explanation:
      'Vancouver menggunakan sistem numerik: sumber yang pertama kali dikutip di tubuh tulisan mendapat nomor 1, diikuti nomor 2, dan seterusnya.',
  },
  {
    id: 8,
    category: 'Gaya MLA 9',
    question: 'Manakah contoh penulisan kutipan di dalam teks (in-text citation) yang benar menurut aturan MLA 9 untuk buku karangan Budi Santoso halaman 42?',
    options: [
      '(Santoso, 2023, hlm. 42)',
      '(Santoso 42)',
      '(B. Santoso, 42)',
      '[1, hlm. 42]',
    ],
    correctIndex: 1,
    explanation:
      'Gaya MLA menggunakan format Penulis-Halaman tanpa tahun dan tanpa tanda koma di antara nama belakang dan nomor halaman: (Santoso 42).',
  },
];
