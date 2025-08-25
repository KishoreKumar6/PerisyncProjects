import mountainBg from "../assets/mountain-bg.png";
import redFlag from "../assets/red-flag.png";
import hiker from "../assets/hiker.png";
import pathLine from "../assets/path-line.png";

export default function MountainExperience() {
  return (
    <section className="relative w-full h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <img
        src={mountainBg}
        alt="Mountain Background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay Text */}
      <div className="absolute top-8 w-full text-center">
        <p className="text-orange-500 text-3xl font-bold italic">
          Mountain's
        </p>
        <h1 className="text-[15vw] font-extrabold uppercase tracking-tight text-white opacity-50 leading-none">
          Experience
        </h1>
      </div>

      {/* Flag */}
      <img
        src={redFlag}
        alt="Flag"
        className="absolute top-[10%] sm:right-[64%] sm:w-12 md:w-16 w-10 left-[24%] lg:w-8 lg:top-[0%] lg:left-[27%]"
      />

      {/* Path Line */}
      <img
        src={pathLine}
        alt="Path Line"
        className="absolute sm:w-[30%] md:w-[20%] sm:right-[36%] sm:top-[0%] lg:h-180 lg:left-[45%] rotate-320 sm:h-150 lg:-top-[27%]"
      />

      {/* Hiker */}
      <img
        src={hiker}
        alt="Hiker"
        className="absolute bottom-0 right-[25%] w-32 md:w-40"
      />
    </section>
  );
}
