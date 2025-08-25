import { Youtube, Linkedin, Instagram, Facebook, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 py-8">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center space-y-6">
        
        {/* Social Icons */}
        <div className="flex items-center space-x-6">
          <a
            href="#"
            className="text-gray-500 hover:text-gray-700 text-sm"
            aria-label="Blog"
          >
            Blog
          </a>
          <a
            href="#"
            className="text-gray-500 hover:text-gray-700"
            aria-label="Twitter"
          >
            <Twitter className="w-5 h-5" aria-hidden="true" />
          </a>
          <a
            href="#"
            className="text-gray-500 hover:text-gray-700"
            aria-label="YouTube"
          >
            <Youtube className="w-5 h-5" aria-hidden="true" />
          </a>
          <a
            href="#"
            className="text-gray-500 hover:text-gray-700"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5" aria-hidden="true" />
          </a>
          <a
            href="#"
            className="text-gray-500 hover:text-gray-700"
            aria-label="Instagram"
          >
            <Instagram className="w-5 h-5" aria-hidden="true" />
          </a>
          <a
            href="#"
            className="text-gray-500 hover:text-gray-700"
            aria-label="Facebook"
          >
            <Facebook className="w-5 h-5" aria-hidden="true" />
          </a>
        </div>

        {/* Links */}
        <div className="flex space-x-6 text-sm text-gray-600">
          <a href="#" aria-label="About Google">About Google</a>
          <a href="#" aria-label="Google Products">Google Products</a>
          <a href="#" aria-label="Privacy Policy">Privacy</a>
          <a href="#" aria-label="Terms of Service">Terms</a>
        </div>

        {/* Language */}
        <div className="text-sm text-gray-500">English – India</div>
      </div>
    </footer>
  );
};

export default Footer;
