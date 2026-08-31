export type ProjectCategory =
  | "All"
  | "Residential Architecture"
  | "Interior Design"
  | "Renovation"
  | "Commercial"
  | "Custom Projects";

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: "Residential Architecture" | "Interior Design" | "Renovation" | "Commercial" | "Custom Projects";
  location: string;
  year: string;
  area: string;
  scope: string[];
  heroImage: string;
  gallery: string[];
  overview: string;
  architecturalConcept: string;
  materials: string[];
  features: string[];
  featured?: boolean;
}

export const projectCategories: ProjectCategory[] = [
  "All",
  "Residential Architecture",
  "Interior Design",
  "Renovation",
  "Commercial",
  "Custom Projects",
];

export const projects: Project[] = [
  {
    id: "travertine-courtyard-residence",
    title: "Travertine Courtyard Residence",
    tagline: "Tropical sanctuary embracing internal lightwells and natural breezes.",
    category: "Residential Architecture",
    location: "Klaten, Jawa Tengah",
    year: "2024",
    area: "540 m²",
    scope: ["Masterplan", "Architecture", "Interior Design", "Turnkey Construction"],
    heroImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=85",
    ],
    overview:
      "Terletak di kawasan asri Klaten, hunian ini dirancang sebagai oasis privat yang memadukan batu travertine lokal dengan kayu jati solid. Layout denah berpusat pada inner courtyard hijau untuk memastikan sirkulasi silang optimal pada iklim tropis.",
    architecturalConcept:
      "Pendekatan spasial berakar pada hierarki ruang Jawa modern yang diterjemahkan ke dalam massa geometris minimalis. Void bertingkat ganda dan cantilever kanopi beton melindungi interior dari radiasi panas langsung sambil membingkai panorama langit senja.",
    materials: [
      "Honed Travertine Cladding",
      "Reclaimed Solid Teak Wood",
      "Textured Lime Plaster",
      "Acoustic Frameless Glazing",
    ],
    features: [
      "Central reflecting pool & tropical microclimate garden",
      "Passive solar shading overhangs & cross ventilation",
      "Integrated architectural ambient lighting",
      "Custom monolithic terrazzo kitchen island",
    ],
    featured: true,
  },
  {
    id: "surakarta-pavilion-interior",
    title: "Surakarta Pavilion Residence",
    tagline: "Harmonizing tactile minimalism with bespoke architectural millwork.",
    category: "Interior Design",
    location: "Solo, Jawa Tengah",
    year: "2024",
    area: "380 m²",
    scope: ["Interior Architecture", "Bespoke Millwork", "Lighting & Styling"],
    heroImage: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1600&q=85",
    ],
    overview:
      "Proyek interior terpadu yang membebaskan ruang dari sekat konvensional. Dinding partisi digantikan oleh lemari tanam kayu oak berkisi, menciptakan transisi ruang yang mengalir luwes dan berkesan luas tak terbatas.",
    architecturalConcept:
      "Palet material dirancang monokromatik dengan gradasi hangat: dinding cat kapur mineral, lantai mikro-semen abu-abu hangat, dan pencahayaan aksen tersembunyi yang menonjolkan tekstur alami material di setiap sudut.",
    materials: [
      "Smoked Oak Veneer & Solid Accents",
      "Seamless Microcement Flooring",
      "Curved Venetian Stucco",
      "Brushed Brass Hardware",
    ],
    features: [
      "Hidden architectural doors with magnetic silent latches",
      "Custom cantilevered vanity in honed quartzite",
      "Tunable warm white mood lighting system (2700K–3000K)",
      "Integrated acoustic fabric panels in media lounge",
    ],
    featured: true,
  },
  {
    id: "kaliurang-slope-modern-villa",
    title: "The Sloped Modern Villa",
    tagline: "Sculptural residential cantilever perched against the southern horizon.",
    category: "Residential Architecture",
    location: "Sleman, DI Yogyakarta",
    year: "2023",
    area: "620 m²",
    scope: ["Topographical Architecture", "Structural Engineering", "Build Management"],
    heroImage: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=85",
    ],
    overview:
      "Hunian bertingkat tiga yang merespons kontur lereng alami. Struktur cantilever baja dan beton ekspos menciptakan ilusi massa bangunan melayang di atas lanskap tropis yang rimbun.",
    architecturalConcept:
      "Orientasi massa bangunan diarahkan menjauhi radiasi barat langsung sembari memaksimalkan bukaan kaca ke arah lembah hijau. Sirkulasi vertikal dirancang berupa tangga baja melayang diapit dinding kaca transparan penuh.",
    materials: [
      "Architectural Board-formed Concrete",
      "Matte Black Structural Steel",
      "Thermally-treated Merbau Timber",
      "Solar Control Double Glazing",
    ],
    features: [
      "12-meter cantilever infinity terrace",
      "Rainwater catchment for landscape irrigation",
      "High-performance thermal acoustic envelope",
      "Sunken outdoor conversation firepit & lounge",
    ],
    featured: true,
  },
  {
    id: "merbabu-heritage-renovation",
    title: "Merbabu Heritage Adaptive Renovation",
    tagline: "Breathing new life into a mid-century structure through spatial refinement.",
    category: "Renovation",
    location: "Klaten, Jawa Tengah",
    year: "2023",
    area: "420 m²",
    scope: ["Structural Retrofitting", "Facade Re-design", "Full Interior Transformation"],
    heroImage: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1600&q=85",
    ],
    overview:
      "Transformasi total bangunan hunian tahun 1980-an yang gelap dan terkotak-kotak menjadi hunian kontemporer bernuansa lapang dengan pencahayaan alami melimpah dan integrasi lanskap taman kering.",
    architecturalConcept:
      "Pembongkaran dinding struktural non-esensial diganti dengan balok I-beam baja ekspos. Bukaan jendela diperbesar hingga setinggi plafon, menciptakan dialog visual langsung antara ruang keluarga dan courtyard belakang.",
    materials: [
      "Exposed Steel Beams with Rust-Proofing",
      "Polished Terrazzo Aggregates",
      "Handmade Ceramic Subway Tiles",
      "Restored Teak Rafters",
    ],
    features: [
      "Preserved vintage teak roof structure with modern insulation",
      "Skylight corridors providing natural illumination all day",
      "Modernized open-concept chef's dry kitchen",
      "Custom pivot glass entrance door (2.8m height)",
    ],
    featured: false,
  },
  {
    id: "artisan-roastery-commercial",
    title: "Atelier & Roastery Space",
    tagline: "An austere yet inviting commercial hospitality venue honoring raw textures.",
    category: "Commercial",
    location: "Yogyakarta",
    year: "2024",
    area: "310 m²",
    scope: ["Commercial Architecture", "Interior Bar Design", "MEP Planning & Build"],
    heroImage: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=1600&q=85",
    ],
    overview:
      "Ruang komersial artisan coffee roastery & cafe yang mengedepankan pengalaman multisensori. Bar kopi monolitik cor semen menjadi titik gravitasi utama yang dikelilingi tata duduk berjenjang yang hangat.",
    architecturalConcept:
      "Perpaduan industrial yang presisi dengan kehangatan material nusantara. Penggunaan bata terakota ekspos bersusun unik memberikan ventilasi alami dan bayangan matahari yang dramatis di sore hari.",
    materials: [
      "Custom Terracotta Screen Bricks (Roster)",
      "Cast Concrete Bar Counter",
      "Black Anodized Aluminum Systems",
      "Solid Bengkirai Outdoor Decking",
    ],
    features: [
      "Acoustically tuned coffee brewing theatre bar",
      "Permeable facade allowing natural tropical air movement",
      "Minimalist waste-free MEP service integration",
      "Custom modular loose furniture designed in-house",
    ],
    featured: false,
  },
  {
    id: "minimalist-wellness-sanctuary",
    title: "The Monolith Meditation Studio",
    tagline: "A meditative pavilion crafted with honest stone and filtered skylights.",
    category: "Custom Projects",
    location: "Klaten, Jawa Tengah",
    year: "2023",
    area: "190 m²",
    scope: ["Custom Architecture", "Interior Ambience", "Acoustic Engineering"],
    heroImage: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85",
    ],
    overview:
      "Paviliun privat untuk relaksasi dan meditasi keluarga. Struktur kubik yang tenang di tengah taman tropis, memanfaatkan permainan cahaya matahari yang masuk melalui celah kanopi monolitik.",
    architecturalConcept:
      "Mengadopsi konsep ketenangan 'Zen' dengan materialitas tanah Jawa: batu candi hitam, dinding tanah liat bertekstur, dan aroma kayu cendana pada panel interior.",
    materials: [
      "Local Andesite (Batu Candi) Stone Slabs",
      "Natural Woven Bamboo Acoustic Ceiling",
      "Earthy Clay Plaster",
      "Water Ripple Stainless Steel Accent",
    ],
    features: [
      "Silent water wall with continuous gentle stream sound",
      "Concealed thermal insulation keeping interior naturally cool (24°C)",
      "Tatami-inspired timber platform with hidden storage",
      "Zero-threshold seamless glass sliding panels",
    ],
    featured: false,
  },
];
