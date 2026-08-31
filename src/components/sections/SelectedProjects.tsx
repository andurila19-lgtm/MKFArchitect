"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Maximize2 } from "lucide-react";
import { projects } from "@/data/projects";

export function SelectedProjects() {
  const [activeCategory, setActiveCategory] = React.useState("Semua");

  const categories = [
    { key: "Semua", label: "Semua" },
    { key: "Residential Architecture", label: "Residensial" },
    { key: "Interior Design", label: "Interior" },
    { key: "Renovation", label: "Renovasi & Restorasi" },
    { key: "Commercial", label: "Komersial & Villa" },
  ];

  const filteredProjects = projects.filter((project) => {
    if (activeCategory === "Semua") return true;
    return (
      project.category === activeCategory ||
      project.scope.some((s) => s.toLowerCase().includes(activeCategory.toLowerCase()))
    );
  });

  return (
    <section className="py-28 sm:py-36 bg-[#08090C] text-[#F4F4F6] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-16">
        {/* Section Header */}
        <div className="border-b border-white/10 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-mono tracking-[0.25em] uppercase text-[#60A5FA] font-semibold">
                [ 03 / PORTFOLIO ]
              </span>
              <span className="px-2.5 py-0.5 bg-blue-500/10 border border-blue-500/30 text-[10px] font-mono text-[#60A5FA] uppercase tracking-wider font-semibold">
                CONCEPT PREVIEW
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light text-white tracking-tight leading-tight">
              Selected Works &amp;{" "}
              <span className="italic text-stone-400">Realisasi Spasial.</span>
            </h2>
            <p className="text-xs sm:text-sm text-stone-400 font-light italic">
              Contoh struktur portfolio — dapat diganti dengan proyek asli MKF.
            </p>
          </div>

          {/* Minimal Underline Filter Tabs */}
          <div className="flex flex-wrap items-center gap-6 text-xs font-mono tracking-wider uppercase">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`pb-1 transition-all relative ${
                    isActive
                      ? "text-white font-semibold border-b-2 border-[#3B82F6]"
                      : "text-stone-500 hover:text-stone-300"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Exhibition Grid (Suba-Arch Style Large Frames) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {filteredProjects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className="group cursor-pointer space-y-4 flex flex-col justify-between p-4 bg-white/[0.02] border border-white/10 hover:border-white/30 transition-all duration-300 shadow-sm"
            >
              <div className="space-y-4">
                {/* Photography container */}
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-stone-900 border border-white/10">
                  <Image
                    src={project.heroImage}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-opacity duration-300 brightness-[0.85] group-hover:brightness-100"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 bg-black/80 backdrop-blur-md border border-white/15 text-[10px] font-mono text-stone-300 uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Caption & Title */}
                <div className="space-y-1.5 px-1">
                  <div className="flex items-center justify-between text-stone-400 text-xs font-mono">
                    <span className="flex items-center gap-1.5 text-stone-300">
                      <MapPin className="w-3.5 h-3.5 text-[#3B82F6]" />
                      {project.location}
                    </span>
                    <span>{project.year}</span>
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl text-white group-hover:text-[#60A5FA] transition-colors flex items-center justify-between pt-1 font-normal">
                    <span>{project.title}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-[#60A5FA]" />
                  </h3>
                  <p className="text-xs text-stone-400 line-clamp-2 font-light leading-relaxed">
                    {project.overview}
                  </p>
                </div>
              </div>

              {/* Specs Strip */}
              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-stone-400 px-1">
                <span className="text-[#60A5FA] flex items-center gap-1">
                  <Maximize2 className="w-3 h-3 text-[#3B82F6]" />
                  {project.area}
                </span>
                <span className="truncate max-w-[150px] text-stone-400">{project.scope[0]}</span>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom Dialogue */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="text-xs font-mono text-stone-400">
            [ CONCEPT PREVIEW ] CONTOH STRUKTUR PORTOFOLIO — DAPAT DIGANTI DENGAN DOKUMENTASI PROYEK ASLI MKF ARCHITECT.
          </p>
          <Link
            href="/projects"
            className="px-7 py-3.5 bg-white text-stone-950 hover:bg-stone-200 text-xs font-mono uppercase tracking-[0.2em] font-semibold transition-all flex items-center gap-2 shrink-0 shadow-lg"
          >
            <span>Buka Selected Projects</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
