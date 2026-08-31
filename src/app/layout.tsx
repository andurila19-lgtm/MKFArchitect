import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, Cinzel } from "next/font/google";
import "./globals.css";
import { studioConfig } from "@/data/studioConfig";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-cinzel",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#08090C",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(studioConfig.seo.siteUrl),
  title: {
    default: studioConfig.seo.title,
    template: `%s | ${studioConfig.name}`,
  },
  description: studioConfig.seo.description,
  keywords: studioConfig.seo.keywords,
  authors: [{ name: studioConfig.name, url: studioConfig.seo.siteUrl }],
  creator: studioConfig.name,
  publisher: studioConfig.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: studioConfig.seo.siteUrl,
    title: studioConfig.seo.title,
    description: studioConfig.seo.description,
    siteName: studioConfig.name,
    images: [
      {
        url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85",
        width: 1600,
        height: 900,
        alt: "MKF Architect — Spaces Designed Around The Way You Live",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: studioConfig.seo.title,
    description: studioConfig.seo.description,
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85",
    ],
  },
  other: {
    "geo.region": "ID-JT",
    "geo.placename": "Klaten",
    "geo.position": `${studioConfig.location.geo.latitude};${studioConfig.location.geo.longitude}`,
    ICBM: `${studioConfig.location.geo.latitude}, ${studioConfig.location.geo.longitude}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Schema.org Structured Data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService", "GeneralContractor"],
    name: studioConfig.name,
    legalName: studioConfig.legalName,
    description: studioConfig.description,
    url: studioConfig.seo.siteUrl,
    telephone: studioConfig.contact.whatsapp,
    email: studioConfig.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Klaten",
      addressLocality: "Klaten",
      addressRegion: "Jawa Tengah",
      postalCode: "57411",
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: studioConfig.location.geo.latitude,
      longitude: studioConfig.location.geo.longitude,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:30",
      closes: "17:00",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: studioConfig.stats.googleRating.toString(),
      reviewCount: studioConfig.stats.googleReviewsCount.toString(),
    },
    areaServed: [
      { "@type": "City", name: "Klaten" },
      { "@type": "City", name: "Surakarta" },
      { "@type": "City", name: "Yogyakarta" },
      { "@type": "AdministrativeArea", name: "Jawa Tengah" },
    ],
    priceRange: "$$$$",
  };

  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${jakarta.variable} ${cinzel.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans bg-studio-canvas text-studio-charcoal antialiased selection:bg-studio-charcoal selection:text-studio-canvas">
        {children}
      </body>
    </html>
  );
}
