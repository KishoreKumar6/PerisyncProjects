import { Link } from "react-router-dom";
import { FaUser } from "react-icons/fa";
import { FiShoppingCart, FiMenu, FiX } from "react-icons/fi";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full border-b border-gray-200 bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">
        {/* Logo */}
        <div className="text-center md:text-left">
          <h1 className="font-extrabold text-2xl md:text-3xl playfairDisplay">
            Be Bold
          </h1>
          <p className="text-xs md:text-sm text-gray-500 montserrat tracking-wide uppercase">
            Beauty Store
          </p>
        </div>

        {/* Desktop Navbar */}
        <nav className="hidden md:flex space-x-6 text-md">
          <Link to="/" className="hover:text-gray-500 transition">SHOP ALL</Link>
          <Link to="/makeup" className="hover:text-gray-500 transition">MAKEUP</Link>
          <Link to="/skincare" className="hover:text-gray-500 transition">SKIN CARE</Link>
          <Link to="/haircare" className="hover:text-gray-500 transition">HAIR CARE</Link>
          <Link to="/about" className="hover:text-gray-500 transition">ABOUT</Link>
          <Link to="/contact" className="hover:text-gray-500 transition">CONTACT</Link>
        </nav>

        {/* Cart & User */}
        <div className="flex items-center gap-5">
          <FaUser className="hidden sm:block text-lg text-gray-800 cursor-pointer" />
          <span className="hidden sm:block font-bold montserrat text-sm">$0.00</span>
          <div className="relative text-xl text-gray-800 hover:text-black cursor-pointer">
            <FiShoppingCart />
            <span className="absolute -top-2 -right-3 bg-black text-white text-xs px-1 rounded-full">
              0
            </span>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-2xl text-gray-700"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <nav className="md:hidden bg-white border-t border-gray-200 shadow-md montserrat">
          <div className="flex flex-col items-center py-4 space-y-4 text-md">
            <Link to="/" className="hover:text-gray-500" onClick={() => setMenuOpen(false)}>SHOP ALL</Link>
            <Link to="/makeup" className="hover:text-gray-500" onClick={() => setMenuOpen(false)}>MAKEUP</Link>
            <Link to="/skincare" className="hover:text-gray-500" onClick={() => setMenuOpen(false)}>SKIN CARE</Link>
            <Link to="/haircare" className="hover:text-gray-500" onClick={() => setMenuOpen(false)}>HAIR CARE</Link>
            <Link to="/about" className="hover:text-gray-500" onClick={() => setMenuOpen(false)}>ABOUT</Link>
            <Link to="/contact" className="hover:text-gray-500" onClick={() => setMenuOpen(false)}>CONTACT</Link>
          </div>
        </nav>
      )}
    </header>
  );
}