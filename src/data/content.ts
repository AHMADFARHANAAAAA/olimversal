/**
 * All landing-page copy and dummy data live here so sections stay
 * presentational and content is easy to edit in one place.
 */

export type Stat = { value: string; label: string };

export const heroStats: Stat[] = [
  { value: "10.000+", label: "Siswa Terlatih" },
  { value: "500+", label: "Medali Diraih" },
  { value: "50+", label: "Mentor Juara" },
  { value: "34", label: "Provinsi" },
];

export const timeline = [
  {
    year: "2019",
    title: "Awal Mula",
    desc: "Olimversal lahir dari komunitas alumni olimpiade untuk membimbing adik-adik kelas.",
  },
  {
    year: "2021",
    title: "Platform Online",
    desc: "Meluncurkan kelas daring interaktif dengan rekaman dan bank soal adaptif.",
  },
  {
    year: "2023",
    title: "Skala Nasional",
    desc: "Menjangkau siswa dari 34 provinsi dengan program intensif menuju OSN.",
  },
  {
    year: "2026",
    title: "Standar Internasional",
    desc: "Kurikulum selaras kompetisi internasional (IMO, IPhO, IOI, dan lainnya).",
  },
];

export type FieldTone = "clay" | "sage" | "ochre";

export type OlympiadField = {
  name: string;
  icon: string; // lucide icon name
  desc: string;
  tone: FieldTone;
};

export const fields: OlympiadField[] = [
  {
    name: "Matematika",
    icon: "Sigma",
    desc: "Aljabar, kombinatorik, geometri, dan teori bilangan tingkat olimpiade.",
    tone: "clay",
  },
  {
    name: "Fisika",
    icon: "Atom",
    desc: "Mekanika, elektromagnetisme, termodinamika, dan fisika modern.",
    tone: "sage",
  },
  {
    name: "Kimia",
    icon: "FlaskConical",
    desc: "Kimia fisik, anorganik, organik, dan analitik beserta praktikum.",
    tone: "ochre",
  },
  {
    name: "Biologi",
    icon: "Dna",
    desc: "Biologi sel, genetika, ekologi, anatomi, dan fisiologi.",
    tone: "sage",
  },
  {
    name: "Informatika",
    icon: "Binary",
    desc: "Algoritma, struktur data, dan pemecahan masalah kompetitif.",
    tone: "clay",
  },
  {
    name: "Astronomi",
    icon: "Telescope",
    desc: "Astrofisika, mekanika benda langit, dan observasi praktik.",
    tone: "ochre",
  },
  {
    name: "Kebumian",
    icon: "Globe",
    desc: "Geologi, meteorologi, oseanografi, dan astronomi kebumian.",
    tone: "sage",
  },
  {
    name: "Ekonomi",
    icon: "ChartLine",
    desc: "Mikroekonomi, makroekonomi, dan analisis kuantitatif.",
    tone: "clay",
  },
];

export type Program = {
  name: string;
  price: string;
  period: string;
  description: string;
  duration: string;
  schedule: string;
  features: string[];
  featured?: boolean;
  cta: string;
};

export const programs: Program[] = [
  {
    name: "Kelas Basic",
    price: "Rp299rb",
    period: "/bulan",
    description: "Fondasi kuat untuk memulai perjalanan olimpiade.",
    duration: "3 bulan",
    schedule: "2x / minggu",
    features: [
      "Materi dasar terstruktur",
      "Bank soal 1.000+",
      "Rekaman kelas",
      "Forum diskusi komunitas",
    ],
    cta: "Pilih Basic",
  },
  {
    name: "Kelas Intensive",
    price: "Rp699rb",
    period: "/bulan",
    description: "Persiapan serius menuju seleksi tingkat provinsi & nasional.",
    duration: "6 bulan",
    schedule: "3x / minggu",
    features: [
      "Semua fitur Basic",
      "Pembahasan soal OSN/KSN",
      "Try out berkala + ranking",
      "Grup mentoring kecil",
      "Konsultasi mentor",
    ],
    featured: true,
    cta: "Pilih Intensive",
  },
  {
    name: "Kelas Elite Camp",
    price: "Rp1,9jt",
    period: "/batch",
    description: "Karantina intensif menuju medali nasional.",
    duration: "2 minggu",
    schedule: "Harian (camp)",
    features: [
      "Pembinaan tatap muka intensif",
      "Simulasi kompetisi penuh",
      "Mentor peraih medali",
      "Materi tingkat lanjut",
    ],
    cta: "Pilih Elite Camp",
  },
  {
    name: "Private Mentoring",
    price: "Rp250rb",
    period: "/sesi",
    description: "Bimbingan 1-on-1 sesuai kebutuhan personal.",
    duration: "Fleksibel",
    schedule: "Sesuai janji",
    features: [
      "Sesi 1-on-1 dengan mentor",
      "Rencana belajar personal",
      "Analisis kelemahan mendalam",
      "Jadwal fleksibel",
    ],
    cta: "Pilih Private",
  },
];

export type Mentor = {
  name: string;
  field: string;
  achievement: string;
  university: string;
  initials: string;
  tone: FieldTone;
};

export const mentors: Mentor[] = [
  {
    name: "Dr. Arya Pratama",
    field: "Matematika",
    achievement: "Medali Emas IMO",
    university: "Alumni ITB",
    initials: "AP",
    tone: "clay",
  },
  {
    name: "Nadia Salsabila",
    field: "Fisika",
    achievement: "Medali Perak IPhO",
    university: "Alumni UI",
    initials: "NS",
    tone: "sage",
  },
  {
    name: "Bayu Setiawan",
    field: "Informatika",
    achievement: "Finalis IOI",
    university: "Alumni UGM",
    initials: "BS",
    tone: "ochre",
  },
  {
    name: "Citra Maheswari",
    field: "Kimia",
    achievement: "Medali Emas OSN",
    university: "Alumni ITB",
    initials: "CM",
    tone: "clay",
  },
  {
    name: "Reza Aditya",
    field: "Biologi",
    achievement: "Medali Perunggu IBO",
    university: "Alumni UI",
    initials: "RA",
    tone: "sage",
  },
  {
    name: "Laras Wulandari",
    field: "Astronomi",
    achievement: "Medali Emas OSN",
    university: "Alumni UGM",
    initials: "LW",
    tone: "ochre",
  },
];

export type Achievement = { value: number; suffix: string; label: string };

export const achievements: Achievement[] = [
  { value: 500, suffix: "+", label: "Medali Nasional" },
  { value: 48, suffix: "", label: "Medali Internasional" },
  { value: 95, suffix: "%", label: "Lolos Seleksi Provinsi" },
  { value: 300, suffix: "+", label: "Diterima PTN Favorit" },
];

export type Testimonial = {
  quote: string;
  name: string;
  school: string;
  result: string;
  initials: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Metode belajar di Olimversal bikin konsep yang dulu rumit jadi masuk akal. Saya akhirnya meraih medali emas OSN Matematika!",
    name: "Dimas Anggara",
    school: "SMAN 8 Jakarta",
    result: "Emas OSN Matematika",
    initials: "DA",
  },
  {
    quote:
      "Mentornya benar-benar peraih medali, jadi tahu persis strategi menghadapi soal sulit. Sangat terbantu.",
    name: "Salsa Ramadhani",
    school: "SMA Taruna Nusantara",
    result: "Perak OSN Fisika",
    initials: "SR",
  },
  {
    quote:
      "Try out dan ranking-nya memacu semangat. Bank soalnya lengkap dan pembahasannya jelas banget.",
    name: "Kevin Wijaya",
    school: "SMAK Penabur",
    result: "Finalis OSN Informatika",
    initials: "KW",
  },
  {
    quote:
      "Kelas online-nya fleksibel, rekaman bisa diulang kapan saja. Cocok buat saya yang sekolahnya padat.",
    name: "Aisyah Putri",
    school: "MAN Insan Cendekia",
    result: "Perunggu OSN Kimia",
    initials: "AP",
  },
  {
    quote:
      "Elite Camp-nya luar biasa intensif. Dua minggu yang mengubah cara saya berpikir menyelesaikan soal.",
    name: "Fadhil Rahman",
    school: "SMAN 1 Yogyakarta",
    result: "Emas OSN Astronomi",
    initials: "FR",
  },
];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "Bagaimana sistem pembelajaran di Olimversal?",
    a: "Pembelajaran dilakukan secara daring melalui kelas live interaktif, didukung bank soal adaptif, pembahasan video, dan forum diskusi. Setiap materi dirancang bertahap dari dasar hingga tingkat olimpiade.",
  },
  {
    q: "Bagaimana jadwal kelasnya?",
    a: "Jadwal bervariasi tergantung program: Basic 2x/minggu, Intensive 3x/minggu, dan Elite Camp harian selama karantina. Semua sesi memiliki rekaman sehingga bisa diakses ulang.",
  },
  {
    q: "Apakah ada sertifikat?",
    a: "Ya. Setiap siswa yang menyelesaikan program mendapatkan e-sertifikat resmi dari Olimversal yang dapat digunakan sebagai portofolio prestasi.",
  },
  {
    q: "Apakah kelas direkam?",
    a: "Seluruh kelas direkam dan tersedia di dashboard siswa. Kamu bisa mengulang materi kapan saja selama masa keanggotaan aktif.",
  },
  {
    q: "Berapa biayanya?",
    a: "Biaya mulai dari Rp299rb/bulan untuk Kelas Basic. Tersedia pula paket Intensive, Elite Camp, dan Private Mentoring. Lihat bagian Program Unggulan untuk detail lengkap.",
  },
  {
    q: "Bisakah berkonsultasi dengan mentor?",
    a: "Tentu. Program Intensive ke atas menyediakan sesi konsultasi mentor, dan Private Mentoring memberikan bimbingan 1-on-1 penuh sesuai kebutuhanmu.",
  },
];
