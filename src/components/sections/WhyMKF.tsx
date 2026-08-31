"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const tenets = [
  {
    number: "01",
    title: "Detail-Oriented Architecture",
    pullQuote: "Kami merancang dengan mempertimbangkan setiap milimeter.",
    body: "Transisi antar material lantai, tali air dinding, kisi-kisi bayangan matahari tropis, hingga arah jatuhnya cahaya alami di pagi dan sore hari—direncanakan secara menyeluruh sejak tahap gambar kerja.",
    scope: [
      "Desain 3D mendalam hingga detail sambungan material",
      "Perhitungan sirkulasi udara alami iklim Jawa Tengah",
      "Lighting Plan terintegrasi sejak fase konsep",
    ],
  },
  {
    number: "02",
    title: "Integrated Architecture & Interior",
    pullQuote: "Fasad luar dan ruang dalam tidak pernah dirancang terpisah.",
    body: "Konsep website dirancang untuk menampilkan layanan arsitektur, interior, dan konstruksi MKF dalam satu portfolio terpadu—memastikan harmoni estetika eksterior dan interior sejak goresan pertama.",
    scope: [
      "Estetika serasi tanpa sekat masif yang membatasi",
      "Custom furniture presisi sesuai modul ruang",
      "Palet material berkelanjutan: batu alam, kayu jati, terakota",
    ],
  },
  {
    number: "03",
    title: "Practical Construction Approach",
    pullQuote: "Kami mengutamakan desain yang fungsional dan realistis untuk dibangun.",
    body: "Seluruh konsep arsitektur MKF disertai perhitungan kekuatan struktur dan Rencana Anggaran Biaya (RAB) yang transparan—bukan sekadar visualisasi rendering tanpa dasar teknis.",
    scope: [
      "RAB terperinci dan transparan",
      "Koordinasi lapangan terpadu bersama tim arsitek studio",
      "Pendampingan dan pengecekan mutu pasca serah terima fisik",
    ],
  },
  {
    number: "04",
    title: "Personalized Consultation",
    pullQuote: "Setiap calon pemilik properti mendapatkan perhatian penuh dalam konsultasi.",
    body: "Kami mengutamakan kualitas komunikasi yang mendalam. Diskusi berkala tatap muka di Klaten atau via online untuk memastikan kebutuhan ruang dan preferensi personal terakomodasi dengan baik.",
    scope: [
      "Diskusi rutin tatap muka atau virtual",
      "Keterbukaan terhadap revisi dan preferensi personal",
      "Laporan perkembangan bertahap",
    ],
  },
];

export function WhyMKF() {
  return (
    <section className="py-28 sm:py-36 bg-[#0B0C10] text-[#F4F4F6] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-20">
        {/* Section Header */}
        <div className="border-b border-white/10 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-mono tracking-[0.25em] uppercase text-[#60A5FA] font-semibold block">
              [ 06 / KEUNGGULAN STUDIO ]
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light text-white tracking-tight leading-tight">
              Four Tenets of{" "}
              <span className="italic text-stone-400">
                Integrated Practice.
              </span>
            </h2>
          </div>
          <p className="text-sm text-stone-400 font-light max-w-sm leading-relaxed">
            Empat pilar fundamental yang membedakan pendekatan MKF dari
            kontraktor konvensional maupun biro desain generik.
          </p>
        </div>

        {/* Tenets List */}
        <div className="space-y-0">
          {tenets.map((tenet) => (
            <div
              key={tenet.number}
              className="border-t border-white/10 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start"
            >
              {/* Left: Number + Title */}
              <div className="lg:col-span-4 space-y-2">
                <span className="text-xs font-mono tracking-[0.25em] text-[#60A5FA] font-bold block">
                  PILAR {tenet.number}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-white font-light leading-snug">
                  {tenet.title}
                </h3>
              </div>

              {/* Right: Pull-quote + body + scope */}
              <div className="lg:col-span-8 space-y-6">
                <p className="font-serif text-xl sm:text-2xl text-stone-200 italic leading-relaxed border-l-2 border-[#3B82F6] pl-5">
                  &ldquo;{tenet.pullQuote}&rdquo;
                </p>

                <p className="text-sm text-stone-300 font-light leading-relaxed">
                  {tenet.body}
                </p>

                <div className="space-y-2 pt-2">
                  {tenet.scope.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 text-xs text-stone-400 font-light"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] mt-1.5 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
          <div className="border-t border-white/10" />
        </div>

        {/* Bottom Statement */}
        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1 max-w-lg">
            <p className="text-xs font-mono tracking-widest text-[#60A5FA] uppercase font-bold">
              SINGLE-SOURCE ACCOUNTABILITY
            </p>
            <p className="text-xs sm:text-sm text-stone-400 font-light">
              Satu tim dari gambar hingga bangunan berdiri—tidak ada lagi saling
              lempar tanggung jawab antara arsitek, desainer interior, dan kontraktor.
            </p>
          </div>
          <Link
            href="/contact"
            className="px-7 py-3.5 bg-white text-stone-950 hover:bg-stone-200 text-xs font-mono uppercase tracking-[0.2em] font-semibold transition-all flex items-center gap-2 shrink-0 shadow-lg"
          >
            <span>Konsultasi Proyek</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
