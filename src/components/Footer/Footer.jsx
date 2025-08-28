// --- START OF FILE Footer.jsx ---
import { Link } from "react-router-dom";
import { Armchair, MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#272343] text-white py-10 mt-10">
      <div className="lg:container px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* About Us */}
        <div className="footer_section">
          <Link
            to="/"
            className="text-3xl font-inter font-medium capitalize flex items-center gap-2 mb-4"
          >
            <Armchair size="2rem" color="#029fae" />
            Royal comfort
          </Link>
          <p className="text-sm text-gray-300 leading-relaxed max-w-sm">
            At Royal Comfort, we believe in crafting more than just furniture; we craft experiences. Discover quality, style, and comfort that transforms your home.
          </p>
          <div className="flex space-x-4 mt-4">
            {/* Social Media Icons - Placeholder */}
            <a href="#" className="text-gray-300 hover:text-[#029fae] transition-colors duration-200">
              <img src="https://img.icons8.com/ios-filled/24/ffffff/facebook-new.png" alt="Facebook" />
            </a>
            <a href="#" className="text-gray-300 hover:text-[#029fae] transition-colors duration-200">
              <img src="https://img.icons8.com/ios-filled/24/ffffff/instagram-new--v1.png" alt="Instagram" />
            </a>
            <a href="#" className="text-gray-300 hover:text-[#029fae] transition-colors duration-200">
              <img src="https://img.icons8.com/ios-filled/24/ffffff/twitter--v1.png" alt="Twitter" />
            </a>
            <a href="#" className="text-gray-300 hover:text-[#029fae] transition-colors duration-200">
              <img src="https://img.icons8.com/ios-filled/24/ffffff/linkedin.png" alt="LinkedIn" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer_section">
          <h4 className="text-xl font-inter font-semibold mb-5 text-[#029fae]">Quick Links</h4>
          <ul className="space-y-3">
            <li>
              <Link to="/about" className="text-sm text-gray-300 hover:text-[#029fae] transition-colors duration-200">About Us</Link>
            </li>
            <li>
              <Link to="/contact" className="text-sm text-gray-300 hover:text-[#029fae] transition-colors duration-200">Contact Us</Link>
            </li>
            <li>
              <Link to="/shop" className="text-sm text-gray-300 hover:text-[#029fae] transition-colors duration-200">Shop</Link>
            </li>
            <li>
              <Link to="/faqs" className="text-sm text-gray-300 hover:text-[#029fae] transition-colors duration-200">FAQs</Link>
            </li>
            <li>
              <Link to="/pages/privacy-policy" className="text-sm text-gray-300 hover:text-[#029fae] transition-colors duration-200">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/pages/terms-of-service" className="text-sm text-gray-300 hover:text-[#029fae] transition-colors duration-200">Terms of Service</Link>
            </li>
          </ul>
        </div>

        {/* Categories */}
        <div className="footer_section">
          <h4 className="text-xl font-inter font-semibold mb-5 text-[#029fae]">Categories</h4>
          <ul className="space-y-3">
            <li>
              <Link to="/shop/chair" className="text-sm text-gray-300 hover:text-[#029fae] transition-colors duration-200">Chairs</Link>
            </li>
            <li>
              <Link to="/shop/sofa" className="text-sm text-gray-300 hover:text-[#029fae] transition-colors duration-200">Sofas</Link>
            </li>
            <li>
              <Link to="/shop/table" className="text-sm text-gray-300 hover:text-[#029fae] transition-colors duration-200">Tables</Link>
            </li>
            <li>
              <Link to="/shop/bed" className="text-sm text-gray-300 hover:text-[#029fae] transition-colors duration-200">Beds</Link>
            </li>
            <li>
              <Link to="/shop/lamp" className="text-sm text-gray-300 hover:text-[#029fae] transition-colors duration-200">Lamps</Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer_section">
          <h4 className="text-xl font-inter font-semibold mb-5 text-[#029fae]">Contact Info</h4>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <MapPin size={20} className="mt-1 text-[#029fae]" />
              <p className="text-sm text-gray-300">123 Royal Street, Comfort City, RC 98765</p>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={20} className="text-[#029fae]" />
              <p className="text-sm text-gray-300">(808) 555-0111</p>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={20} className="text-[#029fae]" />
              <p className="text-sm text-gray-300">info@royalcomfort.com</p>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
        <p>&copy; {new Date().getFullYear()} Royal Comfort. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
// --- END OF FILE Footer.jsx ---