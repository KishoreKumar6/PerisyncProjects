import React from "react";
import { FaInstagram, FaTwitter, FaFacebook } from "react-icons/fa";

export default function HeroSection() {
  return (
    <section
      className="relative h-screen bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1519869325930-281384150729?w=1600&q=80')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Left Navigation */}
      <div className="absolute top-1/3 left-6 text-white space-y-4 text-lg font-light">
        <p className="cursor-pointer hover:underline">(Menu)</p>
        <p className="cursor-pointer hover:underline">(About Us)</p>
        <p className="cursor-pointer hover:underline">(Plans)</p>
      </div>

      {/* Right Navigation */}
      <div className="absolute top-1/3 right-6 text-white space-y-4 text-lg font-light">
        <p className="cursor-pointer hover:underline">(Blog)</p>
        <p className="cursor-pointer hover:underline">(FAQs)</p>
        <p className="cursor-pointer hover:underline">(Contact)</p>
      </div>

      {/* Center Content */}
      <div className="relative text-center text-white">
        <h1 className="text-4xl md:text-6xl font-semibold mb-6">
          Start Your Healthier <br /> Journey Today!
        </h1>
        <div className="flex justify-center gap-4 mb-16 mt-15">
          <button className="bg-white text-black px-6 py-3 rounded-md font-medium hover:bg-gray-200 transition">
            Choose Your Plan
          </button>
          <button className="bg-gray-200/60 text-white px-6 py-3 rounded-md font-medium cursor-not-allowed">
            View Menu
          </button>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 text-white text-2xl mb-4">
          <FaInstagram className="cursor-pointer hover:text-gray-300 bg-white/30 rounded-md px-1 h-10 w-10" />
          <FaTwitter className="cursor-pointer hover:text-gray-300 bg-white/20 px-1 h-10 w-10 rounded-md" />
          <FaFacebook className="cursor-pointer hover:text-gray-300 bg-white/20 px-1 h-10 w-10 rounded-md" />
        </div>
      <hr className="w-full text-gray-300 mt-25"></hr>
        {/* Footer Text */}
        <div className=" w-full px-6 flex flex-col md:flex-row justify-between mt-15 text-white text-sm opacity-80">
          <p>©2025 NutriBite. All rights reserved</p>
          <div className="flex gap-6">
            <p className="cursor-pointer hover:underline">Privacy Policy</p>
            <p className="cursor-pointer hover:underline">Terms & Conditions</p>
          </div>
        </div>
      </div>
    </section>
  );
}
