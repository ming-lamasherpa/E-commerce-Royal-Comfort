// --- Navbar.jsx ---

import { Armchair, Check, Info, Search, ShoppingCart, Heart, User, Menu } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-sm text-[#029fae] font-inter font-medium capitalize border-b-2 border-[#029fae] pb-1"
      : "text-sm text-[#636270] font-inter font-medium capitalize hover:text-[#029fae] transition-colors duration-200";

  return (
    <div>
      {/* navbar top */}
      <div className="navbar_top flex items-center justify-center bg-[#272343] h-[45px] w-full">
        <div className="lg:container flex justify-between items-center px-4">
          <p className="flex items-center gap-2 text-sm font-inter font-normal text-white capitalize">
            <Check size={16} /> Free on all orders over $50
          </p>
          <div className="navbar_top_right flex items-center gap-6">
            <select
              defaultValue="English" // Changed default value to match option
              className="bg-transparent h-[30px] w-[70px] text-sm font-inter font-normal capitalize text-white outline-none focus:outline-none"
            >
              <option className="bg-[#272343] text-white">English</option>
              <option className="bg-[#272343] text-white">Nepali</option>
            </select>

            <Link to="/faqs" className="text-sm text-white font-inter capitalize hover:text-[#029fae] transition-colors duration-200">
              Faqs
            </Link>

            <Link to="/help" className="flex items-center text-sm text-white font-inter capitalize gap-1 hover:text-[#029fae] transition-colors duration-200">
              <Info size={16} /> Need help
            </Link>
          </div>
        </div>
      </div>

      {/* navbar middle */}
      <div className="navbar_middle flex items-center justify-center bg-[#f0f2f3] w-full h-[84px] shadow-sm">
        <div className="lg:container grid grid-cols-1 md:grid-cols-3 items-center gap-4 px-4">
          <div className="logo_wrapper flex justify-center md:justify-start">
            <Link
              to="/"
              className="text-3xl font-inter font-medium capitalize flex items-center gap-2"
            >
              <Armchair size="2rem" color="#029fae" />
              Royal comfort
            </Link>
          </div>

          <div className="search_box w-full flex justify-center">
            <form action="#" className="max-w-[443px] w-full h-[44px] relative">
              <input
                type="text"
                placeholder="Search here...."
                className="max-w-[443px] w-full h-full bg-white rounded-lg pl-4 pr-12 focus:outline-none focus:ring-2 focus:ring-[#029fae]"
              />
              <button type="submit" className="absolute top-1/2 right-4 -translate-y-1/2 p-1 rounded-full hover:bg-gray-100 transition-colors duration-200">
                <Search size="22px" color="#272343" />
              </button>
            </form>
          </div>

          {/* navbar middle right */}
          <div className="navbar_middle_right flex items-center justify-center md:justify-end gap-4 mt-4 md:mt-0">
            <button className="btn capitalize flex items-center gap-1 text-[#272343] hover:text-[#029fae] transition-colors duration-200">
              <ShoppingCart size={22} /> Cart{" "}
              <div className="badge badge-sm bg-[#029fae] text-white p-2 rounded-full flex items-center justify-center text-xs">2</div>
            </button>
            <button className="btn capitalize flex items-center gap-1 text-[#272343] hover:text-[#029fae] transition-colors duration-200">
              <Heart size={22} />
            </button>

            <div className="dropdown dropdown-end"> {/* Changed to dropdown-end for better positioning */}
              <div tabIndex={0} role="button" className="btn m-1 flex items-center text-[#272343] hover:text-[#029fae] transition-colors duration-200">
                <User size={22} />
              </div>
              <ul
                tabIndex={0}
                className="dropdown-content menu bg-white rounded-box z-[1] w-52 p-2 shadow-lg border border-gray-100" // Added z-index for dropdown
              >
                <li>
                  <Link to="/account" className="hover:bg-[#f0f2f3] transition-colors duration-200">Account</Link>
                </li>
                <li>
                  <Link to="/logout" className="hover:bg-[#f0f2f3] transition-colors duration-200">Logout</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* navbar bottom */}
      <div className="navbar_bottom flex items-center justify-center w-full h-[75px] bg-white border-b-[1px] border-[#e1e3e5] shadow-sm">
        <div className="lg:container flex flex-col md:flex-row items-center justify-between px-4">
          <div className="navbar_bottom_left flex flex-col md:flex-row items-center gap-8">
            <div className="dropdown dropdown-start">
              <div
                tabIndex={0}
                role="button"
                className="btn m-1 flex items-center gap-5 capitalize bg-[#029fae] text-white hover:bg-[#028b9c] transition-colors duration-300"
              >
                <Menu size={20} /> All categories
              </div>
              <ul
                tabIndex={0}
                className="dropdown-content menu bg-white rounded-box z-[1] w-52 p-2 shadow-lg border border-gray-100"
              >
               <li><Link to="/shop/chair" className="hover:bg-[#f0f2f3] transition-colors duration-200">Chair</Link></li>
                <li><Link to="/shop/sofa" className="hover:bg-[#f0f2f3] transition-colors duration-200">Sofa</Link></li>
                <li><Link to="/shop/table" className="hover:bg-[#f0f2f3] transition-colors duration-200">Table</Link></li>
                <li><Link to="/shop/bed" className="hover:bg-[#f0f2f3] transition-colors duration-200">Bed</Link></li>
                <li><Link to="/shop/lamp" className="hover:bg-[#f0f2f3] transition-colors duration-200">Lamp</Link></li>
              </ul>
            </div>

            <nav className="flex items-center gap-8 mt-4 md:mt-0">
              <NavLink to="/" className={navLinkClass}>
                Home
              </NavLink>
              <NavLink to="/shop" className={navLinkClass}>
                Shop
              </NavLink>
              <NavLink to="/product" className={navLinkClass}>
                Product
              </NavLink>
              
              
              <NavLink to="/about" className={navLinkClass}>
                About
              </NavLink>
              <NavLink to="/contact" className={navLinkClass}> {/* Added Contact Us page */}
                Contact
              </NavLink>
            </nav>
          </div>

          <div className="navbar_bottom_right mt-4 md:mt-0">
            <p className="text-sm text-[#636270] font-inter font-normal capitalize">
              contact: <span className="text-[#272343] font-medium">(808) 555-0111</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;