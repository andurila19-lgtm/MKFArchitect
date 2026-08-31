"use client";

import * as React from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ArrowUpRight } from "lucide-react";
import { processSteps } from "@/data/process";

export default function ProcessPage() {
  const [expandedIndex, setExpandedIndex] = React.useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[#08090C] text-[#F4F4F6]">
      <Navbar />

      <section className="pt-36 sm:pt-44 pb-12 bg-[#0B0C10] border-b border-white/10 relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono text-[#60A5FA] uppercase tracking-[0.2em]">
            <Link href="/" className="hover:text-white transition-colors">Beranda</Link>
            <span className="text-stone-500">/</span>
            <span className="text-stone-300">Metodologi 5 Fase</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light text-white tracking-tight leading-tight">
            Five Phases, <span className="italic text-[#60A5FA]">One Continuum.</span>
          </h1>
          <p className="text-base text-stone-300 font-light max-w-2xl leading-relaxed">
            Struktur alur kerja perancangan dan konstruksi MKF Architect dari
            eksplorasi awal hingga serah terima kunci—transparan dan terukur di setiap tahap.
          </p>
        </div>
      </section>

      <main className="py-16 sm:py-24 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-16">
        <div className="space-y-0 border-b border-white/10">
          {processSteps.map((step, idx) => {
            const isExpanded = expandedIndex === idx;
            return (
              <div key={step.step} className="border-t border-white/10">
                <button onClick={() => setExpandedIndex(isExpanded ? null : idx)}
                  className="w-full text-left py-7 flex items-start sm:items-center gap-6 sm:gap-10 group transition-colors hover:bg-white/[0.02]">
                  <span className={`font-mono text-xs tracking-widest shrink-0 w-16 transition-colors ${isExpanded ? "text-[#60A5FA] font-bold" : "text-stone-500"}`}>
                    {step.step.replace("Phase ", "")}
                  </span>
                  <h2 className={`font-serif text-xl sm:text-2xl lg:text-3xl transition-colors flex-1 font-light ${isExpanded ? "text-white" : "text-stone-400 group-hover:text-white"}`}>
                    {step.name}
                  </h2>
                  <span className={`text-sm font-mono shrink-0 transition-all ${isExpanded ? "text-[#60A5FA] rotate-45 font-bold" : "text-stone-500 group-hover:text-stone-300"}`}>+</span>
                </button>

                {isExpanded && (
                  <div className="pb-12 pl-0 sm:pl-[calc(4rem+2.5rem)] grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
                    <div className="space-y-5">
                      <p className="text-xs font-mono tracking-[0.2em] uppercase text-[#60A5FA] font-semibold">{step.subtitle}</p>
                      <p className="text-sm text-stone-300 font-light leading-relaxed">{step.description}</p>
                      <div className="pt-4 border-t border-white/10 space-y-1">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-stone-400 block">PERAN KLIEN</span>
                        <p className="text-xs text-stone-300 italic font-light">{step.clientRole}</p>
                      </div>
                    </div>
                    <div className="space-y-5">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-stone-400 block">AKTIVITAS UTAMA</span>
                      <div className="space-y-2.5">
                        {step.activities.map((act, i) => (
                          <div key={i} className="flex items-start gap-3 text-xs sm:text-sm text-stone-300 font-light">
                            <span className="text-[#60A5FA] font-mono text-xs mt-0.5 shrink-0 font-bold">{String(i + 1).padStart(2, "0")}</span>
                            <span>{act}</span>
                          </div>
                        ))}
                      </div>
                      <div className="p-4 bg-white/[0.03] border border-white/10">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-[#60A5FA] block mb-1 font-bold">OUTPUT DOKUMEN</span>
                        <p className="text-xs sm:text-sm text-white font-medium">{step.keyOutcome}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="p-8 sm:p-12 bg-white/[0.02] border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1 max-w-xl">
            <h3 className="font-serif text-2xl text-white font-light">Siap Memulai dari Fase 01?</h3>
            <p className="text-xs text-stone-400 font-light">Kirimkan parameter proyek Anda untuk penjadwalan survei dan konsultasi awal.</p>
          </div>
          <Link href="/contact" className="px-7 py-3.5 bg-white text-stone-950 hover:bg-stone-200 text-xs font-mono uppercase tracking-[0.2em] font-semibold transition-all flex items-center gap-2 shrink-0 shadow-lg">
            <span>Mulai dari Fase 01</span><ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
