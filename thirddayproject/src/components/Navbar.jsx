import { Search, ShoppingCart } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-1 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-4">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <span className="inline-grid place-items-center h-9 w-9 rounded-full bg-gray-900 text-white">🦌</span>
          <span className="font-extrabold tracking-wide text-black">WILDMARK</span>
        </a>

        {/* Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <a href="#" className="text-black font-bold p-1 rounded-lg hover:shadow-lg">Clothing</a>
          <a href="#" className="text-black font-bold p-1 rounded-lg hover:shadow-lg">Camping</a>
          <a href="#" className="text-black font-bold p-1 rounded-lg hover:shadow-lg">Outdoor Gears</a>
          <a href="#" className="text-black font-bold p-1 rounded-lg hover:shadow-lg">Accessories</a>
          <a href="#" className="text-black font-bold p-1 rounded-lg hover:shadow-lg">Hunting</a>
        </nav>

        {/* Icons + Button */}
        <div className="flex items-center gap-3">
          <button className="p-2 rounded-full hover:bg-gray-100">
            <Search className="h-5 w-5 text-gray-700" />
          </button>
          <button className="p-2 rounded-full hover:bg-gray-100">
            <ShoppingCart className="h-5 w-5 text-gray-700" />
          </button>
          <a
            href="#"
            className="hidden sm:inline-block bg-orange-500 text-white font-semibold px-4 py-2 rounded-full hover:bg-orange-600 transition"
          >
            Shop Now
          </a>
        </div>
      </div>
    </header>
  );
}