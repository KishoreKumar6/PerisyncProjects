import React, { useState } from "react";

const mealPlans = [
  {
    title: "Vegan Plan",
    description:
      "100% plant-based meals, full of flavor and wholesome ingredients.",
    image:
      "https://img.freepik.com/premium-photo/south-indian-veg-meal-hd-8k-wallpaper-stock-photographic_1064748-21990.jpg?w=2000",
    button: "View More",
  },
  {
    title: "Keto Plan",
    description: "Low-carb, high-fat meals designed to keep you in ketosis.",
    image:
      "https://i0.wp.com/perform-360.com/wp-content/uploads/2022/05/Meal-Prep-Company.jpg",
    button: "View More",
  },
  {
    title: "High Protein Plan",
    description: "Meals rich in protein for muscle growth and recovery.",
    image: "https://wallpaperbat.com/img/9725731-food-meal-hd-wallpaper.jpg",
    button: "View More",
  },
  {
    title: "Balanced Plan",
    description: "A mix of carbs, proteins, and fats for a healthy diet.",
    image: "https://wallpaperaccess.com/full/767033.jpg",
    button: "View More",
  },
  {
    title: "Gluten-Free Plan",
    description: "Wholesome meals free from gluten.",
    image:
      "https://freshmtl.ca/cdn/shop/files/custom-meal-plans-montreal-freshmtl-how-it-works-pick-your-meal-we-prep.jpg?v=1721972498",
    button: "View More",
  },
  {
    title: "Mediterranean Plan",
    description: "Inspired by Mediterranean cuisine for heart health.",
    image:
      "https://wallpapers.com/images/hd/lunch-1920-x-1080-picture-9ss5c6a71s7k0zi5.jpg",
    button: "View More",
  },
];

export default function MealPlanSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    if (currentIndex + 3 < mealPlans.length) {
      setCurrentIndex(currentIndex + 3);
    }
  };

  const prevSlide = () => {
    if (currentIndex - 3 >= 0) {
      setCurrentIndex(currentIndex - 3);
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <p className="text-gray-500 mb-7">Find Your Fit</p>
      <h2 className="text-5xl font-semibold text-emerald-900 mb-6">
        Healthy Meals <br /> That Fit Your Life
      </h2>

      <div className="relative">
        {/* Arrows on top */}
        <div className="absolute bottom-85 left-0 right-0 flex justify-end px-2 z-10 gap-2">
          <button
            onClick={prevSlide}
            disabled={currentIndex === 0}
            className={`bg-white border border-gray-300 px-3 py-2 rounded-md shadow-sm mt-2 ${
              currentIndex === 0 ? "opacity-40 cursor-not-allowed" : ""
            }`}
          >
            ←
          </button>
          <button
            onClick={nextSlide}
            disabled={currentIndex + 3 >= mealPlans.length}
            className={`bg-white border border-gray-300 px-3 rounded-md shadow-sm mt-2 ${
              currentIndex + 3 >= mealPlans.length
                ? "opacity-40 cursor-not-allowed"
                : ""
            }`}
          >
            →
          </button>
        </div>

        {/* Cards Container */}
        <div className="flex gap-6 overflow-hidden w-full pt-12">
          {mealPlans.slice(currentIndex, currentIndex + 3).map((plan, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow-md overflow-hidden w-1/3 flex-shrink-0"
            >
              <div className="relative">
                <img
                  src={plan.image}
                  alt={plan.title}
                  className="w-full h-80 object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-black/60 text-white p-3 rounded-lg">
                  <h3 className="text-lg font-semibold">{plan.title}</h3>
                  <p className="text-sm">{plan.description}</p>
                  <button className="mt-2 px-4 py-1 bg-white text-black rounded-md">
                    {plan.button}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
