import Hero from "./components/Hero";
import About from "./components/About";
import IncludedBanner from "./components/IncludedBanner";
import Reviews from "./components/Reviews";
import GlutenFree from "./components/GlutenFree";
import Link from "next/link";

const featuredDishes = [
  {
    name: "Fettuccine Carbonara",
    description: "Sautéed ham, bacon, fresh mushrooms and onions tossed with fettuccine in homemade garlic cream sauce.",
    category: "Traditional Pasta",
    price: "$15.95",
    badge: "Chef's Favorite",
  },
  {
    name: "Pompeii's Pie",
    description: "Pepperoni, ham, bacon, Italian sausage, green peppers and onions — hand-tossed and stone-oven baked.",
    category: "Specialty Pizza",
    price: "$15.00+",
    badge: "Signature",
  },
  {
    name: "Blush Sauce Manicotti",
    description: "Rich 5-cheese filling rolled in pasta, baked golden and topped with legendary homemade blush sauce.",
    category: "Traditional Pasta",
    price: "$14.95",
    badge: "Guest Favorite",
  },
  {
    name: "Lasagna",
    description: "Layered with hearty meat sauce and 4 cheeses, baked to perfection. A Port Huron institution.",
    category: "Traditional Pasta",
    price: "$13.95",
    badge: "Classic",
  },
];

export default function Home() {
  return (
    <main>
      <Hero />

      {/* Stats strip */}
      <div className="border-b border-[#A8884A]/10 bg-white py-5 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { stat: "Est. 2002", label: "Family Owned" },
            { stat: "4.5", label: "Tripadvisor Stars" },
            { stat: "#6 / 104", label: "Port Huron Restaurants" },
            { stat: "120", label: "Guest Capacity" },
          ].map((item) => (
            <div key={item.label}>
              <p
                className="text-[#A8884A] text-lg font-light"
                style={{ fontFamily: "var(--font-display), serif" }}
              >
                {item.stat}
              </p>
              <p className="text-[9px] uppercase tracking-[0.2em] text-[#6B6B6B] mt-0.5">{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      <About />
      <IncludedBanner />

      {/* Featured Dishes */}
      <section className="py-24 bg-[#F9F7F4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[9px] uppercase tracking-[0.4em] text-[#A8884A]/60 mb-5">Crowd Favorites</p>
            <h2
              className="text-4xl sm:text-5xl font-light text-[#0F0F0F] mb-5"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              Must-Try <em className="text-[#A8884A] not-italic">Dishes</em>
            </h2>
            <div className="w-12 h-px bg-[#A8884A]/30 mx-auto mb-5" />
            <p className="text-[#6B6B6B] text-sm max-w-md mx-auto" style={{ fontFamily: "var(--font-sans)" }}>
              Every dish made fresh in our kitchen from quality ingredients, daily.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {featuredDishes.map((dish) => (
              <div
                key={dish.name}
                className="bg-white border border-gray-100 flex flex-col overflow-hidden hover:border-[#A8884A]/20 transition-colors duration-300"
              >
                {/* Placeholder image — replace src with real photo when available */}
                <img
                  src={`https://placehold.co/600x400/F2EFE9/A8884A?text=${encodeURIComponent(dish.name)}`}
                  alt={dish.name}
                  className="w-full h-44 object-cover"
                />
                <div className="p-5 flex flex-col flex-1 border-t border-[#A8884A]/10">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[8px] uppercase tracking-[0.2em] text-[#A8884A]">{dish.category}</span>
                    <span className="text-[8px] uppercase tracking-[0.15em] text-[#6B6B6B]">{dish.badge}</span>
                  </div>
                  <h3
                    className="text-[#0F0F0F] text-2xl font-light mb-2 leading-snug"
                    style={{ fontFamily: "var(--font-display), serif" }}
                  >
                    {dish.name}
                  </h3>
                  <p className="text-[#6B6B6B] text-xs leading-relaxed flex-1" style={{ fontFamily: "var(--font-sans)" }}>
                    {dish.description}
                  </p>
                  <p
                    className="text-[#A8884A] text-base font-light mt-3"
                    style={{ fontFamily: "var(--font-display), serif" }}
                  >
                    {dish.price}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/menu"
              className="inline-block border border-[#0F0F0F]/20 hover:border-[#A8884A] text-[#0F0F0F]/60 hover:text-[#A8884A] text-[9px] uppercase tracking-[0.28em] px-10 py-3.5 transition-colors duration-300"
            >
              View Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-[9px] uppercase tracking-[0.4em] text-[#A8884A]/60 mb-5">A Taste of Pompeii&apos;s</p>
            <h2
              className="text-3xl sm:text-4xl font-light text-[#0F0F0F]"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              Our Restaurant
            </h2>
            <div className="w-10 h-px bg-[#A8884A]/30 mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              "Dining Room Interior",
              "Stone Oven Pizza",
              "Homemade Pasta",
              "Full Bar",
              "Private Event Setup",
              "Restaurant Exterior",
            ].map((label) => (
              <img
                key={label}
                src={`https://placehold.co/800x600/F2EFE9/A8884A?text=${encodeURIComponent(label)}`}
                alt={label}
                className="w-full aspect-[4/3] object-cover"
              />
            ))}
          </div>
        </div>
      </section>

      <GlutenFree />
      <Reviews />

      {/* Catering CTA */}
      <section className="py-24 bg-[#0F0F0F]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-[9px] uppercase tracking-[0.4em] text-[#A8884A]/50 mb-6">Private Dining &amp; Catering</p>
          <h2
            className="text-4xl sm:text-5xl font-light text-white mb-5"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Hosting a Party or Event?
          </h2>
          <div className="w-10 h-px bg-[#A8884A]/30 mx-auto mb-6" />
          <p className="text-white/35 text-sm mb-10 leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
            We accommodate groups up to 120 guests for private dining, and offer catering trays for any size gathering — birthdays, reunions, corporate dinners, and more.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/catering"
              className="bg-[#A8884A] hover:bg-[#B89A5C] text-white text-[9px] uppercase tracking-[0.25em] px-8 py-3.5 transition-colors duration-300"
            >
              Catering Info
            </Link>
            <Link
              href="/events"
              className="border border-white/15 hover:border-[#A8884A]/50 text-white/40 hover:text-white/70 text-[9px] uppercase tracking-[0.25em] px-8 py-3.5 transition-colors duration-300"
            >
              Private Events
            </Link>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-14 items-start">
            <div>
              <p className="text-[9px] uppercase tracking-[0.4em] text-[#A8884A]/60 mb-6">Find Us</p>
              <h2
                className="text-4xl font-light text-[#0F0F0F] mb-5"
                style={{ fontFamily: "var(--font-display), serif" }}
              >
                Come Visit Us in
                <br />
                <em className="text-[#A8884A] not-italic">Port Huron</em>
              </h2>
              <div className="w-10 h-px bg-[#A8884A]/30 mb-8" />
              <div className="space-y-3 mb-7 text-xs text-[#6B6B6B]" style={{ fontFamily: "var(--font-sans)" }}>
                <p>1120 Military St, Port Huron, MI 48060</p>
                <p><a href="tel:+18109663400" className="hover:text-[#A8884A] transition-colors">(810) 966-3400</a></p>
                <p><a href="mailto:pompeiis@sbcglobal.net" className="hover:text-[#A8884A] transition-colors">pompeiis@sbcglobal.net</a></p>
              </div>
              <div className="border border-[#A8884A]/15 p-5 text-xs text-[#6B6B6B]" style={{ fontFamily: "var(--font-sans)" }}>
                <p className="text-[9px] uppercase tracking-[0.25em] text-[#A8884A]/60 mb-3">Hours of Operation</p>
                <div className="space-y-1.5">
                  <p>Mon–Wed &nbsp; 11:00 AM – 9:00 PM</p>
                  <p>Thursday &nbsp; 11:00 AM – 10:00 PM</p>
                  <p>Fri–Sat &nbsp;&nbsp;&nbsp;&nbsp; 11:00 AM – 11:00 PM</p>
                  <p>Sunday &nbsp;&nbsp;&nbsp;&nbsp; 12:00 PM – 9:00 PM</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-3 pt-2">
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=1120+Military+St,+Port+Huron,+MI+48060"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#0F0F0F] hover:bg-[#A8884A] text-white text-[9px] uppercase tracking-[0.25em] px-6 py-4 transition-colors duration-300"
              >
                Get Directions
              </a>
              <a
                href="tel:+18109663400"
                className="flex items-center justify-center border border-[#A8884A]/30 hover:border-[#A8884A] text-[#A8884A]/70 hover:text-[#A8884A] text-[9px] uppercase tracking-[0.25em] px-6 py-4 transition-colors duration-300"
              >
                (810) 966-3400
              </a>
              <Link
                href="/contact"
                className="flex items-center justify-center border border-gray-100 hover:border-[#A8884A]/20 text-[#6B6B6B] hover:text-[#A8884A] text-[9px] uppercase tracking-[0.25em] px-6 py-4 transition-colors duration-300"
              >
                Full Hours &amp; Directions
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
