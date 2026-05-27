const reviews = [
  {
    name: "Tripadvisor Reviewer",
    rating: 5,
    text: "If I had to choose only one thing it would be the Fettuccine Carbonara. Unbelievable food, excellent staff — the #1 place to eat in Port Huron.",
  },
  {
    name: "Tripadvisor Reviewer",
    rating: 5,
    text: "The pizza is also very good the next day warmed up. Organization and efficiency in feeding such a large group — perfect for a private event.",
  },
  {
    name: "Tripadvisor Reviewer",
    rating: 4,
    text: "Salad, focaccia bread, and blush sauce manicotti were incredible. The staff makes you feel right at home. We've been coming here for years.",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-2.5 h-2.5 ${star <= rating ? "text-[#A8884A]" : "text-[#A8884A]/15"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-[#F9F7F4]" aria-label="Customer reviews">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[9px] uppercase tracking-[0.4em] text-[#A8884A]/60 mb-5">
            Guest Reviews
          </p>
          <h2
            className="text-4xl sm:text-5xl font-light text-[#0F0F0F] mb-5"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Loved by the{" "}
            <em className="text-[#A8884A] not-italic">Community</em>
          </h2>
          <div className="w-12 h-px bg-[#A8884A]/30 mx-auto mb-8" />

          {/* Rating badge */}
          <div className="inline-flex items-center gap-6 border border-[#A8884A]/20 px-8 py-4 bg-white">
            <div className="text-center">
              <div
                className="text-3xl font-light text-[#0F0F0F]"
                style={{ fontFamily: "var(--font-display), serif" }}
              >
                4.5
              </div>
              <StarRating rating={5} />
              <p className="text-[9px] uppercase tracking-[0.2em] text-[#6B6B6B] mt-1">Tripadvisor</p>
            </div>
            <div className="w-px h-10 bg-[#A8884A]/15" />
            <div className="text-left">
              <p
                className="text-[#0F0F0F] text-sm font-light"
                style={{ fontFamily: "var(--font-display), serif" }}
              >
                #6 of 104 Restaurants
              </p>
              <p className="text-[9px] uppercase tracking-[0.15em] text-[#6B6B6B] mt-0.5">
                in Port Huron · 179 reviews
              </p>
            </div>
          </div>
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {reviews.map((review, i) => (
            <article
              key={i}
              className="bg-white border border-gray-100 p-7"
            >
              <div className="mb-4">
                <StarRating rating={review.rating} />
              </div>
              <blockquote
                className="text-[#1A1A1A]/60 text-sm leading-relaxed mb-5"
                style={{ fontFamily: "var(--font-display), serif", fontStyle: "italic", fontWeight: 300, fontSize: "1rem" }}
              >
                &ldquo;{review.text}&rdquo;
              </blockquote>
              <footer>
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#6B6B6B]">{review.name}</p>
              </footer>
            </article>
          ))}
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#A8884A]/10">
          {[
            { stat: "2002", label: "Established" },
            { stat: "4.5", label: "Tripadvisor Stars" },
            { stat: "120", label: "Guest Capacity" },
            { stat: "#6", label: "of 104 in Port Huron" },
          ].map((item) => (
            <div key={item.label} className="text-center bg-white py-8 px-4">
              <div
                className="text-3xl font-light text-[#A8884A] mb-1"
                style={{ fontFamily: "var(--font-display), serif" }}
              >
                {item.stat}
              </div>
              <p className="text-[9px] uppercase tracking-[0.2em] text-[#6B6B6B]">{item.label}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
