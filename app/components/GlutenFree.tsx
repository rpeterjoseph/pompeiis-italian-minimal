const gfOptions = [
  {
    title: "Gluten-Free Pizza",
    description: "Full pizza lineup on a dedicated gluten-free crust — same great taste, no wheat.",
  },
  {
    title: "GF Garlic Cheese Bread",
    description: "Fan-favorite garlic cheese bread available on a gluten-free base.",
  },
  {
    title: "Rice Pasta",
    description: "Swap any pasta dish to rice pasta for our Alfredo, marinara, and more.",
  },
  {
    title: "Over Fresh Spinach",
    description: "Many entrées can be served over a bed of fresh spinach instead of pasta.",
  },
  {
    title: "GF Beer",
    description: "We carry Redbridge, a sorghum-based gluten-free beer, for our GF guests.",
  },
];

export default function GlutenFree() {
  return (
    <section
      id="gluten-free"
      className="py-24 bg-[#0F0F0F]"
      aria-label="Gluten-free options"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-[9px] uppercase tracking-[0.4em] text-[#A8884A]/60 mb-5">
            Dietary Options
          </p>
          <h2
            className="text-4xl sm:text-5xl font-light text-white mb-5"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Gluten-Free <em className="text-[#A8884A] not-italic">Friendly</em>
          </h2>
          <div className="w-12 h-px bg-[#A8884A]/30 mx-auto mb-5" />
          <p
            className="text-white/35 max-w-xl mx-auto text-sm leading-relaxed"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Everyone deserves a great Italian meal. We offer a variety of gluten-free options so all guests can enjoy the food they love.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-[#A8884A]/10">
          {gfOptions.map((option) => (
            <div
              key={option.title}
              className="bg-[#0F0F0F] hover:bg-[#1A1A1A] transition-colors duration-200 p-6 text-center"
            >
              <h3
                className="text-white/80 text-base font-light mb-3"
                style={{ fontFamily: "var(--font-display), serif" }}
              >
                {option.title}
              </h3>
              <p
                className="text-white/30 text-xs leading-relaxed"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {option.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <p
            className="text-white/25 text-xs mb-5 tracking-wide"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Please inform your server of any dietary restrictions.
          </p>
          <a
            href="tel:+18109663400"
            className="inline-block border border-[#A8884A]/30 hover:border-[#A8884A] text-[#A8884A]/70 hover:text-[#A8884A] text-[9px] uppercase tracking-[0.28em] px-8 py-3 transition-colors duration-300"
          >
            Ask About Options
          </a>
        </div>
      </div>
    </section>
  );
}
