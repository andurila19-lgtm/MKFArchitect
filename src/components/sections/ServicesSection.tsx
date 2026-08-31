"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { services } from "@/data/services";

export function ServicesSection() {
  const [activeId, setActiveId] = React.useState(services[0].id);
  const currentService = services.find((s) => s.id === activeId) || services[0];

  return (
    <section className="py-28 sm:py-36 bg-[#0B0C10] text-[#F4F4F6] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-20">
        {/* Section Header */}
        <div className="border-b border-white/10 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-mono tracking-[0.25em] uppercase text-[#60A5FA] font-semibold block">
              [ 04 / DISIPLIN &amp; SCOPE ]
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light text-white tracking-tight leading-tight">
              Design &amp;{" "}
              <span className="italic text-stone-400">Turnkey Capabilities.</span>
            </h2>
          </div>
          <Link
            href="/services"
            className="text-xs font-mono text-stone-300 hover:text-white uppercase tracking-widest flex items-center gap-1.5 transition-colors"
          >
            <span>LIHAT RINCIAN LENGKAP</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Index List & Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Service Menu */}
          <div className="lg:col-span-5 space-y-2.5">
            {services.map((item) => {
              const isSelected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveId(item.id)}
                  className={`w-full text-left p-6 transition-all duration-300 border flex flex-col justify-between ${
                    isSelected
                      ? "bg-white/[0.06] text-white border-[#3B82F6] shadow-xl"
                      : "bg-white/[0.02] text-stone-300 border-white/10 hover:bg-white/[0.04] hover:border-white/20"
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="text-xs font-mono tracking-widest text-[#60A5FA] font-bold">
                      {item.number}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-stone-400">
                      {isSelected ? "TERPILIH" : "PILIH →"}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl mt-3 text-white font-normal">
                    {item.title}
                  </h3>

                  <p className="text-xs mt-1.5 font-light text-stone-400 line-clamp-1">
                    {item.tagline}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Detailed Dossier */}
          <div className="lg:col-span-7">
            <div className="bg-white/[0.02] border border-white/10 p-8 sm:p-12 space-y-8 shadow-2xl">
              {/* Image Banner */}
              <div className="relative aspect-[16/8] w-full overflow-hidden bg-stone-900 border border-white/10">
                <Image
                  src={currentService.image}
                  alt={currentService.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-[11px] font-mono uppercase">
                  <span className="font-semibold text-stone-200">{currentService.title}</span>
                  <span className="flex items-center gap-1.5 bg-black/80 backdrop-blur-md px-3 py-1 border border-white/20">
                    <Clock className="w-3.5 h-3.5 text-[#60A5FA]" />
                    {currentService.durationEstimate}
                  </span>
                </div>
              </div>

              {/* Scope Overview */}
              <div className="space-y-2.5">
                <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-[#60A5FA] block font-semibold">
                  SCOPE &amp; FILOSOFI
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-white font-light">
                  {currentService.title}
                </h3>
                <p className="text-sm text-stone-300 font-light leading-relaxed">
                  {currentService.description}
                </p>
              </div>

              {/* Deliverables Checklist */}
              <div className="space-y-3 pt-2">
                <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-stone-400 block font-semibold">
                  OUTPUT &amp; DELIVERABLES DOKUMEN
                </span>
                <div className="space-y-2">
                  {currentService.deliverables.map((del, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 p-3 bg-white/[0.02] border border-white/10 text-xs text-stone-300 font-light"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] mt-1.5 shrink-0" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Trigger */}
              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-xs text-stone-400 font-light">
                  Kesesuaian: {currentService.idealFor}
                </span>
                <Link
                  href="/contact"
                  className="px-6 py-3 bg-white text-stone-950 hover:bg-stone-200 text-xs font-mono uppercase tracking-[0.2em] font-semibold transition-colors flex items-center justify-center gap-2 shrink-0 shadow-lg"
                >
                  <span>Inquire Discipline</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
