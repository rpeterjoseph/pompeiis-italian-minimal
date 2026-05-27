
export default function About() {
  const highlights = [
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
      title: "Family Owned",
      description: "A true family restaurant — every guest treated like one of our own since 2002.",
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
        </svg>
      ),
      title: "Stone-Oven Pizzas",
      description: "Hand-tossed dough cooked to perfection in stone ovens with our signature cheeses.",
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      title: "Freshest & Homemade",
      description: "Every sauce, pasta, and meatball made from scratch with time-honored recipes.",
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      ),
      title: "#6 of 104 in Port Huron",
      description: "Consistently top-rated on Tripadvisor with 179 reviews and a 4.5-star rating.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-white" aria-label="About Pompeii's">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left: text */}
          <div>
            <p className="text-[9px] uppercase tracking-[0.4em] text-[#A8884A]/60 mb-6">Our Story</p>
            <h2
              className="text-4xl sm:text-5xl font-light text-[#0F0F0F] mb-5 leading-tight"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              A Family Tradition
              <br />
              <em className="text-[#A8884A] not-italic">Since 2002</em>
            </h2>
            <div className="w-12 h-px bg-[#A8884A]/30 mb-8" />

            <blockquote className="border-l border-[#A8884A]/40 pl-5 mb-7">
              <p
                className="text-lg font-light text-[#0F0F0F]/70 italic"
                style={{ fontFamily: "var(--font-display), serif" }}
              >
                &ldquo;Consistency, Great Food &amp; Great Service.&rdquo;
              </p>
              <footer
                className="text-[9px] uppercase tracking-[0.2em] text-[#6B6B6B] mt-2"
                style={{ fontStyle: "normal" }}
              >
                — The Pompeii&apos;s Promise
              </footer>
            </blockquote>

            <div className="space-y-4 text-[#6B6B6B] text-sm leading-relaxed mb-8" style={{ fontFamily: "var(--font-sans)" }}>
              <p>
                Pompeii&apos;s Pizzeria &amp; Italian Eatery has been a cornerstone of the Port Huron dining
                scene since 2002. Our mission: serve the freshest and most homemade Italian food possible, every single day.
              </p>
              <p>
                From hand-tossed stone-oven pizzas and hearty lasagna, to delicate veal scaloppini
                and fresh grouper dishes — every item is prepared fresh in our kitchen using quality ingredients.
              </p>
              <p>
                Whether you&apos;re joining us for a family dinner, planning a private event for up to 120 guests,
                or stopping in for a bowl of our famous Chicken Florentine soup — Pompeii&apos;s is your home for authentic Italian.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="tel:+18109663400"
                className="bg-[#0F0F0F] hover:bg-[#A8884A] text-white text-[9px] uppercase tracking-[0.25em] px-7 py-3 transition-colors duration-300"
              >
                Call Us
              </a>
              <a
                href="/about"
                className="border border-[#0F0F0F]/20 hover:border-[#A8884A] text-[#0F0F0F]/60 hover:text-[#A8884A] text-[9px] uppercase tracking-[0.25em] px-7 py-3 transition-colors duration-300"
              >
                Our Story
              </a>
            </div>
          </div>

          {/* Right: photo + highlights */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80"
              alt="Pompeii's dining room interior"
              className="w-full h-56 object-cover mb-5"
            />
            <div className="grid grid-cols-2 gap-px bg-gray-100">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="bg-white p-5"
                >
                  <div className="w-8 h-8 flex items-center justify-center text-[#A8884A] mb-3">
                    {item.icon}
                  </div>
                  <h3
                    className="text-[#0F0F0F] text-xl font-light mb-1.5"
                    style={{ fontFamily: "var(--font-display), serif" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-[#6B6B6B] text-xs leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
