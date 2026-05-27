import Link from "next/link";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Catering", href: "/catering" },
  { label: "Events", href: "/events" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0F0F0F] border-t border-[#A8884A]/10" role="contentinfo">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

          {/* Brand */}
          <div>
            {/*
              ── STAMP LOGO SLOT ─────────────────────────────────────────
              1. Copy logo  →  /public/images/logo-stamp.png
              2. Replace this div with:
                 import Image from "next/image";
                 <div className="w-12 h-12 relative mb-4">
                   <Image src="/images/logo-stamp.png" alt="Pompeii's" fill className="object-contain opacity-70" />
                 </div>
              ─────────────────────────────────────────────────────────── */}
            <div
              className="w-10 h-10 border border-dashed border-[#A8884A]/25 flex items-center justify-center mb-4"
              title="Add logo-stamp.png to /public/images/"
            >
              <svg className="w-4 h-4 text-[#A8884A]/25" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h2
              className="text-xl font-light tracking-[0.18em] text-[#A8884A] uppercase mb-1"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              Pompeii&apos;s
            </h2>
            <p className="text-white/25 text-[9px] tracking-[0.25em] uppercase mb-5">
              Pizzeria &amp; Italian Eatery
            </p>
            <p className="text-white/40 text-xs leading-relaxed max-w-xs mb-4" style={{ fontFamily: "var(--font-sans)" }}>
              Family-owned since 2002. The best Italian food in the Blue Water Area — made fresh every day.
            </p>
            <p
              className="text-[#A8884A]/50 text-xs italic"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              &ldquo;Freshest and homemade as possible.&rdquo;
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-[9px] uppercase tracking-[0.3em] text-white/25 mb-5">Navigation</p>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[10px] uppercase tracking-[0.2em] text-white/35 hover:text-[#A8884A] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[9px] uppercase tracking-[0.3em] text-white/25 mb-5">Contact &amp; Hours</p>
            <div className="space-y-4 text-xs" style={{ fontFamily: "var(--font-sans)" }}>
              <div>
                <p className="text-[9px] uppercase tracking-[0.2em] text-white/20 mb-1">Address</p>
                <p className="text-white/40">1120 Military St<br />Port Huron, MI 48060</p>
              </div>
              <div>
                <p className="text-[9px] uppercase tracking-[0.2em] text-white/20 mb-1">Phone</p>
                <a href="tel:+18109663400" className="text-white/40 hover:text-[#A8884A] transition-colors">
                  (810) 966-3400
                </a>
              </div>
              <div>
                <p className="text-[9px] uppercase tracking-[0.2em] text-white/20 mb-1">Email</p>
                <a href="mailto:pompeiis@sbcglobal.net" className="text-white/40 hover:text-[#A8884A] transition-colors break-all">
                  pompeiis@sbcglobal.net
                </a>
              </div>
              <div>
                <p className="text-[9px] uppercase tracking-[0.2em] text-white/20 mb-1.5">Hours</p>
                <p className="text-white/30 text-[10px]">Mon–Wed &nbsp;11am – 9pm</p>
                <p className="text-white/30 text-[10px]">Thursday &nbsp;11am – 10pm</p>
                <p className="text-white/30 text-[10px]">Fri–Sat &nbsp;&nbsp;&nbsp;11am – 11pm</p>
                <p className="text-white/30 text-[10px]">Sunday &nbsp;&nbsp;&nbsp;12pm – 9pm</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#A8884A]/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/20 text-[9px] tracking-[0.15em] uppercase">
            &copy; {new Date().getFullYear()} Pompeii&apos;s Pizzeria &amp; Italian Eatery
          </p>
          <p className="text-white/15 text-[9px] tracking-[0.15em] uppercase">
            #6 of 104 · Tripadvisor 4.5
          </p>
        </div>
      </div>
    </footer>
  );
}
