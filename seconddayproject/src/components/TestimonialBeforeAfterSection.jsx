// TestimonialBeforeAfterSection.jsx
import React, { useState } from "react";

export default function TestimonialBeforeAfterSection({
  plans = ["Weight Loss Plan", "High Protein Plan", "Vegan Plan", "Balanced Meals Plan"],
  avatars = [],
  slides = [
    {
      testimonial:
        "I never thought healthy eating could be this easy. The portions are perfect, the flavors are great, and I've lost 4 kg in just six weeks without feeling hungry or deprived.",
      name: "Sarah Milone",
      location: "Sydney",
      beforeImg: "https://tse1.explicit.bing.net/th/id/OIP.qgj08sMKEy1xGxRozP4-JgHaFj?rs=1&pid=ImgDetMain&o=7&rm=3",
      afterImg: "https://i.pinimg.com/originals/26/08/a0/2608a09fa21a66f5bf13f21ea1aed272.jpg",
    },
  ],
  bgImage = "https://img.freepik.com/premium-photo/indian-family-eating-food-dining-table-home-restaurant-having-meal-together_466689-12715.jpg?w=826",
}) {
  const [activePlan, setActivePlan] = useState(0);
  const [index, setIndex] = useState(0);
  const slide = slides[index];

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  return (
    <section className="max-w-7xl mx-auto p-6 md:p-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-140">
        {/* LEFT: Testimonial card */}
        <div
          className="rounded-2xl p-8 md:p-12 relative overflow-hidden"
          style={{ background: "#f5efe6" }} /* cream background similar to image */
        >
          {/* Plan pills */}
          <div className="flex gap-3 items-center mb-6 flex-wrap">
            {plans.map((p, idx) => (
              <button
                key={p}
                onClick={() => setActivePlan(idx)}
                className={`px-4 py-1 rounded-full text-sm border transition
                  ${idx === activePlan ? "bg-emerald-800 text-white border-emerald-800" : "bg-transparent text-emerald-900 border-emerald-300"}`}
              >
                {p}
              </button>
            ))}
          </div>

          {/* avatars */}
          <div className="flex items-center mb-6">
            <div className="flex -space-x-3">
              {avatars.map((a, i) => (
                <img
                  key={i}
                  src={a}
                  alt={`avatar-${i}`}
                  className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm"
                />
              ))}
            </div>
          </div>

          {/* testimonial content */}
          <div className="flex items-center">
            {/* left arrow */}
            <button
              onClick={prev}
              aria-label="previous testimonial"
              className="hidden md:inline-flex items-center justify-center w-10 h-10 rounded-full text-emerald-800 border border-emerald-200 mr-4"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M15 18l-6-6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div className="text-center flex-1">
              <p className="text-xl md:text-2xl leading-relaxed md:leading-relaxed text-emerald-900 font-medium mx-auto max-w-prose">
                “{slide.testimonial}”
              </p>

              <div className="mt-6">
                <div className="text-emerald-800 font-semibold">{slide.name}</div>
                <div className="text-sm text-emerald-600">{slide.location}</div>
              </div>
            </div>

            {/* right arrow */}
            <button
              onClick={next}
              aria-label="next testimonial"
              className="hidden md:inline-flex items-center justify-center w-10 h-10 rounded-full text-emerald-800 border border-emerald-200 ml-4"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M9 6l6 6-6 6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          {/* small navigation dots for mobile */}
          <div className="flex justify-center gap-2 mt-6 md:hidden">
            <button onClick={prev} aria-label="prev" className="w-8 h-8 rounded-full border border-emerald-200" />
            <button onClick={next} aria-label="next" className="w-8 h-8 rounded-full border border-emerald-200" />
          </div>
        </div>

        {/* RIGHT: before/after on top of a muted background image */}
        <div
          className="rounded-2xl h-full min-h-[360px] relative overflow-hidden flex items-center justify-center"
          style={{
            backgroundImage: `url(${bgImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "grayscale(100%)",
          }}
        >
          {/* subtle overlay to ensure contrast */}
          <div className="absolute inset-0 bg-black/20"></div>

          {/* cards wrapper */}
          <div className="relative z-10 flex items-center justify-center gap-6 px-6">
            {/* Before card */}
            <div className="bg-white/95 rounded-lg shadow-lg p-3 w-40 sm:w-48">
              <div className="rounded-md overflow-hidden bg-emerald-50 p-2">
                <img
                  src={slide.beforeImg}
                  alt="before"
                  className="w-full h-28 sm:h-36 object-cover rounded-md"
                />
              </div>
              <div className="mt-3 text-center">
                <div className="text-sm font-medium text-emerald-900 bg-white py-1 rounded-md shadow-sm">Before</div>
              </div>
            </div>

            {/* dashed separator (vertical) */}
            <div className="hidden sm:block h-36 border-l-2 border-dashed border-white/60"></div>

            {/* After card */}
            <div className="bg-white/95 rounded-lg shadow-lg p-3 w-40 sm:w-48">
              <div className="rounded-md overflow-hidden bg-emerald-50 p-2">
                <img
                  src={slide.afterImg}
                  alt="after"
                  className="w-full h-28 sm:h-36 object-cover rounded-md"
                />
              </div>
              <div className="mt-3 text-center">
                <div className="text-sm font-medium text-emerald-900 bg-white py-1 rounded-md shadow-sm">After</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
