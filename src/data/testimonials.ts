export interface Testimonial {
  id: string;
  name: string;
  role: string;
  projectType: string;
  location: string;
  rating: number;
  date: string;
  quote: string;
  highlight: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "review-1",
    name: "Klien Hunian Residensial",
    role: "Google Reviewer",
    projectType: "Pembangunan Rumah Tinggal",
    location: "Klaten",
    rating: 5,
    date: "Google Maps Review",
    highlight: "Sirkulasi udara dan pencahayaan alaminya sangat sejuk dan nyaman.",
    quote:
      "Perancangan denah dan orientasi ruang sangat matang. Rumah terasa sejuk dengan pencahayaan alami yang optimal. Pengawasan pelaksanaan di lapangan juga rapi dan komunikatif.",
  },
  {
    id: "review-2",
    name: "Pemilik Properti & Usaha",
    role: "Google Reviewer",
    projectType: "Desain Interior & Arsitektur",
    location: "Solo Raya",
    rating: 5,
    date: "Google Maps Review",
    highlight: "Integrasi desain dan eksekusi fisik sangat menghemat waktu & tenaga.",
    quote:
      "Keunggulan utama adalah koordinasi satu pintu antara perencanaan desain dan pelaksanaan di lapangan. Transparansi estimasi dan ketepatan realisasi visual sangat memuaskan.",
  },
  {
    id: "review-3",
    name: "Klien Komersial & F&B",
    role: "Google Reviewer",
    projectType: "Ruang Komersial / Cafe",
    location: "Jawa Tengah",
    rating: 5,
    date: "Google Maps Review",
    highlight: "Karakter material dan estetika ruang menarik perhatian pengunjung.",
    quote:
      "Kombinasi material alami dan penataan cahaya berhasil menciptakan atmosfer ruang yang berkarakter. Tim sangat responsif terhadap masukan operasional usaha.",
  },
  {
    id: "review-4",
    name: "Klien Renovasi & Penataan Ulang",
    role: "Google Reviewer",
    projectType: "Renovasi Bangunan Eksisting",
    location: "Klaten",
    rating: 5,
    date: "Google Maps Review",
    highlight: "Transformasi ruang yang fungsional dan estetis sesuai anggaran.",
    quote:
      "Analisis awal struktur dan penataan ulang tata ruang lama sangat membantu efisiensi. Hasil renovasi terasa modern, terang, dan jauh lebih nyaman dihuni.",
  },
];
