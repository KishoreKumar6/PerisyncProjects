import { useState } from "react";
import Navbar from "./Navbar";
import WhySection from "./WhySection";
import HowItWorksSection from "./HowItWorksSection";
import TestimonialBeforeAfterSection from "./TestimonialBeforeAfterSection";
import HorizontalSlider from "./HorizontalSlider";
import Footer from "./Footer";

export default function Hero() {
  const heroImage = "/images/hero.jpg";
  const cardImage = "/images/dish.jpg";

  // Sample menu data for the second section
  const menuItems = [
    {
      label: "Best Seller",
      title: "Grilled Salmon Salad",
      kcal: 420,
      protein: 25,
      price: 6.2,
      img: "/images/salmon.jpg",
    },
    {
      label: "Best Seller",
      title: "Lean Chicken Avocado Plate",
      kcal: 390,
      protein: 28,
      price: 5.8,
      img: "/images/chicken-avocado.jpg",
    },
    {
      label: "New Menu",
      title: "Chicken Quinoa Salad",
      kcal: 450,
      protein: 23,
      price: 5.5,
      img: "/images/chicken-quinoa.jpg",
    },
    {
      label: "Chef's Choice",
      title: "Quinoa Chicken Wrap",
      kcal: 410,
      protein: 21,
      price: 6.4,
      img: "/images/quinoa-wrap.jpg",
    },
  ];

  const [selected, setSelected] = useState(null);

  const categories = [
    { label: "High Proteins", count: 12 },
    { label: "Weight Loss", count: 20 },
    { label: "Vegan", count: 12 },
    { label: "Balanced Meals", count: 12 },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[110vh] sm:h-screen overflow-hidden">
  <Navbar />

  {/* Background image */}
  <img
    src={heroImage}
    alt="Hero food"
    className="absolute inset-0 w-full h-full object-cover"
  />

  {/* Overlay */}
  <div className="absolute inset-0 hero-overlay"></div>

  {/* Content */}
  <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 flex flex-col lg:flex-row items-start gap-10 mt-20">
    <div className="w-full lg:w-1/3 text-white">
      <div className="flex items-center gap-3 mb-6 opacity-95">
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2l3 7h7l-5.5 4 2 7L12 17l-6.5 3 2-7L2 9h7z"
            fill="white"
            opacity="0.95"
          />
        </svg>
        <span className="text-lg font-medium">Mindful Eating</span>
      </div>

      <p className="text-base sm:text-lg text-white/80 mb-6 sm:w-85">
        Healthy food, thoughtfully prepared with real ingredients and balanced
        nutrition. Made to support your body, fit your lifestyle, and bring
        peace of mind.
      </p>

      <button className="px-4 py-2 rounded-md bg-white text-slate-900 font-medium shadow hover:brightness-95">
        Order Now
      </button>
    </div>

    <div className="hidden lg:block lg:flex-1"></div>
  </div>

  {/* Big word */}
  <h1
    className="relative md:bottom-30 left-2 z-10 text-white font-semibold leading-tight tracking-tighter 
    text-[80px] sm:text-[120px] md:text-[160px]  lg:text-[220px] xl:text-[300px] opacity-90 text-center"
  >
    Healthier
  </h1>

  {/* Floating card */}
  <div className="absolute top-90 left-1/2 transform -translate-x-1/2 sm:left-auto sm:right-8 sm:translate-x-0 sm:top-35 z-30 w-full sm:w-auto px-4 sm:px-0">
    <div className="mx-auto sm:mx-0 max-w-sm sm:max-w-none p-4 sm:p-[15px] rounded-xl bg-white/30 backdrop-blur-sm">
      <div className="w-full sm:w-64 rounded-xl bg-white/30 backdrop-blur-sm shadow-lg overflow-hidden">
        <img
          src={cardImage}
          alt="Dish"
          className="w-full h-56 object-cover"
        />
        <div className="p-3 flex items-center justify-between">
          <span className="text-sm font-medium text-slate-800 leading-tight">
            Poached Egg Bowl
          </span>
          <button className="w-7 h-7 rounded-full bg-slate-900 text-white flex items-center justify-center">
            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none">
              <path
                d="M9 18l6-6-6-6"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>

      </section>

      {/* New Menu Section */}
      <section className="bg-[#FAF7F0] py-16 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Category tabs */}
          <div className="flex flex-wrap gap-6 items-center mb-10">
            {categories.map((cat) => (
              <button
                key={cat.label}
                onClick={() => setSelected(cat.label)}
                className={`text-lg font-medium hover:cursor-pointer ${
                  selected === cat.label
                    ? "text-green-600 underline "
                    : "text-slate-600"
                } transition-colors`}
              >
                {cat.label}
                <sup>{cat.count}</sup>
              </button>
            ))}

            <button className="ml-auto flex items-center gap-2 text-slate-600">
              <span>Filter</span>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 4h18M6 8h12M9 12h6M12 16h0"
                />
              </svg>
            </button>
          </div>

          {/* Cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {menuItems.map((item, idx) => (
              <div
                key={idx}
                className=" rounded-lg shadow p-3 flex flex-col h-95 bg-gray-50"
              >
                <div className="relative">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-40 object-cover rounded-lg"
                  />
                  <span className="absolute top-2 left-2 bg-white text-xs font-medium px-2 py-1 rounded-full shadow">
                    {item.label}
                  </span>
                </div>
                <h3 className="mt-15 font-medium text-xl text-slate-800">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-500">
                  {item.kcal} Kcal • {item.protein}gr Protein
                </p>
                <div className="mt-auto flex items-center bg-white rounded-2xl justify-between p-2">
                  <span className="font-semibold text-xl">
                    ${item.price.toFixed(2)}
                  </span>
                  <button className="w-8 h-8 rounded-md bg-slate-900 text-white flex items-center justify-center">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 3h18l-2 13H5L3 3z"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* View All button */}
          <div className="flex justify-center mt-10">
            <button className="px-6 py-2 border border-slate-900 rounded-full hover:bg-slate-900 hover:text-white transition">
              View All
            </button>
          </div>
        </div>
      </section>

      <WhySection />

      <HowItWorksSection />

      <TestimonialBeforeAfterSection />

      <HorizontalSlider />

      <Footer />
    </>
  );
}
