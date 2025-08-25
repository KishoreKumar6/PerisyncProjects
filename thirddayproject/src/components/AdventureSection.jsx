import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

import people1 from "../assets/people1.png";
import people2 from "../assets/people2.png";
import people3 from "../assets/people3.png";
import adventure1 from "../assets/adventure1.jpg";
import adventure2 from "../assets/adventure2.jpg";
import rightImage from "../assets/rightImage.jpg";

export default function AdventureSection() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -300 : 300,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="bg-green-900 text-white flex flex-col md:flex-row">
      
      {/* Left Side */}
      <div className="md:w-1/2 p-8 md:p-16 relative bg-green-900">
        {/* Avatars */}
        <div className="flex items-center gap-2 mb-4">
          <img src={people1} alt="Person 1" className="w-10 h-10 rounded-full" />
          <img src={people2} alt="Person 2" className="w-10 h-10 rounded-full" />
          <img src={people3} alt="Person 3" className="w-10 h-10 rounded-full" />
          <span className="text-sm text-gray-200">
            Planning adventures with insights from overnight
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
          ADVENTURE FOR{" "}
          <span className="text-lime-400">LIFE</span>{" "}
          <span className="text-orange-400 italic">Wildlife</span>
        </h1>

        {/* Subtext */}
        <p className="mt-4 text-gray-300">
          Weather Gear, Clothing, Tents, Mats, Sleeping Bags.
        </p>

        {/* Horizontal Scrollable Cards */}
        <div className="mt-8 flex items-center gap-3">
          <button
            onClick={() => scroll("left")}
            className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth"
          >
            {/* Card 1 */}
            <div className="min-w-[200px] bg-white text-black rounded-lg overflow-hidden shadow-lg">
              <img
                src={adventure1}
                alt="Adventure Gear"
                className="w-full h-40 object-cover"
              />
              <div className="p-3 font-bold text-orange-500">
                ADVENTURE GEARS →
              </div>
            </div>

            {/* Card 2 */}
            <div className="min-w-[200px] bg-white text-black rounded-lg overflow-hidden shadow-lg">
              <img
                src={adventure2}
                alt="Travel Gear"
                className="w-full h-40 object-cover"
              />
              <div className="p-3 font-bold text-orange-500">
                TRAVEL GEARS →
              </div>
            </div>
          </div>

          <button
            onClick={() => scroll("right")}
            className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Right Side */}
      <div className="md:w-1/2">
        <img
          src={rightImage}
          alt="Outdoor Adventure"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
}
