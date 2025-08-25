import React from "react";

export default function Navbar(){
  return (
    <nav className="absolute inset-x-0 top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 py-4 relative">
        <div className="flex items-center justify-between text-white">
          {/* left links */}
          <div className="hidden sm:flex gap-6 items-center text-sm opacity-90">
            <a href="#" className="hover:underline">Menu</a>
            <a href="#" className="hover:underline">Plans</a>
            <a href="#" className="hover:underline">About Us</a>
          </div>

          {/* centered logo */}
          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="flex items-center gap-2 text-white font-semibold">
              {/* small leaf svg */}
              <svg className="w-8 h-8 mt-3" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M4 12c4-8 12-10 16-10-2 6-6 12-12 14-2-2-4-4-4-4z" fill="white" opacity="0.95"/>
              </svg>
              <span className="text-2xl">NutriBite</span>
            </div>
          </div>

          {/* right links */}
          <div className="hidden sm:flex gap-4 items-center text-sm opacity-90">
            <a href="#" className="hover:underline">Blog</a>
            <a href="#" className="hover:underline">FAQs</a>
            <button aria-label="Cart" className="p-2 rounded-full border border-white/30"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none"><path d="M6 6h15l-1.5 9h-12L4 3" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg></button>
            <button aria-label="Profile" className="p-2 rounded-full border border-white/30"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none"><path d="M12 12a4 4 0 100-8 4 4 0 000 8zM4 20a8 8 0 0116 0" stroke="white" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"/></svg></button>
          </div>
        </div>

        {/* subtle divider line under nav to match screenshot */}
        <div className="absolute left-0 right-0 bottom-0 h-[1px] bg-white/20"></div>
      </div>
    </nav>
  );
}
