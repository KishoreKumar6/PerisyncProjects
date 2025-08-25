import pokemonLogo from "../assets/pokemon-logo.png";
import pickachuLogo from "../assets/pickachu.png";      // ensure filename matches
import aboutusLogo from "../assets/aboutus.png";
import pokemonLegend from "../assets/pokemonLegend.png";
import lastPic from "../assets/lastPic.png";

export default function BrandTile({ label }) {
  if (label === "Pokémon") {
    return (
      <div className="h-[44px] w-[96px] flex items-center justify-center">
        <img
          src={pokemonLogo}
          alt="Pokémon"
          className="h-full object-contain border px-1 border-gray-300 bg-white
                     shadow-[8px_0_12px_-4px_rgba(0,0,0,0.2),-8px_0_12px_-4px_rgba(0,0,0,0.2)]"
        />
      </div>
    );
  }

  if (label === "Shop") {
    return (
      <div className="h-[44px] w-[78px] flex items-center justify-center">
        <img
          src={pickachuLogo}
          alt="Shop"
          className="h-full object-contain border px-1 border-gray-300 bg-white"
        />
      </div>
    );
  }

  if (label === "About Us") {
    return (
      <div className="h-[44px] w-[96px] flex items-center justify-center">
        <img
          src={aboutusLogo}
          alt="About Us"
          className="h-full object-contain border border-gray-300
                     shadow-[8px_0_12px_-4px_rgba(0,0,0,0.2),-8px_0_12px_-4px_rgba(0,0,0,0.2)]"
        />
      </div>
    );
  }

  if (label === "TCG") {
    return (
      <div className="h-[44px] w-[120px] flex items-center justify-center">
        <img
          src={pokemonLogo}
          alt="TCG"
          className="h-full object-contain border px-1 py-2 border-gray-400 bg-gray-800"
        />
      </div>
    );
  }

  if (label === "Forums") {
    return (
      <div className="h-[44px] w-[120px] flex items-center justify-center">
        <img
          src={pokemonLegend}
          alt="Forums"
          className="h-full w-full object-cover border border-gray-400"
        />
      </div>
    );
  }

  if (label === "lastPic") {
    return (
      <div className="h-[44px] w-[120px] flex items-center justify-center">
        <img
          src={lastPic}
          alt="Last"
          className="h-full w-full object-cover border border-gray-400"
        />
      </div>
    );
  }

  // Fallback text tile (if you ever use a plain label)
  return (
    <div className="rounded-md px-3 py-1 text-xs font-bold text-gray-800 bg-white border">
      {label}
    </div>
  );
}
