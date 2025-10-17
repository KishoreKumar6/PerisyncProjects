import React from "react";
import { ArrowUpRight, Play, Instagram, Facebook, Twitter } from "lucide-react";
import justiceImage from "./assets/image.png";
import justiceImage1 from "./assets/image copy.png";
import ServicesSection from "./components/ServicesSection";

const App = () => {
  return (
    <div className="bg-[#e4dbc9] min-h-screen flex flex-col">
      {/*  Header */}
      <header className="flex justify-between items-center px-20 py-6">
        <h1 className="text-4xl font-bold text-dark">LexTrust</h1>

        <nav className="flex space-x-10 text-[15px] text-[#444]">
          <a href="#" className="font-semibold text-dark">
            Home
          </a>
          <a href="#">About Us</a>
          <a href="#">Practice Areas</a>
          <a href="#">Our Lawyers</a>
          <a href="#">Testimonials</a>
        </nav>

        <button className="flex text-2xl items-center gap-2 bg-dark text-cream px-5 py-2 rounded-full cursor-pointer hover:text-white font-medium hover:bg-[#333] transition">
          Let’s Talk{" "}
          <span className="bg-black px-1 rounded-full py-1">
            <ArrowUpRight size={16} className="text-white" />
          </span>
        </button>
      </header>

      {/*  Hero Section  */}
      <main className="grid grid-cols-3 gap-4 justify-between px-20  mx-2 mt-12 relative">
        {/* Left Section */}
        <div className="max-w-xl z-10">
          <h1 className="text-7xl font-extrabold text-dark">
            Trusted Legal <br />
            Solutions for <br />
            <span className="text-[#a79884]">Individuals & Businesses</span>
          </h1>

          <p className="text-[#555] mt-15 leading-relaxed text-xl">
            Expert attorneys dedicated to protecting your rights and achieving
            the best outcomes.
          </p>

          <div className="flex items-center gap-6 mt-18">
            <button className="bg-dark cursor-pointer text-white bg-black text-xl px-8 py-3 rounded-full font-semibold hover:bg-[#333] transition">
              Book a Free Consultation
            </button>
            <a
              href="#"
              className="text-dark font-semibold hover:bg-[#dac8a5] px-6 py-3 rounded-full cursor-pointer hover:text-[#333]"
            >
              Explore Our Services
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex gap-3 mt-10 bg-[#dccdb0] w-fit px-5 py-3 rounded-4xl">
            <button className="bg-black w-10 h-10 rounded-full flex items-center justify-center">
              <Instagram className="text-[#f1d292]" />
            </button>
            <button className="border border-gray-400 w-10 h-10 rounded-full flex items-center justify-center">
              <Facebook className="text-[#534934]" />
            </button>
            <button className="border  border-gray-400 w-10 h-10 rounded-full flex items-center justify-center">
              <Twitter className="text-[#534d3f]" />
            </button>
          </div>
        </div>

        <div>
          <img src={justiceImage} className="w-150 h-200 rounded-2xl" />
        </div>

        {/* Right Section */}
        <div className="mx-auto">
          {/* Background Box */}

          {/* Info Card */}
          <div className="rounded-2xl p-6 w-[370px]">
            <p className="text-dark text-2xl leading-relaxed">
              Our legal team brings <strong>26+ years</strong> of combined
              expertise, having represented clients in over{" "}
              <strong>10,000 criminal matters.</strong>
            </p>
          </div>

          <div className="flex flex-col items-center">
            <img src={justiceImage1} alt="Gavel" className="w-80 rounded-xl" />
          </div>

          {/* Tags */}
          <div className="flex items-center flex-col gap-3 mt-20">
            <div className="flex gap-4">
              <button className="bg-black text-2xl  text-white px-6 py-2 rounded-full  font-medium w-fit">
                Family law
              </button>
              <div className="border border-gray-400 rounded-full px-3 py-0.5">
                <button className="text-4xl ">+</button>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="border border-gray-400 bg-black rounded-full px-3 py-0.5">
                <button className="text-4xl text-white">+</button>
              </div>
              <button className="border border-gray-400 text-2xl  text-black px-6 py-2 rounded-full  font-medium w-fit">
                Criminal law
              </button>
            </div>
            <div className="flex gap-4">
              <button className="border border-gray-400 text-2xl  text-black px-6 py-2 rounded-full  font-medium w-fit">
                Divorce Solicitor
              </button>
              <div className="border border-gray-400 rounded-full px-3 py-0.5">
                <button className="text-4xl">+</button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <section>
        <ServicesSection />
      </section>
    </div>
  );
};

export default App;
