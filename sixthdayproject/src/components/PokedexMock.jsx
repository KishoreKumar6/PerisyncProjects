import { useEffect, useState } from "react";
import {
  FaSearch,
  FaChevronDown,
  FaChevronUp,
  FaDice,
  FaSortAmountDown,
  FaHome,
  FaPlay,
  FaNewspaper,
  FaGamepad,
} from "react-icons/fa";
import { GiCardAceSpades } from "react-icons/gi";
import { FaTrophy } from "react-icons/fa";
import { TbPokeball } from "react-icons/tb";

import BrandTile from "./BrandTile";
import NavItem from "./NavItem";
import Select from "./Select";
import PokemonCard from "./PokemonCard";
import PokemonGrid from "./PokemonGrid";

export default function PokedexMock() {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [sortBy, setSortBy] = useState("Lowest Number (First)");

  // single search result
  const [pokemon, setPokemon] = useState(null);
  const [query, setQuery] = useState("");

  // 12-pokémon grid
  const [listLoading, setListLoading] = useState(true);
  const [pokemonList, setPokemonList] = useState([]);

  const sortOptions = [
    "Lowest Number (First)",
    "Highest Number (First)",
    "A → Z",
    "Z → A",
  ];

  // ---------- INITIAL 12 (grid) ----------
  useEffect(() => {
    const fetchInitial = async () => {
      try {
        setListLoading(true);
        const res = await fetch(
          "https://pokeapi.co/api/v2/pokemon?limit=12&offset=0"
        );
        const data = await res.json();

        // fetch details for each (to get id, types, official artwork)
        const details = await Promise.all(
          data.results.map((p) => fetch(p.url).then((r) => r.json()))
        );

        // default sort by lowest id (already is, but keep explicit)
        details.sort((a, b) => a.id - b.id);
        setPokemonList(details);
      } catch (e) {
        console.error(e);
      } finally {
        setListLoading(false);
      }
    };
    fetchInitial();
  }, []);

  // ---------- SEARCH BY NAME / ID ----------
  const handleSearch = async () => {
    if (!query) return;
    try {
      const res = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${query.toLowerCase()}`
      );
      if (!res.ok) throw new Error("Not found");
      const data = await res.json();
      setPokemon(data);
    } catch (e) {
      setPokemon(null);
      alert("Pokémon not found");
    }
  };

  // ---------- RANDOM ----------
  const handleRandom = async () => {
    const randomId = Math.floor(Math.random() * 1025) + 1;
    try {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
      const data = await res.json();
      setPokemon(data);
    } catch (e) {
      setPokemon(null);
    }
  };

  // ---------- SORT GRID ----------
  const applySort = (opt) => {
    let next = [...pokemonList];
    if (opt === "Lowest Number (First)") next.sort((a, b) => a.id - b.id);
    if (opt === "Highest Number (First)") next.sort((a, b) => b.id - a.id);
    if (opt === "A → Z") next.sort((a, b) => a.name.localeCompare(b.name));
    if (opt === "Z → A") next.sort((a, b) => b.name.localeCompare(a.name));
    setPokemonList(next);
  };

  return (
    <div className="min-h-screen bg-neutral-100 text-gray-900">
      {/* Top bar */}
      <div className="w-full border-b border-gray-300 shadow-lg bg-gray-100">
        <div className="mx-auto flex max-w-6xl justify-center px-4 text-xs h-[60px] items-center gap-1">
          <BrandTile label="Pokémon" />
          <BrandTile label="Shop" />
          <BrandTile label="About Us" />
          <div className="flex gap-1 ml-1">
            <BrandTile label="TCG" />
            <BrandTile label="Forums" />
            <BrandTile label="lastPic" />
          </div>
        </div>
      </div>

      {/* Nav bar */}
      <nav className="sticky top-0 z-20 w-full border-b bg-white/95 backdrop-blur border-gray-300">
        <div className="mx-auto grid max-w-4xl grid-cols-7 px-2 text-[13px]">
          <NavItem icon={<FaHome />} label="Home" />
          <NavItem icon={<TbPokeball />} label="Pokédex" active />
          <NavItem icon={<FaGamepad />} label="Video Games & Apps" />
          <NavItem icon={<GiCardAceSpades />} label="Trading Card Game" />
          <NavItem icon={<FaPlay />} label="Animation" />
          <NavItem icon={<FaTrophy />} label="Play! Pokémon Events" />
          <NavItem icon={<FaNewspaper />} label="News" />
        </div>
      </nav>

      {/* Header */}
      <div className="bg-black min-h-screen">
        <div className="mx-auto max-w-4xl px-10 bg-white">
          <h1 className="py-6 text-3xl tracking-tight">Pokédex</h1>
        </div>

        {/* Search section */}
        <section className="mx-auto max-w-4xl px-4 bg-white">
          <div className="bg-neutral-900 p-6 text-white shadow">
            <div className="flex gap-8">
              <div className="md:col-span-2 ml-10">
                <label className="block text-2xl text-white">Name or Number</label>
                <div className="mt-2 flex gap-4">
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search Pokémon"
                    className="w-[75%] bg-white px-3 py-2 text-neutral-900 outline-none ring-0 focus:ring-2 focus:ring-red-600 border border-gray-300"
                  />
                  <button
                    onClick={handleSearch}
                    className="rounded bg-orange-500 px-5 text-white transition hover:bg-orange-600"
                  >
                    <FaSearch />
                  </button>
                </div>
                <p className="mt-3 text-sm text-white/90">
                  Use the Advanced Search to explore Pokémon by type, weakness, Ability, and more!
                </p>
              </div>

              <div className="md:col-span-3 flex-1">
                <div className="rounded-xl bg-green-500 p-4 text-lg font-medium shadow">
                  Search for a Pokémon by name or using its National Pokédex number.
                </div>
              </div>
            </div>

            {/* Advanced Search Toggle */}
            <div className="bg-gray-300/30 py-1 mt-3">
              <button
                onClick={() => setShowAdvanced((s) => !s)}
                className="mx-auto mt-3 flex items-center gap-2 text-sm text-neutral-300 hover:text-white"
              >
                {showAdvanced ? <FaChevronUp /> : <FaChevronDown />}
                {showAdvanced ? "Hide Advanced Search" : "Show Advanced Search"}
              </button>
            </div>

            {showAdvanced && (
              <div className="mt-6 grid grid-cols-1 gap-4 rounded-xl bg-neutral-800 p-4 md:grid-cols-3">
                <Select label="Type" options={["Any", "Fire", "Water", "Grass", "Electric", "Psychic"]} />
                <Select label="Weakness" options={["Any", "Ground", "Rock", "Water", "Ice", "Dark"]} />
                <Select label="Ability" options={["Any", "Overgrow", "Blaze", "Torrent", "Static"]} />
                <Select label="Height" options={["Any", "Short", "Medium", "Tall"]} />
                <Select label="Weight" options={["Any", "Light", "Medium", "Heavy"]} />
                <Select label="Number Range" options={["001–151", "152–251", "252–386", "All"]} />
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="mt-6 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <button
              onClick={handleRandom}
              className="flex items-center gap-2 rounded bg-sky-500 px-5 py-2 font-semibold text-white w-[35%] shadow transition hover:bg-sky-600"
            >
              <FaDice /> Surprise Me!
            </button>

            <div className="relative">
              <button
                onClick={() => setSortOpen((o) => !o)}
                className="flex items-center gap-2 rounded border text-white px-8 py-3 text-sm font-medium shadow bg-black hover:bg-neutral-900"
              >
                <TbPokeball className="text-white h-5 w-5" />
                <span className="font-semibold">{sortBy}</span>
                <FaSortAmountDown />
              </button>
              {sortOpen && (
                <div className="absolute right-0 z-10 mt-2 w-56 overflow-hidden rounded-xl border bg-white shadow-lg">
                  {sortOptions.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => {
                        setSortBy(opt);
                        setSortOpen(false);
                        applySort(opt);
                      }}
                      className={`block w-full px-4 py-2 text-left text-sm hover:bg-neutral-100 ${
                        opt === sortBy ? "bg-neutral-50 font-semibold" : ""
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Single search result (optional) */}
          {pokemon && (
            <div className="mt-6">
              <PokemonCard pokemon={pokemon} />
            </div>
          )}

          {/* GRID of 12 */}
          <div className="mt-10">
            {listLoading ? (
              <GridSkeleton />
            ) : (
              <PokemonGrid list={pokemonList} />
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

// simple skeleton while the 12 load
function GridSkeleton() {
  return (
    <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className="rounded-xl bg-white shadow p-3 animate-pulse">
          <div className="rounded-xl bg-gray-200 h-56" />
          <div className="mt-3 h-3 w-16 bg-gray-200 rounded" />
          <div className="mt-2 h-5 w-32 bg-gray-200 rounded" />
          <div className="mt-3 flex gap-2">
            <div className="h-6 w-16 bg-gray-200 rounded" />
            <div className="h-6 w-16 bg-gray-200 rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}
