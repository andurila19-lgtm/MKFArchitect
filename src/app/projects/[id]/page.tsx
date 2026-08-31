import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { projects } from "@/data/projects";
import { MapPin, Maximize2, Calendar, Layers, CheckCircle2, ArrowLeft, ArrowUpRight } from "lucide-react";

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export default async function SingleProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) notFound();

  return (
    <div className="min-h-screen bg-[#08090C] text-[#F4F4F6]">
      <Navbar />

      <section className="pt-36 sm:pt-44 pb-12 bg-[#0B0C10] border-b border-white/10 relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-xs font-mono text-[#60A5FA] uppercase tracking-[0.2em]">
              <Link href="/" className="hover:text-white transition-colors">Beranda</Link>
              <span className="text-stone-500">/</span>
              <Link href="/projects" className="hover:text-white transition-colors">Selected Projects</Link>
              <span className="text-stone-500">/</span>
              <span className="text-stone-300 truncate">{project.title}</span>
            </div>
            <span className="px-2.5 py-0.5 bg-blue-500/10 border border-blue-500/30 text-[10px] font-mono text-[#60A5FA] uppercase tracking-wider font-semibold">
              CONCEPT PREVIEW
            </span>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3.5 py-1 bg-white/5 border border-white/15 text-xs font-mono text-[#60A5FA] uppercase font-bold">{project.category}</span>
              <span className="text-xs font-mono text-stone-400">Contoh Struktur Proyek · {project.location}</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light text-white tracking-tight leading-tight">{project.title}</h1>
            <p className="text-xs font-mono text-stone-400 italic">
              [ CONCEPT PREVIEW: Contoh struktur portfolio — dapat diganti dengan data &amp; foto proyek asli MKF. ]
            </p>
            <p className="text-base sm:text-xl text-stone-300 italic max-w-3xl">&ldquo;{project.tagline}&rdquo;</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 bg-white/[0.02] border border-white/10">
            <div>
              <span className="text-[10px] font-mono uppercase text-stone-400 block">LOKASI TAPAK</span>
              <span className="text-xs sm:text-sm font-medium text-white flex items-center gap-1.5 mt-1">
                <MapPin className="w-3.5 h-3.5 text-[#3B82F6] shrink-0" />{project.location}
              </span>
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase text-stone-400 block">LUAS LANTAI</span>
              <span className="text-xs sm:text-sm font-medium text-white flex items-center gap-1.5 mt-1">
                <Maximize2 className="w-3.5 h-3.5 text-[#3B82F6] shrink-0" />{project.area}
              </span>
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase text-stone-400 block">TAHUN SELESAI</span>
              <span className="text-xs sm:text-sm font-medium text-white flex items-center gap-1.5 mt-1">
                <Calendar className="w-3.5 h-3.5 text-[#3B82F6] shrink-0" />{project.year}
              </span>
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase text-stone-400 block">LINGKUP TUGAS</span>
              <span className="text-xs sm:text-sm font-medium text-white flex items-center gap-1.5 mt-1">
                <Layers className="w-3.5 h-3.5 text-[#3B82F6] shrink-0" />{project.scope[0]}
              </span>
            </div>
          </div>
        </div>
      </section>

      <main className="py-16 sm:py-24 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-16">
        <div className="relative aspect-[16/9] sm:aspect-[21/10] w-full overflow-hidden bg-stone-900 border border-white/10 shadow-2xl">
          <Image src={project.heroImage} alt={project.title} fill sizes="100vw" priority className="object-cover" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-2">
              <span className="h-0.5 w-6 bg-[#3B82F6]" />
              <span className="text-xs font-mono uppercase tracking-widest text-[#60A5FA] font-bold">LATAR BELAKANG &amp; TATA RUANG</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl text-white font-light">Respons Terhadap Kebutuhan Personal &amp; Tapak</h2>
            <p className="text-sm text-stone-300 font-light leading-relaxed">{project.overview}</p>
          </div>
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-2">
              <span className="h-0.5 w-6 bg-[#60A5FA]" />
              <span className="text-xs font-mono uppercase tracking-widest text-[#60A5FA] font-bold">KONSEP ARSITEKTUR &amp; RESPON IKLIM</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl text-white font-light">Harmoni Iklim Tropis Jawa Tengah</h2>
            <p className="text-sm text-stone-300 font-light leading-relaxed">{project.architecturalConcept}</p>
          </div>
        </div>

        {project.gallery.length > 0 && (
          <div className="space-y-6 pt-6 border-t border-white/10">
            <span className="text-xs font-mono tracking-widest uppercase text-[#60A5FA] font-bold block">DOKUMENTASI FOTO REALISASI SPASIAL</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {project.gallery.map((imgUrl, idx) => (
                <div key={idx} className="relative aspect-[16/11] w-full overflow-hidden bg-stone-900 border border-white/10">
                  <Image src={imgUrl} alt={`${project.title} Detail ${idx + 1}`} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 bg-white/[0.02] border border-white/10">
          <div className="space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-widest text-white font-semibold">Palet Materialitas Utama</h3>
            <div className="flex flex-wrap gap-2.5">
              {project.materials.map((mat, i) => (
                <span key={i} className="px-3.5 py-2 bg-white/[0.03] border border-white/10 text-xs text-stone-300">{mat}</span>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-widest text-white font-semibold">Fitur Kunci &amp; Detail Eksekusi</h3>
            <ul className="space-y-2">
              {project.features.map((feat, i) => (
                <li key={i} className="text-xs text-stone-300 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" /><span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="p-8 sm:p-12 bg-white/[0.02] border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1 max-w-xl">
            <h3 className="font-serif text-2xl text-white font-light">Tertarik Merancang Proyek Seperti Ini?</h3>
            <p className="text-xs text-stone-400 font-light">Mulai konsultasi awal dan kirimkan parameter tapak atau kebutuhan ruang keluarga Anda.</p>
          </div>
          <Link href="/contact" className="px-7 py-3.5 bg-white text-stone-950 hover:bg-stone-200 text-xs font-mono uppercase tracking-[0.2em] font-semibold transition-all flex items-center gap-2 shrink-0 shadow-lg">
            <span>Konsultasikan Proyek Serupa</span><ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="pt-4">
          <Link href="/projects" className="inline-flex items-center gap-2 text-xs font-mono text-stone-400 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" /><span>Kembali ke Semua Portofolio</span>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
