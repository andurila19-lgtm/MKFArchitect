export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  idealFor: string;
  durationEstimate: string;
  image: string;
}

export const services: ServiceItem[] = [
  {
    id: "architecture",
    number: "01",
    title: "Architecture Design",
    tagline: "Form, light, and climate-responsive spatial masterworks.",
    description:
      "Perancangan arsitektur komprehensif mulai dari analisis tapak, zonasi spasial, studi orientasi matahari dan angin, hingga visualisasi 3D fotorealistik dan Gambar Kerja Teknis (DED) berstandar konstruksi tinggi.",
    deliverables: [
      "Konsep Desain & Denah Tata Ruang 2D/3D",
      "3D Photorealistic Exterior & Interior Visuals",
      "Detailed Engineering Drawing (DED Arsitektur & Struktur)",
      "Rencana Anggaran Biaya (RAB) Rinci & Transparan",
      "Konsultasi Pengurusan IMB / PBG",
    ],
    idealFor: "Pembangunan rumah baru, villa privat, bangunan komersial, & boutique offices.",
    durationEstimate: "4 – 8 Minggu (tergantung skala proyek)",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "interior-design",
    number: "02",
    title: "Interior Architecture",
    tagline: "Tactile materiality, bespoke millwork, and nuanced illumination.",
    description:
      "Pengembangan desain interior terpadu yang memadukan ergonomi, material alami berkualitas, dan tata cahaya berlapis (ambient, task, accent) untuk menciptakan atmosfer ruang yang hangat dan personal.",
    deliverables: [
      "Moodboard Konsep & Palet Material",
      "Layout Furniture & Rencana Pola Lantai/Plafon",
      "Detail Gambar Kerja Custom Furniture (Cabinetry & Millwork)",
      "Rencana Titik Lampu & Spesifikasi Armatur",
      "Daftar Pengadaan Furniture, Sanitary, & Aksesoris",
    ],
    idealFor: "Hunian residensial, apartemen mewah, cafe/restoran, ruang kerja eksekutif.",
    durationEstimate: "3 – 6 Minggu",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "renovation",
    number: "03",
    title: "Adaptive Renovation",
    tagline: "Transforming existing structures into modern functional sanctuaries.",
    description:
      "Layanan revitalisasi dan rekonstruksi bangunan eksisting. Kami melakukan audit struktural terlebih dahulu untuk memaksimalkan potensi ruang lama, efisiensi anggaran, dan memperbarui estetika fasad serta interior.",
    deliverables: [
      "Audit Kekuatan Struktur & Saluran MEP Eksisting",
      "Desain Perubahan Tata Ruang & Fasad Baru",
      "Strategi Perkuatan Struktur (Baja/Beton)",
      "RAB Renovasi Bertahap / Sekaligus",
      "Supervisi Pelaksanaan Lapangan",
    ],
    idealFor: "Rumah warisan keluarga, bangunan lama yang ingin di-upgrade, ruko konversi hunian.",
    durationEstimate: "2 – 4 Minggu (perencanaan)",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "construction",
    number: "04",
    title: "Turnkey Construction",
    tagline: "Contractor execution with architectural precision and material integrity.",
    description:
      "Pelaksanaan konstruksi terpadu dengan standar pengawasan langsung oleh tim arsitek MKF. Memastikan setiap detail pada gambar DED terwujud secara presisi tanpa kompromi kualitas bahan dan batas waktu.",
    deliverables: [
      "Pelaksanaan Fisik Struktur, Arsitektur, MEP",
      "Laporan Progres Mingguan & Kurva S",
      "Quality Control Material di Lapangan",
      "Dukungan Masa Pemeliharaan Pasca Serah Terima",
      "Berita Acara Serah Terima (BAST) & As-Built Drawings",
    ],
    idealFor: "Klien yang menginginkan hasil 'One-Stop' tanpa repot mengkoordinasikan arsitek & tukang secara terpisah.",
    durationEstimate: "4 – 12 Bulan (sesuai luasan & kompleksitas)",
    image: "https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "consultation",
    number: "05",
    title: "Project & Site Consultation",
    tagline: "Clarity on feasibility, budget allocation, and spatial potential.",
    description:
      "Sesi konsultasi intensif untuk calon pemilik properti sebelum memulai proyek. Kami membantu menganalisis kontur tanah, regulasi sempadan/PBG, kelayakan anggaran, dan menentukan arah gaya desain yang paling efisien.",
    deliverables: [
      "Sesi Diskusi Komprehensif (Online / On-Site di Klaten & Sekitarnya)",
      "Analisis Kelayakan Tapak & Orientasi Lahan",
      "Estimasi Kasar Budget Pembangunan (Cost Projection)",
      "Ringkasan Rekomendasi Spasial (Design Brief Summary)",
    ],
    idealFor: "Pemilik lahan baru, calon pembeli rumah, atau investor yang butuh validasi profesional.",
    durationEstimate: "1 – 3 Hari Sesi Konsultasi",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
  },
];
