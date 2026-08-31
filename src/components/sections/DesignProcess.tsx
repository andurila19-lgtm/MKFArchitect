"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { processSteps } from "@/data/process";

export function DesignProcess() {
  const [expandedIndex, setExpandedIndex] = React.useState(0);

  return (
    <section className="py-28 sm:py-36 bg-[#08090C] text-[#F4F4F6] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="border-b border-white/10 pb-8 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-mono tracking-[0.25em] uppercase text-[#60A5FA] font-semibold block">
              [ 05 / TAHAPAN KERJA ]
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light text-white tracking-tight leading-tight">
              Five Phases,{" "}
              <span className="italic text-stone-400">One Continuum.</span>
            </h2>
          </div>
          <Link
            href="/process"
            className="text-xs font-mono text-stone-300 hover:text-white uppercase tracking-widest flex items-center gap-1.5 transition-colors"
          >
            <span>DETAIL METODOLOGI</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Timeline */}
        <div className="space-y-0">
          {processSteps.map((step, idx) => {
            const isExpanded = expandedIndex === idx;

            return (
              <div key={step.step} className="border-t border-white/10">
                {/* Phase Row */}
                <button
                  onClick={() => setExpandedIndex(isExpanded ? -1 : idx)}
                  className="w-full text-left py-7 flex items-start sm:items-center gap-6 sm:gap-10 group transition-colors hover:bg-white/[0.02]"
                >
                  <span
                    className={`font-mono text-xs tracking-widest shrink-0 w-16 transition-colors duration-300 ${
                      isExpanded ? "text-[#60A5FA] font-bold" : "text-stone-500"
                    }`}
                  >
                    {step.step.replace("Phase ", "")}
                  </span>

                  <h3
                    className={`font-serif text-xl sm:text-2xl lg:text-3xl transition-colors duration-300 flex-1 font-light ${
                      isExpanded ? "text-white" : "text-stone-400 group-hover:text-white"
                    }`}
                  >
                    {step.name}
                  </h3>

                  <span
                    className={`text-sm font-mono tracking-widest shrink-0 transition-all duration-300 ${
                      isExpanded
                        ? "text-[#60A5FA] rotate-45 font-bold"
                        : "text-stone-500 group-hover:text-stone-300"
                    }`}
                  >
                    +
                  </span>
                </button>

                {/* Expanded Detail Panel */}
                {isExpanded && (
                  <div className="pb-12 pl-0 sm:pl-[calc(4rem+2.5rem)] grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
                    {/* Left: Narrative */}
                    <div className="space-y-5">
                      <p className="text-xs font-mono tracking-[0.2em] uppercase text-[#60A5FA] font-semibold">
                        {step.subtitle}
                      </p>
                      <p className="text-sm text-stone-300 font-light leading-relaxed">
                        {step.description}
                      </p>

                      <div className="pt-4 border-t border-white/10 space-y-1">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-stone-400 block">
                          PERAN KLIEN
                        </span>
                        <p className="text-xs text-stone-300 italic font-light">
                          {step.clientRole}
                        </p>
                      </div>
                    </div>

                    {/* Right: Activities & Outcome */}
                    <div className="space-y-5">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-stone-400 block">
                        AKTIVITAS UTAMA
                      </span>

                      <div className="space-y-2.5">
                        {step.activities.map((act, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-3 text-xs sm:text-sm text-stone-300 font-light"
                          >
                            <span className="text-[#60A5FA] font-mono text-xs mt-0.5 shrink-0 font-bold">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <span>{act}</span>
                          </div>
                        ))}
                      </div>

                      <div className="p-4 bg-white/[0.03] border border-white/10">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-[#60A5FA] block mb-1 font-bold">
                          OUTPUT
                        </span>
                        <p className="text-xs sm:text-sm text-white font-medium">
                          {step.keyOutcome}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          <div className="border-t border-white/10" />
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="text-xs font-mono text-stone-400">
            KONSULTASI AWAL BEBAS BIAYA UNTUK MEMAHAMI KELAYAKAN PROYEK ANDA.
          </p>
          <Link
            href="/contact"
            className="px-7 py-3.5 bg-white text-stone-950 hover:bg-stone-200 text-xs font-mono uppercase tracking-[0.2em] font-semibold transition-all flex items-center gap-2 shrink-0 shadow-lg"
          >
            <span>Mulai dari Fase 01</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
