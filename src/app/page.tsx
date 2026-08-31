import * as React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { SelectedProjects } from "@/components/sections/SelectedProjects";
import { AboutStudio } from "@/components/sections/AboutStudio";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { DesignProcess } from "@/components/sections/DesignProcess";
import { WhyMKF } from "@/components/sections/WhyMKF";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CTASection } from "@/components/sections/CTASection";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#08090C] text-[#F4F4F6] selection:bg-[#3B82F6] selection:text-white">
      {/* 1. Header Navigation */}
      <Navbar />

      {/* 2. Full-Bleed Suba-Arch Architectural Hero */}
      <HeroSection />

      {/* 3. About MKF Studio */}
      <AboutStudio />

      {/* 4. Selected Works / Portfolio */}
      <SelectedProjects />

      {/* 5. Disciplines & Scope Breakdown */}
      <ServicesSection />

      {/* 6. 5-Phase Methodology Timeline */}
      <DesignProcess />

      {/* 7. Why MKF Advantages */}
      <WhyMKF />

      {/* 8. Client Reviews & 5.0 Google Rating */}
      <TestimonialsSection />

      {/* 9. Call To Action & Direct WhatsApp */}
      <CTASection />

      {/* 10. Studio Footer */}
      <Footer />
    </main>
  );
}
