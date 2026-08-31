import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ArrowUpRight } from "lucide-react";

export default function AboutPage() {
  const pillars = [
    {
      number: "01",
      title: "Arsitek Berlisensi & Legalitas PBG",
      desc: "Setiap perencanaan dipimpin oleh arsitek berlisensi resmi, menjamin kepatuhan regulasi sempadan, keselamatan struktur, dan kelancaran perizinan PBG/IMB di Jawa Tengah.",
    },
    {
      number: "02",
      title: "Riset Spasial & Kebiasaan Personal",
      desc: "Kami menolak template massal. Denah ruang ditata berdasarkan studi mendalam mengenai alur aktivitas keluarga, zonasi privasi, dan orientasi interaksi ruang.",
    },
    {
      number: "03",
      title: "Kenyamanan Iklim Tropis & Cahaya Alami",
      desc: "Orientasi massa bangunan dihitung cermat untuk menangkap hembusan angin alami dan membiaskan radiasi panas—menciptakan ruang yang sejuk, terang, dan hemat energi.",
    },
    {
      number: "04",
      title: "Design & Build Terpadu Satu Pintu",
      desc: "Pengawasan fisik langsung di lapangan oleh tim perancang memastikan materialitas batu alam, kayu jati, dan struktur beton berdiri persis sesuai gambar DED.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#08090C] text-[#F4F4F6]">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-36 sm:pt-44 pb-12 bg-[#0B0C10] border-b border-white/10 relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono text-[#60A5FA] uppercase tracking-[0.2em]">
            <Link href="/" className="hover:text-white transition-colors">Beranda</Link>
            <span className="text-stone-500">/</span>
            <span className="text-stone-300">Profil Studio</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light text-white tracking-tight leading-tight">
            Merancang Ruang yang{" "}
            <span className="italic text-[#60A5FA]">Bernyawa &amp; Bertahan.</span>
          </h1>

          <p className="text-base text-stone-300 font-light max-w-2xl leading-relaxed">
            Mengenal filosofi, komitmen materialitas, dan pendekatan terpadu
            MKF Architect dalam menciptakan ruang hunian dan komersial di Jawa Tengah.
          </p>
        </div>
      </section>

      {/* Main Studio Profile */}
      <main className="py-16 sm:py-24 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-20">
        {/* Manifesto & Photo Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6 space-y-8">
            <blockquote className="font-serif text-2xl sm:text-3xl text-stone-200 italic leading-relaxed border-l-2 border-[#3B82F6] pl-6">
              &ldquo;Sebuah bangunan yang baik tidak memaksakan bentuk, melainkan tumbuh dari kebutuhan penghuninya dan merespons tanah tempatnya berpijak.&rdquo;
            </blockquote>

            <div className="space-y-4 text-sm text-stone-300 font-light leading-relaxed">
              <p>
                <strong>MKF Architect</strong> didirikan dengan satu keyakinan
                fundamental: arsitektur yang berharga adalah arsitektur yang
                mampu meningkatkan kualitas hidup penghuninya secara nyata.
              </p>
              <p>
                Berbasis di Klaten, kami menggabungkan kearifan lokal iklim tropis
                Nusantara dengan kemurnian estetika modern kontemporer. Kami
                mengawal setiap proyek dari sketsa konseptual pertama, gambar
                detail kerja (DED), hingga pengawasan fisik konstruksi di lapangan.
              </p>
              <p>
                Dengan pendekatan <em>Design &amp; Build</em> satu pintu, kami
                mengeliminasi ketidakpastian anggaran dan memastikan setiap
                detail terbangun sesuai dengan standar keindahan dan kekuatan
                yang direncanakan.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-900 border border-white/10 shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80"
                alt="MKF Studio Architecture"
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

        {/* 4 Pillars */}
        <div className="space-y-8 pt-8 border-t border-white/10">
          <div className="space-y-2">
            <span className="text-xs font-mono tracking-widest uppercase text-[#60A5FA] font-bold block">
              PRINSIP FUNDAMENTAL STUDIO
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-light">
              Empat Standar Mutu MKF
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((p) => (
              <div
                key={p.number}
                className="p-6 bg-white/[0.02] border border-white/10 hover:border-white/25 transition-all space-y-3"
              >
                <span className="font-mono text-xs text-[#60A5FA] font-bold">[{p.number}]</span>
                <h3 className="font-serif text-lg text-white font-normal">{p.title}</h3>
                <p className="text-xs text-stone-400 font-light leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="p-8 sm:p-12 bg-white/[0.02] border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1 max-w-xl">
            <h3 className="font-serif text-2xl text-white font-light">Konsultasikan Visi Hunian Anda Bersama Kami</h3>
            <p className="text-xs text-stone-400 font-light">Jadwalkan sesi diskusi di studio Klaten atau melalui video call.</p>
          </div>
          <Link href="/contact" className="px-7 py-3.5 bg-white text-stone-950 hover:bg-stone-200 text-xs font-mono uppercase tracking-[0.2em] font-semibold transition-all flex items-center gap-2 shrink-0 shadow-lg">
            <span>Mulai Konsultasi</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
