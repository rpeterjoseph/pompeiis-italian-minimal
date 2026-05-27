export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0F0F0F]"
      aria-label="Hero section"
    >
      {/*
        ── HERO BACKGROUND PHOTO SLOT ───────────────────────────────────
        Add a full-bleed restaurant/food photo here:
        1. Copy photo  →  /public/images/hero-bg.jpg
        2. Add `import Image from "next/image";` at top of file
        3. Replace this comment block with:
           <Image
             src="/images/hero-bg.jpg"
             alt="Pompeii's Pizzeria interior"
             fill
             className="object-cover object-center z-0 opacity-30"
             priority
           />
        ─────────────────────────────────────────────────────────────── */}

      <div className="relative z-10 text-center px-6 sm:px-8 max-w-4xl mx-auto pt-20">

        {/*
          ── STAMP LOGO SLOT ─────────────────────────────────────────────
          1. Copy logo  →  /public/images/logo-stamp.png
          2. Replace this div with:
             import Image from "next/image";
             <div className="mb-10 mx-auto w-24 h-24 relative">
               <Image src="/images/logo-stamp.png" alt="Pompeii's" fill className="object-contain opacity-80" />
             </div>
          ─────────────────────────────────────────────────────────────── */}
        <div
          className="w-20 h-20 border border-dashed border-[#A8884A]/30 flex flex-col items-center justify-center mb-10 mx-auto"
          title="Add logo-stamp.png to /public/images/"
        >
          <svg className="w-5 h-5 text-[#A8884A]/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="text-[#A8884A]/25 text-[8px] mt-1 tracking-[0.2em] uppercase">Logo</span>
        </div>

        {/* Eyebrow */}
        <div className="flex items-center justify-center gap-5 mb-8">
          <div className="h-px w-12 bg-[#A8884A]/50" />
          <span className="text-[#A8884A] text-[9px] tracking-[0.4em] uppercase">
            Est. 2002 &nbsp;&middot;&nbsp; Port Huron, MI
          </span>
          <div className="h-px w-12 bg-[#A8884A]/50" />
        </div>

        <h1
          className="text-6xl sm:text-7xl md:text-8xl font-light text-white mb-6 leading-[0.95] tracking-[-0.01em]"
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          Pompeii&apos;s
          <br />
          <em className="text-[#A8884A] not-italic font-light">Pizzeria</em>
          <span className="text-white font-light"> &amp; Italian Eatery</span>
        </h1>

        {/* Thin gold rule */}
        <div className="w-16 h-px bg-[#A8884A]/40 mx-auto mb-6" />

        <p
          className="text-white/50 text-lg sm:text-xl font-light tracking-wide mb-2"
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          The Best Italian Food in the Blue Water Area
        </p>
        <p className="text-[9px] text-[#A8884A]/60 mb-12 tracking-[0.35em] uppercase">
          Stone-Oven Pizza &nbsp;&middot;&nbsp; Homemade Pasta &nbsp;&middot;&nbsp; Full Bar &nbsp;&middot;&nbsp; Catering
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <a
            href="/menu"
            className="bg-[#A8884A] hover:bg-[#B89A5C] text-white text-[10px] uppercase tracking-[0.25em] px-8 py-3.5 transition-colors duration-300"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            View Menu
          </a>
          <a
            href="tel:+18109663400"
            className="border border-white/20 hover:border-[#A8884A]/60 text-white/60 hover:text-white text-[10px] uppercase tracking-[0.25em] px-8 py-3.5 transition-colors duration-300"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Reserve a Table
          </a>
        </div>

        {/* Info row */}
        <div className="flex flex-wrap justify-center gap-8 text-[9px] uppercase tracking-[0.2em] text-white/25">
          <span>1120 Military St, Port Huron, MI</span>
          <span className="text-[#A8884A]/40">&middot;</span>
          <span>(810) 966-3400</span>
          <span className="text-[#A8884A]/40">&middot;</span>
          <span>Open 7 Days</span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-1.5">
          <div className="w-px h-8 bg-gradient-to-b from-transparent to-[#A8884A]/40" />
          <div className="w-1 h-1 rounded bg-[#A8884A]/40" />
        </div>
      </div>
    </section>
  );
}
