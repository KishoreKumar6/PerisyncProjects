import { useState } from "react";
import { FaSearch } from "react-icons/fa";

export default function SearchBar() {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    alert(`Searching for: ${query}`);
  };

  return (
    <div className="bg-gray-800 text-white p-6 flex flex-col items-center">
      <h2 className="text-2xl mb-4">Pokédex</h2>

      <div className="flex w-full max-w-lg">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Name or Number"
          className="p-2 rounded-l-md w-full text-black"
        />
        <button
          onClick={handleSearch}
          className="bg-orange-500 p-2 rounded-r-md"
        >
          <FaSearch />
        </button>
      </div>

      <p className="mt-4 text-gray-300">
        Search for a Pokémon by name or using its National Pokédex number.
      </p>

      <button className="mt-6 bg-blue-500 px-4 py-2 rounded">
        Surprise Me!
      </button>
    </div>
  );
}
