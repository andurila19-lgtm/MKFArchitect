"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Instagram, MessageCircle, Mail, MapPin, ArrowUp, ArrowUpRight } from "lucide-react";
import { studioConfig } from "@/data/studioConfig";
import { formatWhatsAppUrl } from "@/lib/utils";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const whatsappUrl = formatWhatsAppUrl(
    studioConfig.contact.whatsapp,
    "Halo MKF Architect, saya ingin bertanya seputar layanan studio Anda."
  );

  return (
    <footer className="bg-[#08090C] text-stone-400 border-t border-white/10 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-16">
        {/* Top Tier */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Col */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3.5">
              <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 border border-white/20 bg-stone-900">
                <Image
                  src="/logo.png"
                  alt="MKF Architect Logo"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-editorial text-xl font-bold tracking-[0.2em] text-white block">
                    MKF ARCHITECT
                  </span>
                </div>
                <span className="text-[10px] font-mono tracking-[0.14em] uppercase text-stone-400 block mt-0.5 font-bold">
                  {studioConfig.disciplinesFormatted}
                </span>
              </div>
            </div>

            <p className="font-serif italic text-lg text-stone-300 max-w-md">
              &ldquo;{studioConfig.tagline}&rdquo;
            </p>

            <p className="text-xs text-stone-400 font-light leading-relaxed max-w-sm">
              Studio perancangan arsitektur, interior, dan kontraktor berbasis di
              Klaten, Jawa Tengah. Menghadirkan karya spasial berkarakter dengan
              presisi eksekusi nyata.
            </p>

            {/* Social Buttons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/5 hover:bg-white hover:text-black border border-white/15 flex items-center justify-center text-stone-300 transition-all"
                aria-label="WhatsApp MKF Architect"
              >
                <MessageCircle className="w-4 h-4" />
              </a>

              <a
                href={studioConfig.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/5 hover:bg-white hover:text-black border border-white/15 flex items-center justify-center text-stone-300 transition-all"
                aria-label="Instagram MKF Architect"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href={`mailto:${studioConfig.contact.email}`}
                className="w-10 h-10 bg-white/5 hover:bg-white hover:text-black border border-white/15 flex items-center justify-center text-stone-300 transition-all"
                aria-label="Email MKF Architect"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Nav Links */}
          <div className="lg:col-span-3 space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-white block font-semibold">
              HALAMAN UTAMA
            </span>
            <ul className="space-y-2.5 text-xs font-mono text-stone-400">
              <li>
                <Link href="/projects" className="hover:text-white transition-colors flex items-center justify-between group">
                  <span>Portofolio Karya</span>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors flex items-center justify-between group">
                  <span>Profil Studio</span>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors flex items-center justify-between group">
                  <span>Layanan &amp; Disiplin</span>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                </Link>
              </li>
              <li>
                <Link href="/process" className="hover:text-white transition-colors flex items-center justify-between group">
                  <span>Metodologi 5 Fase</span>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors flex items-center justify-between group">
                  <span>Brief &amp; Konsultasi</span>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Location & Hours */}
          <div className="lg:col-span-4 space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-white block font-semibold">
              STUDIO &amp; WORKSHOP
            </span>
            <div className="text-xs font-mono text-stone-400 space-y-2">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                <span className="text-stone-300 font-sans">{studioConfig.location.formattedAddress}</span>
              </div>
              <div className="pt-1">
                Jam Operasional: {studioConfig.contact.workingHours}
              </div>
              <div>
                WhatsApp: {studioConfig.contact.whatsappFormatted}
              </div>
              <div className="pt-2">
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${studioConfig.location.geo.latitude},${studioConfig.location.geo.longitude}&travelmode=driving`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#60A5FA] hover:underline underline-offset-4"
                >
                  <span>Buka di Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Tier */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-stone-500">
          <div>
            © {new Date().getFullYear()} {studioConfig.name}. All Rights Reserved.
          </div>

          <div className="hidden md:block">
            KLATEN [{studioConfig.location.geo.latitude.toFixed(4)}, {studioConfig.location.geo.longitude.toFixed(4)}]
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-stone-400 hover:text-white transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
