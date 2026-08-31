"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ArrowUpRight, MapPin, Maximize2 } from "lucide-react";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = React.useState("Semua");

  const categories = [
    { key: "Semua", label: "Semua Kategori" },
    { key: "Residential Architecture", label: "Residensial" },
    { key: "Interior Design", label: "Interior" },
    { key: "Renovation", label: "Renovasi & Restorasi" },
    { key: "Commercial", label: "Komersial & Villa" },
    { key: "Custom Projects", label: "Custom Pavilion" },
  ];

  const filteredProjects = projects.filter((project) => {
    if (activeCategory === "Semua") return true;
    return (
      project.category === activeCategory ||
      project.scope.some((s) => s.toLowerCase().includes(activeCategory.toLowerCase()))
    );
  });

  return (
    <div className="min-h-screen bg-[#08090C] text-[#F4F4F6]">
      <Navbar />

      <section className="pt-36 sm:pt-44 pb-12 bg-[#0B0C10] border-b border-white/10 relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-xs font-mono text-[#60A5FA] uppercase tracking-[0.2em]">
              <Link href="/" className="hover:text-white transition-colors">Beranda</Link>
              <span className="text-stone-500">/</span>
              <span className="text-stone-300">Selected Projects</span>
            </div>
            <span className="px-2.5 py-0.5 bg-blue-500/10 border border-blue-500/30 text-[10px] font-mono text-[#60A5FA] uppercase tracking-wider font-semibold">
              CONCEPT PREVIEW
            </span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light text-white tracking-tight leading-tight">
            Portfolio · <span className="italic text-[#60A5FA]">Selected Projects</span>
          </h1>
          <p className="text-sm sm:text-base text-stone-300 font-light max-w-2xl leading-relaxed">
            Contoh struktur portfolio — dapat diganti dengan proyek asli MKF.
          </p>
          <p className="text-xs text-stone-400 font-light max-w-2xl leading-relaxed">
            Konsep website dirancang untuk menampilkan layanan arsitektur, interior, dan konstruksi MKF dalam satu portfolio terpadu.
          </p>
        </div>
      </section>

      <main className="py-16 sm:py-24 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-12">
        <div className="flex flex-wrap items-center gap-4 sm:gap-6 border-b border-white/10 pb-6 text-xs font-mono tracking-wider uppercase">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.key;
            return (
              <button key={cat.key} onClick={() => setActiveCategory(cat.key)}
                className={`pb-1 transition-all ${isActive ? "text-white font-semibold border-b-2 border-[#3B82F6]" : "text-stone-500 hover:text-stone-300"}`}>
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {filteredProjects.map((project) => (
            <Link key={project.id} href={`/projects/${project.id}`}
              className="group cursor-pointer space-y-4 flex flex-col justify-between p-4 bg-white/[0.02] border border-white/10 hover:border-white/30 transition-all duration-300">
              <div className="space-y-4">
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-stone-900 border border-white/10">
                  <Image src={project.heroImage} alt={project.title} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover brightness-[0.85] group-hover:brightness-100 transition-all" />
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 bg-black/80 backdrop-blur-md border border-white/15 text-[10px] font-mono text-stone-300 uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="space-y-1.5 px-1">
                  <div className="flex items-center justify-between text-stone-400 text-xs font-mono">
                    <span className="flex items-center gap-1.5 text-stone-300">
                      <MapPin className="w-3.5 h-3.5 text-[#3B82F6]" />{project.location}
                    </span>
                    <span>{project.year}</span>
                  </div>
                  <h2 className="font-serif text-xl sm:text-2xl text-white group-hover:text-[#60A5FA] transition-colors flex items-center justify-between pt-1 font-normal">
                    <span>{project.title}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-[#60A5FA]" />
                  </h2>
                  <p className="text-xs text-stone-400 line-clamp-2 font-light leading-relaxed">{project.overview}</p>
                </div>
              </div>
              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-stone-400 px-1">
                <span className="text-[#60A5FA] flex items-center gap-1">
                  <Maximize2 className="w-3 h-3 text-[#3B82F6]" />{project.area}
                </span>
                <span className="truncate max-w-[150px]">{project.scope[0]}</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16 p-8 sm:p-12 bg-white/[0.02] border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1 max-w-xl">
            <h3 className="font-serif text-2xl text-white font-light">Ingin Merancang Ruang dengan Karakter Khusus?</h3>
            <p className="text-xs text-stone-400 font-light">Diskusikan visi denah, kebutuhan ruang keluarga, dan estimasi biaya konstruksi bersama tim arsitek kami.</p>
          </div>
          <Link href="/contact" className="px-7 py-3.5 bg-white text-stone-950 hover:bg-stone-200 text-xs font-mono uppercase tracking-[0.2em] font-semibold transition-all flex items-center gap-2 shrink-0 shadow-lg">
            <span>Konsultasi Proyek Baru</span><ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
