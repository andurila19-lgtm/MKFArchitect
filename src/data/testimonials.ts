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
    name: "dr. Hendra Pratama & Keluarga",
    role: "Homeowner",
    projectType: "New Residential Build (540 m²)",
    location: "Klaten",
    rating: 5,
    date: "Google Review · 2024",
    highlight: "Sirkulasi udara dan pencahayaan alaminya luar biasa sejuk.",
    quote:
      "Kami sangat mengapresiasi pendekatan MKF Architect yang mendengarkan detail rutinitas keluarga kami. Rumah terasa sangat sejuk meski tanpa AC di siang hari karena courtyard dan ventilasi silangnya benar-benar dihitung dengan matang. Pengawasan konstruksi mereka juga sangat rapi.",
  },
  {
    id: "review-2",
    name: "Arya Wicaksono",
    role: "Property Owner & Entrepreneur",
    projectType: "Full Villa Renovation & Interior",
    location: "Solo Raya",
    rating: 5,
    date: "Google Review · 2024",
    highlight: "Satu tim dari desain sampai fisik bangun, sangat hemat waktu & minim stres.",
    quote:
      "Keunggulan utama MKF adalah integrasi arsitek dan kontraktornya. Tidak ada saling lempar tanggung jawab antara gambar dan tukang di lapangan. RAB yang diajukan transparan dan jadwal penyelesaian tepat waktu. Hasil jadinya persis seperti render 3D.",
  },
  {
    id: "review-3",
    name: "Siti Rahmawati, S.T.",
    role: "Commercial Client",
    projectType: "Artisan Roastery & Cafe",
    location: "Yogyakarta",
    rating: 5,
    date: "Google Review · 2023",
    highlight: "Karakter material dan estetika ruang berhasil menarik banyak pengunjung.",
    quote:
      "Banyak pelanggan kami yang memuji suasana dan pencahayaan interior cafe. Tim MKF mampu mengeksekusi perpaduan terakota dan semen ekspos dengan sangat elegan. Komunikasi selama fase pengerjaan sangat responsif dan solutif.",
  },
  {
    id: "review-4",
    name: "Bambang Sudiro",
    role: "Homeowner",
    projectType: "Adaptive Heritage Residence",
    location: "Klaten",
    rating: 5,
    date: "Google Review · 2023",
    highlight: "Rumah tua keluarga berhasil disulap modern tanpa kehilangan memori aslinya.",
    quote:
      "Renovasi rumah lama biasanya penuh kejutan, tapi tim MKF melakukan audit struktur secara cermat di awal sehingga tidak ada biaya tak terduga. Kami sangat puas dengan kerapian kayu jati dan detail sambungan batunya.",
  },
];
