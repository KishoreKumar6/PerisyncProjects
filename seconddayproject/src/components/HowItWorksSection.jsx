import React, { useState } from "react";

const STEPS = [
  { id: 1, num: "(01)", title: "Select Your Plan", img: "/images/steps/step1.jpg" },
  { id: 2, num: "(02)", title: "Pick Your Meals", img: "/images/steps/step2.jpg" },
  { id: 3, num: "(03)", title: "Cooked Fresh Daily", img: "/images/steps/step3.jpg" },
  { id: 4, num: "(04)", title: "Delivered to Your Door", img: "/images/steps/step4.jpg" },
];

export default function HowItWorksSection() {
  const [active, setActive] = useState(3);

  return (
    <section className="bg-[#EEF7F2] py-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* LEFT: Title + small description (top) & small info (bottom left) */}
        <div>
          <div className="mb-8">
            <div className="text-sm text-slate-600 mb-2">How to Order</div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold mb-50 text-emerald-800 leading-tight">
              How NutriBite <br /> Delivers Freshness
            </h2>
          </div>

          <div className="mt-16 flex items-start gap-4">
            {/* small icon */}
            <div className="w-10 h-10 rounded-md bg-white flex items-center justify-center shadow-sm">
              {/* simple pot icon */}
              <svg className="w-5 h-5 text-emerald-700" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M3 10h18v7a2 2 0 01-2 2H5a2 2 0 01-2-2v-7z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M8 6h8v2H8V6z" fill="currentColor" opacity="0.9" />
              </svg>
            </div>

            <div>
              <div className="text-lg font-semibold text-emerald-800">Cooked Fresh Daily</div>
              <p className="text-sm text-slate-500 max-w-md mt-2">
                Our chefs prepare every meal using high-quality ingredients and balanced recipes. No preservatives, no shortcuts—just wholesome food made with care.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT: Steps + floating/rotating image */}
        <div className="relative">
          {/* Steps list */}
          <ul className="space-y-8">
            {STEPS.map((s) => {
              const isActive = active === s.id;
              return (
                <li key={s.id} className="group">
                  <div className="flex items-center gap-8">
                    {/* number */}
                    <div
                      className={
                        "w-24 text-right text-lg md:text-3xl transition-all duration-200 " +
                        (isActive ? "text-emerald-800 font-bold translate-x-3" : "text-slate-400")
                      }
                    >
                      <span>{s.num}</span>
                    </div>

                    {/* text area (button-like so it's focusable) */}
                    <button
                      onMouseEnter={() => setActive(s.id)}
                      onFocus={() => setActive(s.id)}
                      className={
                        "text-left text-xl md:text-2xl transition-all duration-200 transform " +
                        (isActive
                          ? "text-emerald-800 translate-x-4 font-semibold"
                          : "text-slate-700 group-hover:text-emerald-700 group-hover:translate-x-2")
                      }
                      style={{ lineHeight: 1.1 }}
                    >
                      {s.title}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Right-side image panel (absolute) */}
          <div className="absolute right-0 left-100 top-1/2 transform -translate-y-1/2 w-56 h-56 md:w-56 md:h-56">
            {/* render all images stacked, show only the active one with opacity & translate effect */}
            {STEPS.map((s) => {
              const isActive = active === s.id;
              return (
                <img
                  key={s.id}
                  src={s.img}
                  alt={s.title}
                  className={
                    "absolute inset-0 w-full h-full object-cover rounded-xl shadow-2xl border border-white transition-all duration-300 " +
                    (isActive ? "opacity-100 translate-y-0 rotate-2 scale-100 z-30" : "opacity-0 -translate-y-6 scale-95 z-10 pointer-events-none")
                  }
                  style={{ transformOrigin: "center" }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
