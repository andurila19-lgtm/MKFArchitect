"use client";

import * as React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, CheckCircle2, MessageSquare } from "lucide-react";
import { studioConfig } from "@/data/studioConfig";
import { formatWhatsAppUrl } from "@/lib/utils";

interface ProjectInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export function ProjectInquiryModal({
  isOpen,
  onClose,
  defaultService,
}: ProjectInquiryModalProps) {
  const [step, setStep] = React.useState(1);
  const [selectedService, setSelectedService] = React.useState(
    defaultService || "Architecture Design"
  );
  const [projectType, setProjectType] = React.useState("Hunian Residensial Baru");
  const [estimatedArea, setEstimatedArea] = React.useState("200 – 500 m²");
  const [location, setLocation] = React.useState("Klaten");
  const [timeline, setTimeline] = React.useState("3 – 6 Bulan ke Depan");
  const [clientName, setClientName] = React.useState("");
  const [clientPhone, setClientPhone] = React.useState("");
  const [additionalNotes, setAdditionalNotes] = React.useState("");

  React.useEffect(() => {
    if (defaultService) {
      setSelectedService(defaultService);
    }
  }, [defaultService]);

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

  const serviceOptions = [
    "Architecture Design",
    "Interior Architecture",
    "Adaptive Renovation",
    "Turnkey Construction (Kontraktor)",
    "Property Development / Masterplan",
    "Project & Site Consultation",
  ];

  const projectTypeOptions = [
    "Hunian Residensial Baru",
    "Villa Privat / Guest House",
    "Kawasan Properti / Cluster",
    "Commercial (Cafe / Boutique / Office)",
    "Renovasi & Restorasi",
    "Custom Sanctuary / Pavilion",
  ];

  const areaOptions = [
    "Di bawah 200 m²",
    "200 – 500 m²",
    "500 – 1.000 m²",
    "Lebih dari 1.000 m²",
    "Belum Ditentukan",
  ];

  const locationOptions = [
    "Klaten",
    "Solo / Surakarta",
    "Sleman / Yogyakarta",
    "Semarang & Jawa Tengah",
    "Luar Jawa Tengah",
  ];

  const timelineOptions = [
    "Segera (1 – 2 Bulan)",
    "3 – 6 Bulan ke Depan",
    "Perencanaan Awal (> 6 Bulan)",
    "Masih Studi Kelayakan",
  ];

  const formattedWhatsAppText = `Halo MKF Architect, saya ingin berdiskusi mengenai rencana proyek saya:

• *Nama*: ${clientName || "Calon Klien"}
• *Layanan*: ${selectedService}
• *Tipe Proyek*: ${projectType}
• *Estimasi Luasan*: ${estimatedArea}
• *Lokasi*: ${location}
• *Target Waktu*: ${timeline}
${additionalNotes ? `• *Catatan*: ${additionalNotes}` : ""}

Mohon informasi jadwal konsultasi awal. Terima kasih.`;

  const handleSendWhatsApp = () => {
    const waUrl = formatWhatsAppUrl(studioConfig.contact.whatsapp, formattedWhatsAppText);
    window.open(waUrl, "_blank");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#070B14]/85 backdrop-blur-md transition-opacity"
          />

          {/* Compact Modal Container */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="relative w-full max-w-lg bg-[#0B132B] border border-[#4A90E2]/30 rounded-2xl shadow-2xl overflow-hidden my-4 z-10 text-[#F8FAFC]"
          >
            {/* Compact Header */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#4A90E2]/20 bg-[#070B14]/50">
              <div className="flex items-center gap-3">
                <div className="relative w-8 h-8 rounded-full overflow-hidden shrink-0 border border-[#4A90E2]/40 bg-[#070B14]">
                  <Image
                    src="/logo.png"
                    alt="MKF Logo"
                    fill
                    sizes="32px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] font-mono uppercase tracking-[0.18em] text-[#4A90E2] font-semibold">
                      MKF ARCHITECT
                    </span>
                    <span className="text-slate-500 text-[10px]">·</span>
                    <span className="text-[9px] font-mono text-slate-400">Brief Konsultasi</span>
                  </div>
                  <h3 className="text-sm font-semibold text-white leading-tight">
                    Mulai Rencana Proyek Anda
                  </h3>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                aria-label="Tutup"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Compact Step Switcher */}
            <div className="grid grid-cols-2 border-b border-[#4A90E2]/20 bg-[#070B14]/30 text-[10px] font-mono uppercase tracking-wider">
              <button
                onClick={() => setStep(1)}
                className={`py-2 px-3 text-center transition-colors border-r border-[#4A90E2]/20 ${
                  step === 1
                    ? "bg-[#0F1A36] text-[#4A90E2] font-bold border-b-2 border-b-[#E53935]"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                01. Parameter
              </button>
              <button
                onClick={() => setStep(2)}
                className={`py-2 px-3 text-center transition-colors ${
                  step === 2
                    ? "bg-[#0F1A36] text-[#4A90E2] font-bold border-b-2 border-b-[#E53935]"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                02. Kontak &amp; Kirim
              </button>
            </div>

            {/* Compact Body */}
            <div className="p-4 sm:p-5 max-h-[70vh] overflow-y-auto space-y-4 text-xs">
              {step === 1 && (
                <div className="space-y-4">
                  {/* Service Selection */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-widest text-[#4A90E2] mb-1.5 font-semibold">
                      1. Layanan Utama
                    </label>
                    <div className="grid grid-cols-2 gap-1.5">
                      {serviceOptions.map((srv) => (
                        <button
                          key={srv}
                          type="button"
                          onClick={() => setSelectedService(srv)}
                          className={`py-2 px-2.5 rounded-lg text-left text-[11px] transition-all border leading-tight ${
                            selectedService === srv
                              ? "border-[#4A90E2] bg-[#4A90E2]/20 text-white font-medium shadow-sm"
                              : "border-white/10 bg-[#070B14]/60 text-slate-300 hover:border-[#4A90E2]/40"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="truncate">{srv}</span>
                            {selectedService === srv && (
                              <CheckCircle2 className="w-3 h-3 text-[#E53935] shrink-0" />
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Project Type */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-widest text-[#4A90E2] mb-1.5 font-semibold">
                      2. Tipe Proyek
                    </label>
                    <div className="grid grid-cols-2 gap-1.5">
                      {projectTypeOptions.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setProjectType(type)}
                          className={`py-2 px-2.5 rounded-lg text-left text-[11px] transition-all border leading-tight ${
                            projectType === type
                              ? "border-[#4A90E2] bg-[#4A90E2]/20 text-white font-medium shadow-sm"
                              : "border-white/10 bg-[#070B14]/60 text-slate-300 hover:border-[#4A90E2]/40"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="truncate">{type}</span>
                            {projectType === type && (
                              <CheckCircle2 className="w-3 h-3 text-[#E53935] shrink-0" />
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Area & Location */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-[#4A90E2] mb-1 font-semibold">
                        3. Estimasi Luas
                      </label>
                      <select
                        value={estimatedArea}
                        onChange={(e) => setEstimatedArea(e.target.value)}
                        className="w-full py-2 px-2.5 rounded-lg text-xs bg-[#070B14] border border-[#4A90E2]/30 text-white focus:border-[#4A90E2] focus:outline-none transition-colors"
                      >
                        {areaOptions.map((opt) => (
                          <option key={opt} value={opt} className="bg-[#0B132B] text-white">
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-[#4A90E2] mb-1 font-semibold">
                        4. Lokasi Tapak
                      </label>
                      <select
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full py-2 px-2.5 rounded-lg text-xs bg-[#070B14] border border-[#4A90E2]/30 text-white focus:border-[#4A90E2] focus:outline-none transition-colors"
                      >
                        {locationOptions.map((opt) => (
                          <option key={opt} value={opt} className="bg-[#0B132B] text-white">
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Target Timeline */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-widest text-[#4A90E2] mb-1 font-semibold">
                      5. Target Waktu
                    </label>
                    <div className="grid grid-cols-2 gap-1.5">
                      {timelineOptions.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setTimeline(t)}
                          className={`py-1.5 px-2 rounded-lg text-left text-[10px] transition-all border truncate ${
                            timeline === t
                              ? "border-[#4A90E2] bg-[#4A90E2]/20 text-white font-medium"
                              : "border-white/10 bg-[#070B14]/60 text-slate-300 hover:border-white/20"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-3.5">
                  {/* Summary Box */}
                  <div className="p-3 rounded-xl bg-[#070B14]/80 border border-[#4A90E2]/30 text-[11px] space-y-1.5">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#4A90E2] block font-bold">
                      Ringkasan Brief
                    </span>
                    <div className="grid grid-cols-2 gap-1.5 text-slate-300">
                      <div>
                        <span className="text-slate-500 block text-[9px]">LAYANAN</span>
                        <span className="font-medium text-white truncate block">{selectedService}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[9px]">TIPE</span>
                        <span className="font-medium text-white truncate block">{projectType}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[9px]">LOKASI &amp; LUAS</span>
                        <span className="font-medium text-white truncate block">
                          {location} ({estimatedArea})
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[9px]">TIMELINE</span>
                        <span className="font-medium text-white truncate block">{timeline}</span>
                      </div>
                    </div>
                  </div>

                  {/* Form Inputs */}
                  <div className="space-y-2.5">
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-slate-300 mb-1">
                        Nama Lengkap / Klien *
                      </label>
                      <input
                        type="text"
                        placeholder="Bapak / Ibu ..."
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        className="w-full py-2 px-3 rounded-lg text-xs bg-[#070B14] border border-[#4A90E2]/30 text-white focus:border-[#4A90E2] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-slate-300 mb-1">
                        Nomor WhatsApp
                      </label>
                      <input
                        type="tel"
                        placeholder="0812xxxxxxxx"
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        className="w-full py-2 px-3 rounded-lg text-xs bg-[#070B14] border border-[#4A90E2]/30 text-white focus:border-[#4A90E2] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-slate-300 mb-1">
                        Catatan Khusus (Opsional)
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Kebutuhan khusus atau preferensi ruang..."
                        value={additionalNotes}
                        onChange={(e) => setAdditionalNotes(e.target.value)}
                        className="w-full py-2 px-3 rounded-lg text-xs bg-[#070B14] border border-[#4A90E2]/30 text-white focus:border-[#4A90E2] focus:outline-none transition-colors resize-none"
                      />
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-[#4A90E2]/[0.08] border border-[#4A90E2]/25 text-[10px] text-slate-300 flex items-center gap-2">
                    <MessageSquare className="w-3.5 h-3.5 text-[#4A90E2] shrink-0" />
                    <span>Brief otomatis disusun dan dibuka langsung ke WhatsApp studio MKF.</span>
                  </div>
                </div>
              )}
            </div>

            {/* Compact Footer */}
            <div className="flex items-center justify-between px-5 py-3 border-t border-[#4A90E2]/20 bg-[#070B14]/60 text-xs">
              {step === 1 ? (
                <>
                  <span className="text-[10px] text-slate-500 font-mono">
                    Langkah 1/2
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-3 py-1.5 text-[11px] text-slate-400 hover:text-white"
                    >
                      Batal
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-4 py-2 rounded-full bg-[#4A90E2] hover:bg-[#3B82F6] text-white font-semibold text-[11px] uppercase tracking-wider transition-colors flex items-center gap-1.5 shadow-sm"
                    >
                      <span>Lanjut</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-3 py-1.5 text-[11px] text-slate-400 hover:text-white"
                  >
                    ← Kembali
                  </button>
                  <button
                    type="button"
                    onClick={handleSendWhatsApp}
                    className="px-4 py-2 rounded-full bg-[#E53935] hover:bg-[#EF4444] text-white font-semibold text-[11px] uppercase tracking-wider transition-colors flex items-center gap-1.5 shadow-md"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Kirim ke WhatsApp</span>
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
