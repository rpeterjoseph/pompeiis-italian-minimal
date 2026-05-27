"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Catering", href: "/catering" },
  { label: "Events", href: "/events" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-[#0F0F0F] border-b border-[#A8884A]/15"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Brand */}
          <Link href="/" className="flex items-center gap-3" aria-label="Pompeii's Pizzeria home">
            {/*
              ── ICON LOGO SLOT ───────────────────────────────────────────
              1. Copy logo  →  /public/images/logo-icon.png
              2. Replace this div with:
                 import Image from "next/image";
                 <Image src="/images/logo-icon.png" width={28} height={28} alt="Pompeii's" className="object-contain" />
              ─────────────────────────────────────────────────────────── */}
            <div
              className="w-7 h-7 border border-dashed border-[#A8884A]/40 flex items-center justify-center flex-shrink-0"
              title="Add logo-icon.png to /public/images/"
            >
              <svg className="w-3.5 h-3.5 text-[#A8884A]/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <span
              className="text-base font-light tracking-[0.22em] text-white uppercase"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              Pompeii&apos;s
            </span>
            <span className="hidden lg:inline text-[9px] text-white/25 tracking-[0.2em] uppercase border-l border-white/10 pl-3 ml-0.5">
              Pizzeria &amp; Italian Eatery
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[9px] uppercase tracking-[0.28em] font-medium transition-colors duration-200 ${
                  isActive(link.href)
                    ? "text-[#A8884A]"
                    : "text-white/40 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="w-px h-3 bg-white/10" />
            <a
              href="tel:+18109663400"
              className="text-[9px] uppercase tracking-[0.22em] text-[#A8884A]/70 hover:text-[#A8884A] transition-colors duration-200"
            >
              (810) 966-3400
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white/40 hover:text-white p-3 -mr-3 transition-colors"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#0F0F0F] border-t border-[#A8884A]/10 px-6 pb-6 pt-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`block py-4 text-[9px] uppercase tracking-[0.28em] border-b border-white/5 transition-colors ${
                isActive(link.href)
                  ? "text-[#A8884A]"
                  : "text-white/40 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="tel:+18109663400"
            className="mt-4 block py-4 text-[9px] uppercase tracking-[0.22em] text-[#A8884A]"
          >
            (810) 966-3400
          </a>
        </div>
      )}
    </nav>
  );
}
