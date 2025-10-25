import React, { useState } from "react";
import { LoaderPinwheel } from "lucide-react";
import { ChevronUp, Search } from "lucide-react";
import Header from "./pages/Header";
import Dropdown from "./components/Dropdown";
import { Section1 } from "./pages/Section1";
import Section2 from "./pages/Section2";
import Section3 from "./pages/Section3";
import Section4 from "./pages/Section4";


const App = () => {
  const [allCononical, setCononical] = useState(false);

  const toggleCononical = () => {
    setCononical((prev) => !prev);
  };

  return (
    <div className="bg-[#28282B] text-white h-full w-full px-5">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex justify-between sticky z-50 top-0 bg-[#28282B]">
          {/* {left} */}
          <div className="flex gap-2">
            {" "}
            <div className="bg-orange-600 pt-3 pb-1">
              <LoaderPinwheel size={23} />
            </div>
            <div className="shrink-0">
              <p className="text-2xl translate-y-3 shrink-0">
                Canonical Ubuntu
              </p>
            </div>
          </div>
          {/* {center} */}
          <div>
            <div className="hidden xl:block">
              <Header />
            </div>{" "}
          </div>
          {/* {right} */}
          <div className="flex gap-3">
            <div className="relative hidden sm:block hover:bg-white/10">
              <button
                className="text-lg flex cursor-pointer"
                onClick={() => toggleCononical()}
              >
                <span
                  className={`px-2 py-3 shrink-0 ${
                    allCononical ? "bg-white/20" : ""
                  }`}
                >
                  All Cononical
                </span>
                <span>
                  <ChevronUp
                    className={`w-4 h-4 translate-y-5 transition-all duration-200 ${
                      allCononical ? "rotate-180" : ""
                    }`}
                  />
                </span>
              </button>
              {allCononical && (
                <div className="fixed z-10 left-100 top-11">
                  <Dropdown />
                </div>
              )}
            </div>{" "}
            <div className="text-lg shrink-0 hover:bg-white/10 cursor-pointer px-3 py-3">
              Sign in
            </div>
            <div className="text-lg hover:bg-white/10 cursor-pointer px-3 py-3">
              <Search />
            </div>
          </div>
        </header>

        {/* {body} */}
        <main className="mx-auto w-full">
          <div>
            <Section1 />
          </div>

          <div>
            <Section2 />
          </div>

          <div>
            <Section3 />
          </div>

          <div>
            <Section4 />
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
