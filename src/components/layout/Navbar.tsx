"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { studioConfig } from "@/data/studioConfig";

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Portofolio", href: "/projects" },
    { label: "Studio", href: "/about" },
    { label: "Layanan", href: "/services" },
    { label: "Metodologi", href: "/process" },
    { label: "Konsultasi", href: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "py-3.5 bg-[#08090C]/95 backdrop-blur-xl border-b border-white/10 shadow-2xl text-white"
            : "py-6 bg-gradient-to-b from-black/80 via-black/40 to-transparent text-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Logo Brand matching MKF Logo */}
          <Link href="/" className="flex items-center gap-3.5 group">
            <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 border border-white/20 bg-stone-900 shadow-md group-hover:border-[#3B82F6] transition-colors">
              <Image
                src="/logo.png"
                alt="MKF Architect Logo"
                fill
                sizes="40px"
                className="object-cover"
                priority
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-editorial text-lg sm:text-xl font-bold tracking-[0.2em] text-white block group-hover:text-[#60A5FA] transition-colors">
                  MKF ARCHITECT
                </span>
              </div>
              <span className="text-[9px] font-mono tracking-[0.14em] uppercase text-stone-400 block -mt-0.5">
                {studioConfig.disciplinesFormatted}
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-xs font-mono tracking-[0.18em] uppercase transition-colors relative py-1 ${
                    isActive
                      ? "text-white font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#3B82F6]"
                      : "text-stone-300 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA Button -> Link to /contact (Suba-Arch Style Sleek Button) */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="/contact"
              className="px-5 py-2.5 bg-white/10 hover:bg-white text-white hover:text-black border border-white/25 hover:border-white text-xs font-mono uppercase tracking-[0.16em] font-medium transition-all duration-300 flex items-center gap-2 shadow-sm"
            >
              <span>Mulai Konsultasi</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-white hover:text-[#60A5FA] lg:hidden"
            aria-label="Toggle Navigation"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#08090C]/98 backdrop-blur-2xl flex flex-col justify-between p-8 pt-28 lg:hidden text-white shadow-2xl">
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono tracking-[0.25em] text-[#60A5FA] uppercase font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#3B82F6]" />
              <span>MENU NAVIGASI</span>
            </div>
            <div className="flex flex-col space-y-4 pt-2">
              <Link
                href="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-serif text-2xl tracking-wide text-stone-200 hover:text-white transition-colors flex items-center justify-between border-b border-white/10 pb-3"
              >
                <span>Beranda</span>
                <span className="text-xs font-mono text-[#60A5FA]">00</span>
              </Link>
              {navLinks.map((link, idx) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-serif text-2xl tracking-wide text-stone-200 hover:text-white transition-colors flex items-center justify-between border-b border-white/10 pb-3"
                >
                  <span>{link.label}</span>
                  <span className="text-xs font-mono text-[#60A5FA]">0{idx + 1}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-4 pt-8">
            <Link
              href="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full py-4 bg-white text-stone-950 hover:bg-stone-200 font-semibold text-xs font-mono uppercase tracking-[0.2em] flex items-center justify-center gap-2 shadow-lg"
            >
              <span>Mulai Konsultasi Gratis</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <p className="text-center text-[11px] font-mono text-stone-400">
              Studio Klaten · {studioConfig.contact.whatsappFormatted}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
