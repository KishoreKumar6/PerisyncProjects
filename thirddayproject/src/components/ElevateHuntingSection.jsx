import { motion } from "framer-motion";
import deerImage from "../assets/deer.png";
import hunterImage from "../assets/hunter.png";
import flagImage from "../assets/flag.png";

export default function ElevateHuntingSection() {
  return (
    <section className="bg-white lg:mt-15 py-16 px-6 md:px-20">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center">
        {/* Left Content */}
        <div className="relative">
          <img
            src={flagImage}
            alt="Flag"
            className="w-30 rotate-345 mb-15 bottom-4 relative ml-20"
          />
          <span
            className="align-baseline relative bottom-10 sm:bottom-15 lg:left-96 left-5 md:bottom-30 lg:bottom-32 text-orange-500 text-5xl md:left-59"
            style={{ fontFamily: "'Pacifico', cursive" }}
          >
            Adventures
          </span>
          <p className="text-lg font-semibold mb-2">
            <span className="font-bold">Hunting, Camping & Outdoor</span> Gear
          </p>
          <p className="mb-4 text-black">That's Engineered To Perform</p>

          {/* Hunter Image */}
          <div className="relative lg:w-55 lg:h-75 rotate-350 overflow-hidden ml-[70%] rounded-lg shadow-lg border-4 border-white bottom-50 left-5 ">
            <img
              src={hunterImage}
              alt="Hunter"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right Content */}
        <div className="ml-[30%] relative bottom-40 text-right md:bottom-25">
          <h2 className="text-4xl md:text-6xl font-extrabold leading-tight">
            DESIGNED FOR <span className="text-gray-400">TOUGH</span> CLIMATES
          </h2>
          <p className="mt-4 text-gray-700">
            Hunting jackets offer{" "}
            <span className="font-bold">synthetic insulation</span>
          </p>
          <button className="mt-6 px-6 py-3 bg-brown-800 text-white rounded-lg">
            EXPLORE JACKETS →
          </button>
        </div>
      </div>

      {/* Animated Text Overlap (framer-motion)*/}
      <div className="relative text-center overflow-hidden bottom-60 md:bottom-40">
        <motion.span
          initial={{ x: "-100%" }}
          whileInView={{ x: -250 }}
          transition={{ duration: 2 }}
          viewport={{ once: true }}
          className="block text-green-600 font-extrabold text-7xl md:text-9xl tracking-tight"
        >
          ELEVATE-
        </motion.span>

        <motion.span
          initial={{ x: "100%" }}
          whileInView={{ x: 250 }}
          transition={{ duration: 3 }}
          viewport={{ once: true }}
          className="block text-orange-500 font-extrabold text-7xl md:text-9xl tracking-tight"
        >
          HUNTING
        </motion.span>

       
      </div>

       <img
          src={deerImage}
          alt="Deer"
          className="relative bottom-70 left-1/3 transform -translate-x-1/2 w-64 md:w-55 md:bottom-49"
        />
    </section>
  );
}
