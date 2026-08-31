"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  MessageCircle,
  MapPin,
  Clock,
  Mail,
  Phone,
  CheckCircle2,
} from "lucide-react";
import { studioConfig } from "@/data/studioConfig";
import { formatWhatsAppUrl } from "@/lib/utils";

export default function ContactPage() {
  const [selectedService, setSelectedService] = React.useState("Architecture Design");
  const [projectType, setProjectType] = React.useState("Hunian Residensial Baru");
  const [estimatedArea, setEstimatedArea] = React.useState("200 – 500 m²");
  const [location, setLocation] = React.useState("Klaten");
  const [budgetTier, setBudgetTier] = React.useState("Standar Premium (Disesuaikan RAB)");
  const [timeline, setTimeline] = React.useState("3 – 6 Bulan ke Depan");
  const [clientName, setClientName] = React.useState("");
  const [clientPhone, setClientPhone] = React.useState("");
  const [clientEmail, setClientEmail] = React.useState("");
  const [additionalNotes, setAdditionalNotes] = React.useState("");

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
    "Renovasi & Restorasi Bangunan",
    "Custom Sanctuary / Pavilion",
  ];

  const areaOptions = [
    "Di bawah 200 m²",
    "200 – 500 m²",
    "500 – 1.000 m²",
    "Lebih dari 1.000 m²",
    "Belum Ditentukan (Menunggu Survei)",
  ];

  const locationOptions = [
    "Klaten & Sekitarnya",
    "Solo / Surakarta",
    "Sleman / Yogyakarta",
    "Semarang & Jawa Tengah Lainnya",
    "Luar Jawa Tengah",
  ];

  const budgetOptions = [
    "Standar Premium (Disesuaikan RAB)",
    "Medium Exclusive",
    "High-End Luxury Turnkey",
    "Perlu Bantuan Estimasi Awal",
  ];

  const timelineOptions = [
    "Segera (1 – 2 Bulan ke depan)",
    "3 – 6 Bulan ke Depan",
    "Perencanaan Jangka Panjang (> 6 Bulan)",
    "Masih Studi Kelayakan Lahan",
  ];

  const formattedWhatsAppText = `Halo MKF Architect, saya ingin mengajukan brief proyek dan konsultasi:

• *Nama Klien*: ${clientName || "Calon Klien"}
• *Layanan Utama*: ${selectedService}
• *Tipe Proyek*: ${projectType}
• *Estimasi Luas*: ${estimatedArea}
• *Lokasi Tapak*: ${location}
• *Target Waktu*: ${timeline}
• *Estimasi Budget*: ${budgetTier}
${clientPhone ? `• *No. WhatsApp*: ${clientPhone}` : ""}
${clientEmail ? `• *Email*: ${clientEmail}` : ""}
${additionalNotes ? `• *Catatan / Kebutuhan Ruang*: ${additionalNotes}` : ""}

Mohon konfirmasi ketersediaan jadwal konsultasi tatap muka di studio / online. Terima kasih.`;

  const directWhatsAppUrl = formatWhatsAppUrl(
    studioConfig.contact.whatsapp,
    formattedWhatsAppText
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(directWhatsAppUrl, "_blank");
  };

  return (
    <div className="min-h-screen bg-[#08090C] text-[#F4F4F6]">
      <Navbar />

      {/* Page Header */}
      <section className="pt-36 sm:pt-44 pb-12 bg-[#0B0C10] border-b border-white/10 relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono text-[#60A5FA] uppercase tracking-[0.2em]">
            <Link href="/" className="hover:text-white transition-colors">
              Beranda
            </Link>
            <span className="text-stone-500">/</span>
            <span className="text-stone-300">Brief &amp; Konsultasi</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light text-white tracking-tight leading-tight">
            Mulai Rencana{" "}
            <span className="italic text-[#60A5FA]">Proyek Anda.</span>
          </h1>

          <p className="text-base text-stone-300 font-light max-w-2xl leading-relaxed">
            Isi formulir parameter proyek di bawah ini. Tim arsitek MKF akan
            mempelajari brief Anda dan menyiapkan analisis awal sebelum sesi
            konsultasi.
          </p>
        </div>
      </section>

      {/* Main Form & Studio Colophon Spread */}
      <main className="py-16 sm:py-24 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Interactive Brief Builder Form */}
          <div className="lg:col-span-8 bg-white/[0.02] border border-white/10 p-6 sm:p-10 shadow-2xl space-y-8">
            <div className="border-b border-white/10 pb-5">
              <span className="text-xs font-mono tracking-[0.2em] uppercase text-[#60A5FA] font-bold block">
                [ FORMULIR BRIEF SPASIAL ]
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-white mt-1 font-light">
                Parameter &amp; Kebutuhan Ruang
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* 1. Layanan Utama */}
              <div className="space-y-3">
                <label className="block text-xs font-mono uppercase tracking-widest text-stone-300 font-semibold">
                  1. Pilih Disiplin / Layanan Utama *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {serviceOptions.map((srv) => {
                    const isSelected = selectedService === srv;
                    return (
                      <button
                        key={srv}
                        type="button"
                        onClick={() => setSelectedService(srv)}
                        className={`p-3.5 text-left text-xs transition-all border font-light ${
                          isSelected
                            ? "bg-white/[0.08] border-[#3B82F6] text-white shadow-sm"
                            : "bg-white/[0.01] border-white/10 text-stone-400 hover:bg-white/[0.03] hover:border-white/20"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span>{srv}</span>
                          {isSelected && (
                            <CheckCircle2 className="w-4 h-4 text-[#60A5FA] shrink-0" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Tipe Proyek */}
              <div className="space-y-3">
                <label className="block text-xs font-mono uppercase tracking-widest text-stone-300 font-semibold">
                  2. Tipologi Proyek *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {projectTypeOptions.map((type) => {
                    const isSelected = projectType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setProjectType(type)}
                        className={`p-3.5 text-left text-xs transition-all border font-light ${
                          isSelected
                            ? "bg-white/[0.08] border-[#3B82F6] text-white shadow-sm"
                            : "bg-white/[0.01] border-white/10 text-stone-400 hover:bg-white/[0.03] hover:border-white/20"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span>{type}</span>
                          {isSelected && (
                            <CheckCircle2 className="w-4 h-4 text-[#60A5FA] shrink-0" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Estimasi Luas & Lokasi */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="block text-xs font-mono uppercase tracking-widest text-stone-300 font-semibold">
                    3. Estimasi Luas Bangunan
                  </label>
                  <select
                    value={estimatedArea}
                    onChange={(e) => setEstimatedArea(e.target.value)}
                    className="w-full p-3.5 text-xs bg-[#0B0C10] border border-white/15 text-stone-200 focus:border-[#3B82F6] focus:outline-none"
                  >
                    {areaOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#0B0C10] text-stone-200">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-mono uppercase tracking-widest text-stone-300 font-semibold">
                    4. Lokasi Tapak Proyek
                  </label>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full p-3.5 text-xs bg-[#0B0C10] border border-white/15 text-stone-200 focus:border-[#3B82F6] focus:outline-none"
                  >
                    {locationOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#0B0C10] text-stone-200">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 4. Target Timeline & Budget Tier */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="block text-xs font-mono uppercase tracking-widest text-stone-300 font-semibold">
                    5. Target Waktu Memulai
                  </label>
                  <select
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="w-full p-3.5 text-xs bg-[#0B0C10] border border-white/15 text-stone-200 focus:border-[#3B82F6] focus:outline-none"
                  >
                    {timelineOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#0B0C10] text-stone-200">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-mono uppercase tracking-widest text-stone-300 font-semibold">
                    6. Ekspektasi Anggaran / RAB
                  </label>
                  <select
                    value={budgetTier}
                    onChange={(e) => setBudgetTier(e.target.value)}
                    className="w-full p-3.5 text-xs bg-[#0B0C10] border border-white/15 text-stone-200 focus:border-[#3B82F6] focus:outline-none"
                  >
                    {budgetOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#0B0C10] text-stone-200">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 5. Data Kontak Klien */}
              <div className="space-y-4 pt-4 border-t border-white/10">
                <span className="text-xs font-mono tracking-widest uppercase text-stone-300 font-semibold block">
                  Informasi Klien
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-stone-400 mb-1">
                      Nama Lengkap / Nama Panggilan *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Bapak Arya / Ibu Maya"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full p-3.5 text-xs bg-[#0B0C10] border border-white/15 text-stone-200 focus:border-[#3B82F6] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-stone-400 mb-1">
                      Nomor WhatsApp Aktif *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="0812xxxxxxxx"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      className="w-full p-3.5 text-xs bg-[#0B0C10] border border-white/15 text-stone-200 focus:border-[#3B82F6] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-stone-400 mb-1">
                    Alamat Email (Opsional)
                  </label>
                  <input
                    type="email"
                    placeholder="email@example.com"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    className="w-full p-3.5 text-xs bg-[#0B0C10] border border-white/15 text-stone-200 focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-stone-400 mb-1">
                    Ceritakan Visi atau Kebutuhan Khusus Ruang Anda
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Contoh: Kami menginginkan hunian tropis 2 lantai dengan inner garden, bukaan cahaya alami melimpah, 4 kamar tidur..."
                    value={additionalNotes}
                    onChange={(e) => setAdditionalNotes(e.target.value)}
                    className="w-full p-3.5 text-xs bg-[#0B0C10] border border-white/15 text-stone-200 focus:border-[#3B82F6] focus:outline-none resize-none leading-relaxed"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-4 bg-white text-stone-950 hover:bg-stone-200 text-xs font-mono uppercase tracking-[0.2em] font-semibold transition-all shadow-xl flex items-center justify-center gap-2.5"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Kirim Brief &amp; Mulai Konsultasi WhatsApp</span>
                </button>
                <p className="text-center text-[11px] text-stone-400 mt-2.5 font-mono">
                  Sistem akan otomatis menyusun brief Anda dan membukanya di WhatsApp studio resmi.
                </p>
              </div>
            </form>
          </div>

          {/* Right: Studio Colophon, Location & FAQ */}
          <div className="lg:col-span-4 space-y-6">
            {/* Studio Info Card */}
            <div className="p-6 sm:p-8 bg-white/[0.02] border border-white/10 space-y-6">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 border border-white/20 bg-stone-900">
                  <Image
                    src="/logo.png"
                    alt="MKF Logo"
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <span className="font-editorial text-lg text-white font-bold tracking-wider block">
                    MKF ARCHITECT
                  </span>
                  <span className="text-[10px] font-mono text-[#60A5FA] uppercase font-bold">
                    Studio &amp; Workshop
                  </span>
                </div>
              </div>

              <div className="space-y-4 text-xs font-mono text-stone-300 pt-2 border-t border-white/10">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-stone-500 block text-[10px]">ALAMAT STUDIO</span>
                    <span className="text-stone-300 font-sans">{studioConfig.location.formattedAddress}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-stone-500 block text-[10px]">JAM OPERASIONAL</span>
                    <span className="text-stone-300">{studioConfig.contact.workingHours}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-stone-500 block text-[10px]">WHATSAPP DIRECT</span>
                    <span className="text-stone-300">{studioConfig.contact.whatsappFormatted}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-stone-500 block text-[10px]">EMAIL RESMI</span>
                    <span className="text-stone-300">{studioConfig.contact.email}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 space-y-3">
                {/* Embedded Google Maps */}
                <div className="relative w-full aspect-[4/3] overflow-hidden border border-white/10">
                  <iframe
                    src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15813.8!2d${studioConfig.location.geo.longitude}!3d${studioConfig.location.geo.latitude}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a43fa41dbab49%3A0xc3c23c44e34ab1e6!2sKlaten%2C%20Kec.%20Klaten%20Tengah%2C%20Kabupaten%20Klaten%2C%20Jawa%20Tengah!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid`}
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(0.9) brightness(0.8)" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Lokasi Studio MKF Architect - Klaten, Jawa Tengah"
                    className="absolute inset-0"
                  />
                </div>

                {/* Directions Link */}
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${studioConfig.location.geo.latitude},${studioConfig.location.geo.longitude}&travelmode=driving`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/20 text-stone-300 text-xs font-mono uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#3B82F6]" />
                  <span>Buka Petunjuk Arah di Google Maps</span>
                </a>
              </div>
            </div>

            {/* Consultation Governance FAQ */}
            <div className="p-6 bg-white/[0.02] border border-white/10 space-y-4 text-xs">
              <span className="text-[10px] font-mono tracking-widest uppercase text-[#60A5FA] font-bold block">
                FAQ KONSULTASI AWAL
              </span>

              <div className="space-y-3 text-stone-300 font-light leading-relaxed">
                <div>
                  <strong className="text-white block font-medium">Apakah konsultasi awal berbayar?</strong>
                  <p className="text-[11px] text-stone-400 mt-0.5">
                    Sesi diskusi konsep awal dan studi kelayakan tapak bebas biaya (free consultation).
                  </p>
                </div>
                <div>
                  <strong className="text-white block font-medium">Apakah melayani luar Klaten?</strong>
                  <p className="text-[11px] text-stone-400 mt-0.5">
                    Ya, kami aktif menangani proyek di Solo Raya, Jogja/Sleman, Semarang, hingga seluruh Jawa Tengah.
                  </p>
                </div>
                <div>
                  <strong className="text-white block font-medium">Bagaimana jika belum punya lahan?</strong>
                  <p className="text-[11px] text-stone-400 mt-0.5">
                    Tim arsitek kami dapat membantu memberikan analisis potensi lahan sebelum Anda membelinya.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
