import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-pink-50 m-5 mt-20">
      {/* Newsletter */}
      <div className="max-w-7xl px-6 py-10 border-b border-gray-200 flex flex-col md:flex-row items-center justify-between">
        <h3 className="text-3xl mb-4 md:mb-0 playfairDisplay">Subscribe to our newsletter</h3>
        <div className="flex">
          <input
            type="email"
            placeholder="Your email address..."
            className="px-6 py-3 border border-gray-300 w-[400px] focus:outline-none bg-white"
          />
          <button className="bg-black text-white px-6 py-2 ml-5 hover:bg-gray-900 cursor-pointer">
            SUBSCRIBE
          </button>
        </div>
      </div>

      {/* Links */}
      <div className="max-w-6xl px-6 py-10 flex justify-between ">
        {/* Logo */}
        <div>
          <h2 className="text-2xl font-bold playfairDisplay">Be Bold</h2>
          <p className="text-sm text-gray-500 playfairDisplay">BEAUTY STORE</p>
        </div>

        {/* Navigation */}
        <div className="flex space-x-30">
          <div className="flex flex-col space-y-2">
            <Link to="/">Shop All</Link>
            <Link to="/makeup">Makeup</Link>
            <Link to="/skincare">Skin Care</Link>
            <Link to="/haircare">Hair Care</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>

          {/* Policies */}
          <div className="flex flex-col space-y-2">
            <Link to="/refund">Refund Policy</Link>
            <Link to="/terms">Terms & Conditions</Link>
            <Link to="/faq">FAQ</Link>
            <Link to="/privacy">Privacy Policy</Link>
          </div>
          <div className="flex items-center">
            <div className="flex gap-4 mt-4">
              <a href="#" className="hover:text-pink-600">
                <FaFacebookF />
              </a>
              <a href="#" className="hover:text-pink-600">
                <FaTwitter />
              </a>
              <a href="#" className="hover:text-pink-600">
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-pink-50 border-t border-gray-200 py-4  text-lg text-gray-600">
        Copyright © 2025 <span className="font-bold">Be Bold</span> | Powered by
        Be Bold
      </div>
    </footer>
  );
}
