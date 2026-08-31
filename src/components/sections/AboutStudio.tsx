"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function AboutStudio() {
  const commitments = [
    {
      number: "01",
      title: "Arsitek Berlisensi & Legalitas PBG",
      desc: "Setiap lembar gambar kerja dipimpin arsitek bersertifikat resmi, menjamin kepatuhan sempadan, keselamatan struktur, dan kemudahan izin PBG/IMB di Jawa Tengah.",
    },
    {
      number: "02",
      title: "Riset Spasial & Kebiasaan Personal",
      desc: "Kami menolak denah massal. Tata ruang dirancang dari wawancara mendalam mengenai ritme hidup keluarga, privasi antar ruang, dan fleksibilitas jangka panjang.",
    },
    {
      number: "03",
      title: "Kenyamanan Iklim Tropis & Cahaya Alami",
      desc: "Orientasi massa bangunan dihitung cermat untuk menangkap hembusan angin alami dan membiaskan radiasi matahari—menciptakan ruang yang sejuk, terang, dan hemat listrik.",
    },
    {
      number: "04",
      title: "Design & Build Terpadu Satu Pintu",
      desc: "Pengawasan fisik langsung oleh tim arsitek studio memastikan materialitas batu alam, kayu jati, dan presisi konstruksi terbangun 100% sesuai gambar DED.",
    },
  ];

  return (
    <section className="py-28 sm:py-36 bg-[#08090C] text-[#F4F4F6] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-20">
        {/* Section Header */}
        <div className="border-b border-white/10 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-mono tracking-[0.25em] uppercase text-[#60A5FA] font-semibold block">
              [ 02 / PROFIL STUDIO ]
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light text-white tracking-tight leading-tight">
              Bukan Sekadar Bentuk,{" "}
              <span className="italic text-stone-400">
                Tapi Ruang yang Bernyawa.
              </span>
            </h2>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-stone-400 uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-[#3B82F6]" />
            <span>EST. KLATEN, JAWA TENGAH</span>
          </div>
        </div>

        {/* 2-Column Monograph Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Architectural Manifesto */}
          <div className="lg:col-span-6 space-y-8">
            <blockquote className="font-serif text-2xl sm:text-3xl text-stone-200 italic leading-relaxed border-l-2 border-[#3B82F6] pl-6">
              &ldquo;Sebuah bangunan yang baik tidak memaksakan bentuk, melainkan tumbuh dari kebutuhan penghuninya dan merespons tanah tempatnya berpijak.&rdquo;
            </blockquote>

            <div className="space-y-4 text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
              <p>
                Berbasis di Klaten, <strong>MKF Architect</strong> berakar pada
                pemahaman mendalam akan karakter iklim tropis Jawa Tengah,
                kehangatan material lokal, serta tuntutan fungsi ruang modern yang
                nyaman dan efisien.
              </p>
              <p>
                Kami memadukan disiplin perancangan arsitektur, detail interior
                presisi, dan pelaksanaan konstruksi terpadu dalam satu kendali
                mutu—menghilangkan ketidakpastian biaya dan memastikan hasil
                akhir sesuai dengan visi awal.
              </p>
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="px-7 py-3.5 bg-white/10 hover:bg-white text-white hover:text-black border border-white/20 text-xs font-mono uppercase tracking-[0.2em] font-medium transition-all inline-flex items-center gap-2"
              >
                <span>Pelajari Profil Lengkap</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right: Studio Imagery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-900 border border-white/10 shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80"
                alt="MKF Architect Studio Detail"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-xs font-mono text-stone-300">
                [ TACTILE MATERIALITY ] · BATU ANDESIT, KAYU JATI &amp; BETON EKSPOS
              </div>
            </div>
          </div>
        </div>

        {/* 4 Core Pillars Grid (Suba-Arch Style Hairline Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-4 border-t border-white/10">
          {commitments.map((item) => (
            <div
              key={item.number}
              className="p-6 bg-white/[0.02] border border-white/10 hover:border-white/25 transition-all space-y-3"
            >
              <span className="font-mono text-xs text-[#60A5FA] font-bold">
                [{item.number}]
              </span>
              <h3 className="font-serif text-lg text-white font-normal">
                {item.title}
              </h3>
              <p className="text-xs text-stone-400 font-light leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
