import React, { useState } from "react";

const FEATURES = [
  {
    id: 1,
    title: "Fresh Ingredients",
    icon: "leaf",
    image: "/images/why/feat-fresh.jpg",
  },
  {
    id: 2,
    title: "Balanced Nutrition",
    icon: "balance",
    image: "/images/why/feat-balanced.jpg",
  },
  {
    id: 3,
    title: "Time Savings",
    icon: "clock",
    image: "/images/why/feat-time.jpg",
  },
  {
    id: 4,
    title: "Goal Support",
    icon: "heart",
    image: "/images/why/feat-goals.jpg",
  },
];

function Icon({ name }) {
  if (name === "leaf") {
    return (
      <svg className="w-6 h-6 text-emerald-700" viewBox="0 0 24 24" fill="none">
        <path
          d="M3 12c6-9 12-9 18-5-4 4-7 9-12 11C6 19 4 17 3 12z"
          fill="currentColor"
        />
      </svg>
    );
  }
  if (name === "clock") {
    return (
      <svg className="w-6 h-6 text-emerald-700" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 7v6l4 2"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    );
  }
  if (name === "heart") {
    return (
      <svg className="w-6 h-6 text-emerald-700" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 20s-7-4.5-9-8.5S6 3 12 8c6-5 9 3.5 9 3.5S19 15.5 12 20z"
          fill="currentColor"
        />
      </svg>
    );
  }
  if (name === "balance") {
    return (
      <svg className="w-6 h-6 text-emerald-700" fill="none" viewBox="0 0 24 24">
        <path
          d="M12 3v18m0-18l-5 9h10l-5-9zM7 12c0 2.5-2 4.5-4 4.5S-1 14.5-1 12M17 12c0 2.5 2 4.5 4 4.5s4-2 4-4.5"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>
    );
  }
  return null;
}

export default function WhySection() {
  const [hovered, setHovered] = useState(null);

  return (
    <section className="bg-[#FAF7F0] py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Left */}
        <div className="relative">
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img
              src="/images/why/hero.jpg"
              alt="Healthy meal"
              className="w-full h-[550px] object-cover"
            />
          </div>

          <div className="absolute left-6 bottom-6 w-[85%] md:w-2/3 bg-white rounded-xl p-4 shadow-lg border border-gray-100 flex items-center gap-4">
            <div className="w-20 h-20 rounded-full flex items-center justify-center border-4 border-emerald-700">
              <div className="text-center">
                <div className="text-lg font-semibold text-slate-800">980</div>
                <div className="text-xs text-slate-400">Kcal</div>
              </div>
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold text-slate-800">
                Today's Calories
              </div>
              <div className="text-xs text-slate-500 mt-1">
                Track your intake and see how your meals balance.
              </div>
              <div className="mt-3 flex items-center gap-4 text-xs text-slate-500">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-700 inline-block" />
                  <span>Fat 32%</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" />
                  <span>Carbs 25%</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-sky-500 inline-block" />
                  <span>Protein 68%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right */}
        <div>
          <div className="text-sm text-slate-600 mb-2">Why NutriBite</div>
          <h2 className="text-3xl md:text-4xl font-bold text-emerald-800 mb-4">
            Effortlessly Healthy
          </h2>
          <p className="text-sm text-slate-600 mb-6 max-w-xl">
            You want to eat healthy, but busy days make it hard. NutriBite
            delivers fresh, balanced meals made with real ingredients — ready to
            heat, enjoy, and nourish your body.
          </p>
          <button className="px-5 py-2 rounded-md border border-slate-900 text-slate-900 bg-white hover:bg-slate-50">
            Order Now
          </button>

          {/* Feature cards with hover swap */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {FEATURES.map((f) => {
              const isHovered = hovered === f.id;
              return (
                <div
                  key={f.id}
                  className={
                    "relative flex items-center justify-center p-4 rounded-lg cursor-pointer transition-all duration-200 overflow-hidden " +
                    (isHovered ? "bg-white shadow-md" : "bg-white/60")
                  }
                  onMouseEnter={() => setHovered(f.id)}
                  onMouseLeave={() => setHovered(null)}
                >
                  {isHovered ? (
                    <img
                      src={f.image}
                      alt={f.title}
                      className="absolute inset-0 w-full h-full object-cover rounded-lg"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-md flex items-center justify-center bg-white">
                      <Icon name={f.icon} />
                    </div>
                  )}
                  <div
                    className={`relative z-10 text-sm font-medium text-center ${
                      isHovered ? "text-white" : "text-slate-700"
                    }`}
                  >
                    {f.title}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
