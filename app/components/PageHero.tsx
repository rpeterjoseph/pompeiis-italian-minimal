interface PageHeroProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
}

export default function PageHero({ title, subtitle, eyebrow }: PageHeroProps) {
  return (
    <section
      className="relative pt-36 pb-20 text-center bg-[#0F0F0F]"
      aria-label="Page hero"
    >
      <div className="relative z-10 max-w-3xl mx-auto px-6">
        {eyebrow && (
          <p className="text-[9px] uppercase tracking-[0.4em] text-[#A8884A]/70 mb-6">
            {eyebrow}
          </p>
        )}
        <h1
          className="text-5xl sm:text-6xl md:text-7xl font-light text-white mb-6 leading-[1.0]"
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          {title}
        </h1>
        <div className="flex items-center justify-center gap-4 mb-5">
          <div className="h-px w-10 bg-[#A8884A]/40" />
          <div className="w-1 h-1 bg-[#A8884A]/50" />
          <div className="h-px w-10 bg-[#A8884A]/40" />
        </div>
        {subtitle && (
          <p
            className="text-white/40 text-sm leading-relaxed tracking-wide"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
