"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, MapPin, Clock, Phone, Mail } from "lucide-react";
import { studioConfig } from "@/data/studioConfig";
import { formatWhatsAppUrl } from "@/lib/utils";

export function CTASection() {
  const directWhatsAppUrl = formatWhatsAppUrl(
    studioConfig.contact.whatsapp,
    "Halo MKF Architect, saya ingin berdiskusi mengenai rencana pembangunan / desain ruang di Klaten / Solo Raya."
  );

  return (
    <section className="py-28 sm:py-36 lg:py-44 bg-[#0B0C10] text-[#F4F4F6] border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Monumental heading */}
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/15 text-stone-300 text-xs font-mono uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" />
              <span>KONSULTASI AWAL BEBAS BIAYA</span>
            </div>

            <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light text-white leading-[1.08] tracking-tight">
              Have a Project{" "}
              <span className="italic text-[#60A5FA] block sm:inline">
                in Mind?
              </span>
            </h2>

            <p className="text-base sm:text-lg text-stone-300 font-light leading-relaxed max-w-xl">
              Ceritakan visi dan kebutuhan ruang keluarga Anda. Tim arsitek MKF
              siap membantu menganalisis potensi lahan, estimasi anggaran RAB, dan
              sketsa tata ruang awal.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-start gap-4 pt-4">
              <Link
                href="/contact"
                className="px-8 py-4 bg-white text-stone-950 hover:bg-stone-200 text-xs font-mono uppercase tracking-[0.2em] font-semibold transition-all shadow-xl flex items-center gap-2"
              >
                <span>Isi Brief &amp; Konsultasi</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/20 hover:border-white text-white text-xs font-mono uppercase tracking-[0.2em] transition-all flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp Studio Direct</span>
              </a>
            </div>
          </div>

          {/* Right: Studio metadata card */}
          <div className="lg:col-span-4 p-8 bg-white/[0.02] border border-white/10 space-y-6">
            <span className="text-[10px] font-mono tracking-widest uppercase text-[#60A5FA] block font-semibold">
              STUDIO &amp; KANTOR PUSAT
            </span>

            <div className="space-y-4 text-xs font-mono text-stone-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                <span className="text-stone-200 font-sans">{studioConfig.location.formattedAddress}</span>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                <span>Jam Kerja: {studioConfig.contact.workingHours}</span>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                <span>WhatsApp: {studioConfig.contact.whatsappFormatted}</span>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                <span>Email: {studioConfig.contact.email}</span>
              </div>
            </div>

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

            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${studioConfig.location.geo.latitude},${studioConfig.location.geo.longitude}&travelmode=driving`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/20 text-stone-300 text-xs font-mono uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
            >
              <MapPin className="w-3.5 h-3.5 text-[#3B82F6]" />
              <span>Petunjuk Arah ke Studio</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
