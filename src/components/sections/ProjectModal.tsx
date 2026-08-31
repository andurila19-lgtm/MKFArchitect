"use client";

import * as React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Calendar, Maximize2, Layers, CheckCircle2, ArrowUpRight } from "lucide-react";
import { Project } from "@/data/projects";

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
  onConsultSimilar: (projectName: string) => void;
}

export function ProjectModal({
  project,
  isOpen,
  onClose,
  onConsultSimilar,
}: ProjectModalProps) {
  const [selectedImageIndex, setSelectedImageIndex] = React.useState(0);

  React.useEffect(() => {
    setSelectedImageIndex(0);
  }, [project]);

  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  const currentImage = project.gallery[selectedImageIndex] || project.heroImage;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#070B14]/85 backdrop-blur-xl transition-opacity"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-5xl bg-[#0B132B] border border-[#4A90E2]/30 rounded-3xl shadow-2xl overflow-hidden my-4 sm:my-8 z-10 max-h-[92vh] flex flex-col text-[#F8FAFC]"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#4A90E2]/20 bg-[#070B14]/40 shrink-0">
              <div className="flex items-center gap-3">
                <span className="px-3.5 py-1 rounded-full bg-[#4A90E2]/15 border border-[#4A90E2]/40 text-xs font-mono text-[#4A90E2] uppercase font-bold">
                  {project.category}
                </span>
                <span className="text-slate-400 hidden sm:inline text-xs font-mono">
                  PROYEK {project.year} · {project.location}
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
                aria-label="Tutup dossier proyek"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
              {/* Main Image Showcase */}
              <div className="space-y-3">
                <div className="relative aspect-[16/9] sm:aspect-[21/10] w-full overflow-hidden rounded-2xl bg-slate-900 border border-[#4A90E2]/20">
                  <Image
                    src={currentImage}
                    alt={project.title}
                    fill
                    className="object-cover transition-all duration-500"
                    priority
                  />
                  <div className="absolute bottom-3 left-3 bg-[#070B14]/85 backdrop-blur-md text-[#4A90E2] px-3.5 py-1 rounded-full text-[11px] font-mono border border-[#4A90E2]/30 font-semibold">
                    Foto {selectedImageIndex + 1} dari {project.gallery.length}
                  </div>
                </div>

                {/* Thumbnails */}
                {project.gallery.length > 1 && (
                  <div className="flex gap-2.5 overflow-x-auto pb-1">
                    {project.gallery.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedImageIndex(idx)}
                        className={`relative w-20 sm:w-24 aspect-[16/10] shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                          selectedImageIndex === idx
                            ? "border-[#E53935] opacity-100"
                            : "border-transparent opacity-50 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={img}
                          alt={`${project.title} gallery ${idx + 1}`}
                          fill
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Title & Key Specs */}
              <div className="space-y-4">
                <h2 className="text-2xl sm:text-4xl font-serif font-light text-white leading-tight">
                  {project.title}
                </h2>
                <p className="text-sm sm:text-base text-slate-300 italic">
                  &ldquo;{project.tagline}&rdquo;
                </p>

                {/* Metrics Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-2xl bg-[#070B14] border border-[#4A90E2]/20">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-slate-400 block">
                      LOKASI
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-white flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-[#E53935] shrink-0" />
                      {project.location}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-slate-400 block">
                      LUAS LANTAI
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-white flex items-center gap-1 mt-0.5">
                      <Maximize2 className="w-3.5 h-3.5 text-[#4A90E2] shrink-0" />
                      {project.area}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-slate-400 block">
                      TAHUN SELESAI
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-white flex items-center gap-1 mt-0.5">
                      <Calendar className="w-3.5 h-3.5 text-[#4A90E2] shrink-0" />
                      {project.year}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-slate-400 block">
                      LINGKUP TUGAS
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-white flex items-center gap-1 mt-0.5">
                      <Layers className="w-3.5 h-3.5 text-[#4A90E2] shrink-0" />
                      {project.scope[0]}
                    </span>
                  </div>
                </div>
              </div>

              {/* Narrative */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
                <div className="space-y-3">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-[#4A90E2] flex items-center gap-2 font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E53935]" />
                    Latar Belakang &amp; Tata Ruang
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                    {project.overview}
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-[#4A90E2] flex items-center gap-2 font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E53935]" />
                    Konsep Arsitektur &amp; Respon Iklim
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                    {project.architecturalConcept}
                  </p>
                </div>
              </div>

              {/* Materials & Features */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/10">
                <div className="space-y-3">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-white font-bold">
                    Palet Material Utama
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.materials.map((mat, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 rounded-xl bg-[#070B14] text-[11px] text-slate-200 border border-[#4A90E2]/20 font-medium"
                      >
                        {mat}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-white font-bold">
                    Fitur &amp; Detail Kunci
                  </h4>
                  <ul className="space-y-1.5">
                    {project.features.map((feat, i) => (
                      <li
                        key={i}
                        className="text-xs text-slate-300 flex items-start gap-2"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#4A90E2] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Modal Footer CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-between p-6 border-t border-[#4A90E2]/20 bg-[#070B14]/60 shrink-0 gap-4">
              <div className="text-xs text-slate-400 text-center sm:text-left">
                Tertarik merancang hunian atau ruang dengan konsep serupa?
              </div>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-xs text-slate-400 hover:text-white"
                >
                  Tutup
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onConsultSimilar(project.title);
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#E53935] hover:bg-[#EF4444] text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center gap-2 shadow-md"
                >
                  <span>Konsultasikan Proyek</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
