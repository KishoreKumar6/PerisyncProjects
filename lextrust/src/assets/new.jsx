import React from "react";
import { ArrowUpRight, Play } from "lucide-react";

const App = () => {
  return (
    <div className="bg-cream min-h-screen flex flex-col">
      {/* ---------------- Navbar ---------------- */}
      <header className="flex justify-between items-center px-20 py-6">
        <h1 className="text-2xl font-bold text-dark">LexTrust</h1>

        <nav className="flex space-x-10 text-[15px] text-[#444]">
          <a href="#" className="font-semibold text-dark">
            Home
          </a>
          <a href="#">About Us</a>
          <a href="#">Practice Areas</a>
          <a href="#">Our Lawyers</a>
          <a href="#">Testimonials</a>
        </nav>

        <button className="flex items-center gap-2 bg-dark text-cream px-5 py-2 rounded-full font-medium hover:bg-[#333] transition">
          Let’s Talk <ArrowUpRight size={16} />
        </button>
      </header>

      {/* ---------------- Hero Section ---------------- */}
      <main className="flex justify-between items-center px-20 mt-12 relative">
        {/* Left Section */}
        <div className="max-w-xl z-10">
          <h1 className="text-5xl font-extrabold leading-snug text-dark">
            Trusted Legal <br />
            Solutions for <br />
            <span className="text-[#a79884]">Individuals & Businesses</span>
          </h1>

          <p className="text-[#555] mt-5 leading-relaxed">
            Expert attorneys dedicated to protecting your rights and achieving
            the best outcomes.
          </p>

          <div className="flex items-center gap-6 mt-8">
            <button className="bg-dark text-cream px-6 py-3 rounded-full font-semibold hover:bg-[#333] transition">
              Book a Free Consultation
            </button>
            <a
              href="#"
              className="text-dark font-semibold hover:underline hover:text-[#333]"
            >
              Explore Our Services
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex gap-3 mt-10">
            <button className="bg-beige w-10 h-10 rounded-full flex items-center justify-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/1384/1384063.png"
                alt="Instagram"
                className="w-5 h-5"
              />
            </button>
            <button className="bg-beige w-10 h-10 rounded-full flex items-center justify-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/1384/1384053.png"
                alt="Facebook"
                className="w-5 h-5"
              />
            </button>
            <button className="bg-beige w-10 h-10 rounded-full flex items-center justify-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/1384/1384065.png"
                alt="Twitter"
                className="w-5 h-5"
              />
            </button>
          </div>
        </div>

        {/* Right Section */}
        <div className="relative">
          {/* Background Box */}
          <div className="absolute top-8 left-10 bg-[#e4dbc9] w-[360px] h-[470px] rounded-2xl -z-10"></div>

          {/* Lady Justice Image */}
          <img
            src="https://cdn.pixabay.com/photo/2016/03/09/15/10/justice-1246508_1280.jpg"
            alt="Lady Justice"
            className="w-[400px] rounded-lg relative z-10"
          />

          {/* Info Card */}
          <div className="absolute top-10 right-[-120px] bg-[#f5efde] border border-[#dcd1b6] rounded-2xl p-6 w-[270px] shadow-md">
            <p className="text-dark text-sm leading-relaxed">
              Our legal team brings <strong>26+ years</strong> of combined
              expertise, having represented clients in over{" "}
              <strong>10,000 criminal matters.</strong>
            </p>

            <button className="mt-4 flex items-center gap-3 bg-dark text-cream px-4 py-2 rounded-full text-sm">
              <Play size={14} /> Watch Video
            </button>
          </div>

          {/* Books + Gavel */}
          <div className="absolute bottom-5 right-0 flex flex-col items-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/2951/2951283.png"
              alt="Books"
              className="w-24"
            />
            <img
              src="https://cdn-icons-png.flaticon.com/512/1524/1524890.png"
              alt="Gavel"
              className="w-14 -mt-3"
            />
          </div>

          {/* Tags */}
          <div className="absolute bottom-0 left-[-100px] flex flex-col gap-3">
            <button className="bg-beige text-dark px-4 py-1.5 rounded-full text-sm font-medium w-fit">
              Family law +
            </button>
            <button className="bg-dark text-cream px-4 py-1.5 rounded-full text-sm font-medium w-fit">
              Criminal law +
            </button>
            <button className="bg-beige text-dark px-4 py-1.5 rounded-full text-sm font-medium w-fit">
              Divorce solicitors +
            </button>
          </div>
        </div>
      </main>

      {/* ---------------- Services Section ---------------- */}
      <section className="px-20 py-24 bg-cream relative">
        <p className="text-sm text-[#888] mb-8">// Services</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Family Law */}
          <div className="bg-[#e8e4d7] text-center p-10 rounded-[40px] shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3">Family Law</h3>
            <p className="text-[#555] text-sm leading-relaxed mb-6">
              Compassionate guidance through life’s most sensitive matters —
              from divorce to custody and adoption.
            </p>
            <button className="text-dark font-medium flex items-center justify-center gap-2 text-sm">
              Learn More <ArrowUpRight size={15} />
            </button>
          </div>

          {/* Personal Injury */}
          <div className="bg-[#e8e4d7] text-center p-10 rounded-[40px] shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3">Personal Injury</h3>
            <p className="text-[#555] text-sm leading-relaxed mb-6">
              Fighting for the compensation you deserve after accidents,
              injuries, and unexpected harm.
            </p>
            <button className="text-dark font-medium flex items-center justify-center gap-2 text-sm">
              Learn More <ArrowUpRight size={15} />
            </button>
          </div>

          {/* Estate Law */}
          <div className="bg-[#e8e4d7] text-center p-10 rounded-[40px] shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3">Estate Law</h3>
            <p className="text-[#555] text-sm leading-relaxed mb-6">
              Reliable counsel for property transactions, disputes, and lease
              agreements protecting your investments.
            </p>
            <button className="text-dark font-medium flex items-center justify-center gap-2 text-sm">
              Learn More <ArrowUpRight size={15} />
            </button>
          </div>

          {/* Business Law */}
          <div className="bg-[#e8e4d7] text-center p-10 rounded-[40px] shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3">Business Law</h3>
            <p className="text-[#555] text-sm leading-relaxed mb-6">
              Strategic legal support for businesses of all sizes — contracts,
              compliance, and growth solutions.
            </p>
            <button className="text-dark font-medium flex items-center justify-center gap-2 text-sm">
              Learn More <ArrowUpRight size={15} />
            </button>
          </div>
        </div>

        {/* Gavel Image */}
        <img
          src="https://cdn-icons-png.flaticon.com/512/1524/1524890.png"
          alt="Gavel"
          className="absolute top-8 right-20 w-16"
        />
      </section>
    </div>
  );
};

export default App;
