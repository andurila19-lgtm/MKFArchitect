"use client";

import * as React from "react";
import { Star } from "lucide-react";
import { testimonials } from "@/data/testimonials";

export function TestimonialsSection() {
  return (
    <section className="py-28 sm:py-36 bg-[#08090C] text-[#F4F4F6] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-20">
        {/* Section Header */}
        <div className="border-b border-white/10 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-mono tracking-[0.25em] uppercase text-[#60A5FA] font-semibold">
                [ 07 / ULASAN KLIEN ]
              </span>
              <span className="px-2.5 py-0.5 bg-blue-500/10 border border-blue-500/30 text-[10px] font-mono text-[#60A5FA] uppercase tracking-wider font-semibold">
                CONCEPT PREVIEW
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light text-white tracking-tight leading-tight">
              Dipercaya Pemilik{" "}
              <span className="italic text-stone-400">Hunian &amp; Properti.</span>
            </h2>
            <p className="text-xs sm:text-sm text-stone-400 font-light italic">
              Contoh struktur etalase ulasan — siap disesuaikan dengan testimoni dari 125+ Google Reviews MKF.
            </p>
          </div>
          <div className="text-right space-y-1">
            <div className="flex items-center justify-end gap-1.5 text-[#60A5FA]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#60A5FA]" />
              ))}
              <span className="font-serif text-3xl text-white ml-2 font-light">5.0</span>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-stone-300 uppercase block font-semibold">
              GOOGLE REVIEWS · 125+ ULASAN TERVERIFIKASI
            </span>
          </div>
        </div>

        {/* Testimonials 2x2 Grid (Suba-Arch Style Architecture Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
          {testimonials.map((item, idx) => {
            const letter = String.fromCharCode(65 + idx);
            return (
              <article
                key={item.id}
                className="p-8 sm:p-10 bg-white/[0.02] border border-white/10 flex flex-col justify-between space-y-6 hover:border-white/25 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <span className="font-serif text-4xl sm:text-5xl text-stone-700 select-none leading-none">
                      {letter}
                    </span>
                    <span className="text-[10px] font-mono tracking-widest text-[#60A5FA] uppercase font-semibold bg-blue-950/40 px-3 py-1 border border-blue-800/50">
                      {item.projectType}
                    </span>
                  </div>

                  <blockquote className="font-serif text-lg sm:text-xl text-white font-normal leading-relaxed">
                    &ldquo;{item.highlight}&rdquo;
                  </blockquote>

                  <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
                    {item.quote}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-end justify-between text-xs">
                  <div>
                    <span className="font-serif text-base text-white block font-normal">
                      {item.name}
                    </span>
                    <span className="text-[11px] font-mono text-stone-400 block">
                      {item.role} · {item.location}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-stone-500">
                    {item.date}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
