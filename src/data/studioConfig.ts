export interface StudioConfig {
  name: string;
  legalName: string;
  tagline: string;
  disciplines: string[];
  disciplinesFormatted: string;
  description: string;
  location: {
    city: string;
    region: string;
    province: string;
    country: string;
    formattedAddress: string;
    geo: {
      latitude: number;
      longitude: number;
    };
  };
  contact: {
    whatsapp: string;
    whatsappFormatted: string;
    email: string;
    instagram: string;
    instagramHandle: string;
    workingHours: string;
  };
  stats: {
    googleRating: number;
    googleReviewsCount: number;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
    siteUrl: string;
  };
}

export const studioConfig: StudioConfig = {
  name: "MKF ARCHITECT",
  legalName: "MKF Architect · Architect, Interior Designer, Construction & Developer",
  tagline: "Designing Spaces That Last.",
  disciplines: ["Architect", "Interior Designer", "Construction", "Developer"],
  disciplinesFormatted: "ARCHITECT · INTERIOR DESIGNER · CONSTRUCTION · DEVELOPER",
  description:
    "MKF Architect adalah biro arsitektur, interior designer, konstruksi, dan developer properti terpadu berbasis di Klaten, Jawa Tengah. Kami menggabungkan eksplorasi spasial yang matang, kehangatan materialitas, dan ketepatan konstruksi serta pengembangan kawasan untuk menghasilkan hunian, ruang komersial, dan masterplan bernilai investasi tinggi.",
  location: {
    city: "Klaten",
    region: "Klaten & Solo Raya",
    province: "Jawa Tengah",
    country: "Indonesia",
    formattedAddress: "Klaten, Jawa Tengah 57411, Indonesia",
    geo: {
      latitude: -7.703276,
      longitude: 110.604172,
    },
  },
  contact: {
    whatsapp: "+6281234567890", // Easily customizable
    whatsappFormatted: "+62 812-3456-7890",
    email: "inquiry@mkfarchitect.com",
    instagram: "https://instagram.com/mkfarchitect",
    instagramHandle: "@mkfarchitect",
    workingHours: "Senin – Sabtu, 08:30 – 17:00 WIB",
  },
  stats: {
    googleRating: 5.0,
    googleReviewsCount: 125,
  },
  seo: {
    title: "MKF Architect — Architect · Interior Designer · Construction · Developer | Klaten",
    description:
      "MKF Architect: Biro Architect, Interior Designer, Construction, dan Developer properti terpadu di Klaten, Jawa Tengah. Solusi lengkap dari konsep tapak hingga pembangunan fisik berstandar tinggi.",
    keywords: [
      "arsitek klaten",
      "interior designer klaten",
      "kontraktor klaten",
      "construction klaten",
      "developer klaten",
      "property developer klaten",
      "arsitek solo",
      "arsitek jogja",
      "arsitek jawa tengah",
      "mkf architect",
    ],
    siteUrl: "https://mkfarchitect.com",
  },
};
