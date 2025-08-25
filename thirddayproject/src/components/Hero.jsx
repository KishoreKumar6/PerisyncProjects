import hero from "../assets/deer-hero.jpg";
import { ArrowRight, Grid } from "lucide-react";
import ApparelSection from "./ApparelSection";
import ElevateHuntingSection from "./ElevateHuntingSection";
import AdventureSection from "./AdventureSection";
import GearSection from "./GearSection";
import MountainExperience from "./MountainExperience";
import Gridjsx from "./Gridjsx"

export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto my-6 ">
      <div className="relative overflow-hidden rounded-3xl border border-gray-200">
        {/* Image */}
        <img
          src={hero}
          alt="Wildlife"
          className="h-[520px] w-full object-cover rounded-3xl md:h-[620px]"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/10"></div>

        {/* Text */}
        <div className="absolute left-5 top-5 sm:left-10 sm:top-10 max-w-[760px]">
          <h1
            className="uppercase leading-[0.85] text-white text-5xl sm:text-7xl md:text-8xl"
            style={{ fontFamily: "'Archivo Black', sans-serif" }}
          >
            Adventure
            <br />
            begins with
            <br />
            solid gear
          </h1>

          <a
            href="#"
            className="mt-6 inline-flex items-center gap-2 bg-orange-500 px-5 py-3 font-semibold text-white rounded-xl hover:bg-orange-600 transition"
          >
            Explore All <ArrowRight className="h-5 w-5" />
          </a>
        </div>

        {/* Caption */}
        <p className="absolute left-5 bottom-5 sm:left-8 text-white/90 text-sm sm:text-base max-w-[520px] lg:w-90 md:w-75 w-45">
          Range of Accessories, Hunting・Camping Gears, Tents, Outdoor Clothing,
          Sleeping Bags etc.
        </p>

        {/* Wildlife script */}
        <p
          className="absolute right-6 bottom-6 text-white text-4xl sm:text-5xl"
          style={{ fontFamily: "'Pacifico', cursive" }}
        >
          Wildlife
        </p>
      </div>
      <ApparelSection />
      <ElevateHuntingSection />
      <AdventureSection />
      <GearSection />
      <MountainExperience />
      <Gridjsx />
    </section>
  );
}
