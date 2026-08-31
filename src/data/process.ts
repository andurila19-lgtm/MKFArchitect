export interface ProcessStep {
  step: string;
  number: string;
  name: string;
  subtitle: string;
  description: string;
  activities: string[];
  keyOutcome: string;
  clientRole: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: "Phase 01",
    number: "01",
    name: "Consultation & Discovery",
    subtitle: "Understanding your lifestyle, site conditions, and vision.",
    description:
      "Tahap awal mendengarkan kebutuhan spesifik Anda: bagaimana Anda dan keluarga beraktivitas di dalam rumah, preferensi material, alokasi anggaran, dan survei langsung kondisi lahan tapak di Klaten atau sekitarnya.",
    activities: [
      "Wawancara kebutuhan ruang dan gaya hidup",
      "Survei lokasi, pengukuran tapak & pengecekan arah mata angin",
      "Penyusunan preliminary design brief & batasan anggaran",
    ],
    keyOutcome: "Design Brief komprehensif & lembar kesepakatan parameter proyek.",
    clientRole: "Menyampaikan aspirasi, referensi inspirasi, dan kebutuhan khusus keluarga.",
  },
  {
    step: "Phase 02",
    number: "02",
    name: "Concept & Spatial Layout",
    subtitle: "Translating lifestyle requirements into 2D layout & 3D forms.",
    description:
      "Kami mengeksplorasi gubahan massa, zonasi privasi, dan alur sirkulasi. Di tahap ini, Anda akan melihat denah arsitektur awal beserta visualisasi 3D konsep gubahan bentuk bangunan.",
    activities: [
      "Perumusan zoning ruang & sirkulasi udara alami",
      "Visualisasi bentuk massa 3D eksterior awal",
      "Sesi presentasi konsep & diskusi revisi pertama",
    ],
    keyOutcome: "Denah skematik teruji & visualisasi konsep massa bangunan yang disetujui.",
    clientRole: "Memberikan masukan terhadap alur ruang dan proporsi denah.",
  },
  {
    step: "Phase 03",
    number: "03",
    name: "Design Development & DED",
    subtitle: "Precision engineering, lighting plans, and detailed drawings.",
    description:
      "Pematangan desain menjadi gambar teknis siap bangun. Seluruh perhitungan struktur, instalasi listrik & pipa air (MEP), spesifikasi material finishing, serta Rencana Anggaran Biaya (RAB) final disusun secara transparan.",
    activities: [
      "Pembuatan Gambar Kerja Teknis (DED Arsitektur, Struktur, MEP)",
      "Penyusunan spesifikasi teknis material (Batu, Kayu, Keramik, Cat)",
      "Penyusunan Rencana Anggaran Biaya (RAB) itemized per pekerjaan",
    ],
    keyOutcome: "Dokumen DED & RAB lengkap siap untuk proses tender atau langsung bangun.",
    clientRole: "Menyetujui pemilihan spesifikasi material akhir dan nilai RAB.",
  },
  {
    step: "Phase 04",
    number: "04",
    name: "Construction & Execution",
    subtitle: "Realizing the architectural vision on-site with disciplined oversight.",
    description:
      "Pelaksanaan konstruksi oleh tim kontraktor MKF. Tim arsitek kami melakukan pengawasan berkala langsung di lapangan untuk memastikan kualitas beton, kerapian nat keramik, hingga instalasi sanitasi sesuai presisi gambar.",
    activities: [
      "Mobilisasi tim tukang terampil & pengadaan material terpilih",
      "Pelaksanaan pekerjaan struktur, dinding, atap, dan finishing",
      "Laporan progres berkala mingguan (foto, video, kurva S)",
    ],
    keyOutcome: "Bangunan fisik berdiri kokoh dengan standar kualitas arsitektural.",
    clientRole: "Menerima update mingguan dan menghadiri kunjungan milestone utama.",
  },
  {
    step: "Phase 05",
    number: "05",
    name: "Completion & Handover",
    subtitle: "Defect inspection, deep cleaning, and project handover.",
    description:
      "Proses finalisasi meliputi inspeksi bersama (joint inspection/checklist defect), pengujian seluruh fungsi kelistrikan & instalasi air, pembersihan menyeluruh, serta serah terima kunci beserta garansi pemeliharaan.",
    activities: [
      "Walkthrough inspeksi detail bersama pemilik",
      "Penyelesaian checklist minor & deep cleaning",
      "Penyerahan Berita Acara Serah Terima (BAST), kunci, & kartu garansi",
    ],
    keyOutcome: "Hunian impian siap huni dengan rasa tenang dan jaminan purna-jual.",
    clientRole: "Menikmati ruang baru yang dirancang khusus untuk kenyamanan Anda.",
  },
];
