"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, MapPin, Star, Building2, ShieldCheck, Award } from "lucide-react";
import { studioConfig } from "@/data/studioConfig";

export function HeroSection() {
  const [activeSlide, setActiveSlide] = React.useState(0);

  const heroSlides = [
    {
      title: "The Omah Pavilion",
      subtitle: "Tropical Modern Residence",
      location: "Klaten, Jawa Tengah",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2400&q=90",
    },
    {
      title: "Surakarta Contemporary Villa",
      subtitle: "Bespoke Architecture & Interior",
      location: "Solo, Jawa Tengah",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2400&q=90",
    },
    {
      title: "Kaliurang Sloped Residence",
      subtitle: "Cantilevered Structural Masterpiece",
      location: "Sleman, DI Yogyakarta",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2400&q=90",
    },
  ];

  React.useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-between bg-[#08090C] text-white overflow-hidden">
      {/* 100% Full-Bleed Architectural Slider Visual (Suba-Arch Style) */}
      <div className="absolute inset-0 z-0">
        {heroSlides.map((slide, idx) => (
          <div
            key={slide.title}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              activeSlide === idx ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover object-center brightness-[0.55] contrast-[1.08]"
            />
          </div>
        ))}

        {/* Cinematic Multi-Layer Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#08090C] via-[#08090C]/30 to-[#08090C]/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08090C]/80 via-transparent to-transparent" />
      </div>

      {/* Top Spacer for Fixed Nav */}
      <div className="h-28 sm:h-32" />

      {/* Main Architectural Hero Centerpiece */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full py-8 sm:py-16">
        <div className="max-w-3xl space-y-6">
          {/* Studio Discipline Monograph Kicker */}
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#3B82F6]" />
            <span className="text-[11px] font-mono tracking-[0.25em] uppercase text-stone-300 font-semibold">
              MKF ARCHITECT · KLATEN &amp; SOLO RAYA
            </span>
          </div>

          {/* Monumental Headline */}
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-white leading-[1.08]">
            Designing Spaces{" "}
            <span className="italic font-serif text-[#60A5FA] block sm:inline">
              That Last.
            </span>
          </h1>

          {/* Subtext */}
          <p className="text-sm sm:text-base md:text-lg text-stone-300 font-light leading-relaxed max-w-2xl">
            Studio perancangan arsitektur tropis, interior berkarakter, dan
            pelaksanaan konstruksi berstandar tinggi di Jawa Tengah. Menghadirkan
            ruang yang abadi, fungsional, dan bernilai investasi tinggi.
          </p>

          {/* Action CTAs (Suba-Arch Refined Architectural Buttons) */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-4">
            <Link
              href="/contact"
              className="px-8 py-4 bg-white text-stone-950 hover:bg-stone-200 text-xs font-mono uppercase tracking-[0.2em] font-semibold transition-all duration-300 flex items-center gap-2.5 shadow-lg"
            >
              <span>Konsultasikan Proyek</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <Link
              href="/projects"
              className="px-8 py-4 border border-white/30 hover:border-white text-white hover:bg-white/10 text-xs font-mono uppercase tracking-[0.2em] transition-all flex items-center gap-2"
            >
              <span>Lihat Semua Portofolio</span>
              <span>↓</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Suba-Arch 3-Column Stats & Slide Indicator Strip */}
      <div className="relative z-10 border-t border-white/15 bg-black/60 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8 items-center">
            {/* Stat 1: Authentic Google Reviews */}
            <div className="border-l border-white/20 pl-4 space-y-0.5">
              <div className="flex items-center gap-1.5 text-[#60A5FA]">
                <span className="font-serif text-2xl sm:text-3xl text-white font-light">
                  125+
                </span>
                <Star className="w-4 h-4 fill-[#60A5FA]" />
              </div>
              <span className="text-[11px] font-mono text-stone-400 uppercase tracking-wider block">
                Google Reviews (5.0 ★)
              </span>
            </div>

            {/* Stat 2: Integrated Disciplines */}
            <div className="border-l border-white/20 pl-4 space-y-0.5">
              <span className="font-serif text-lg sm:text-xl text-white font-light block leading-tight">
                Integrated Practice
              </span>
              <span className="text-[11px] font-mono text-stone-400 uppercase tracking-wider block">
                Arsitektur · Interior · Konstruksi
              </span>
            </div>

            {/* Stat 3: Regional Coverage */}
            <div className="border-l border-white/20 pl-4 space-y-0.5">
              <span className="font-serif text-lg sm:text-xl text-white font-light block leading-tight">
                Klaten &amp; Solo Raya
              </span>
              <span className="text-[11px] font-mono text-stone-400 uppercase tracking-wider block">
                Cakupan Wilayah Jawa Tengah
              </span>
            </div>

            {/* Active Slide Indicator with Concept Preview badge */}
            <div className="flex items-center justify-between md:justify-end gap-4 border-t md:border-t-0 md:border-l border-white/20 pt-4 md:pt-0 md:pl-4">
              <div className="text-right">
                <span className="text-[9px] font-mono uppercase text-[#60A5FA] font-bold block">
                  CONCEPT PREVIEW
                </span>
                <span className="text-xs text-white font-medium block truncate max-w-[150px]">
                  {heroSlides[activeSlide].title}
                </span>
              </div>
              <div className="flex gap-1.5">
                {heroSlides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveSlide(i)}
                    aria-label={`Slide ${i + 1}`}
                    className={`h-1.5 transition-all ${
                      activeSlide === i ? "w-6 bg-[#3B82F6]" : "w-2 bg-white/30 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
