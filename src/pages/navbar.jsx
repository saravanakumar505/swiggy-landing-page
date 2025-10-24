import React, { useState } from "react";
import { Menu, X, MapPin, Search } from "lucide-react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 px-4 md:px-10 py-4 flex justify-between items-center">
     
      <div className="flex items-center gap-2">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/1/13/Swiggy_logo.png"
          alt="Swiggy Logo"
          className="w-8 h-8"
        />
        <h1 className="text-2xl font-bold text-orange-600">swiggy</h1>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-8">
        {/* Location */}
        <div className="flex items-center gap-2 text-gray-600">
          <MapPin size={18} className="text-orange-600" />
          <span>Chennai, India</span>
        </div>

        {/* Search Bar */}
        <div className="flex items-center bg-gray-100 px-3 py-2 rounded-full">
          <Search size={18} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search for restaurants or dishes"
            className="bg-transparent outline-none px-2 w-56 text-sm"
          />
        </div>

        {/* Auth Buttons */}
        <div className="flex items-center gap-4">
          <button className="text-gray-700 font-medium hover:text-orange-600">
            Login
          </button>
          <button className="bg-orange-600 text-white px-4 py-2 rounded-full hover:bg-orange-700 transition">
            Sign Up
          </button>
        </div>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-orange-600"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="absolute top-16 left-0 w-full bg-white shadow-lg py-5 space-y-4 text-center md:hidden">
          <div className="flex justify-center items-center gap-2 text-gray-600">
            <MapPin size={18} className="text-orange-600" />
            <span>Chennai, India</span>
          </div>

          <div className="flex justify-center items-center bg-gray-100 mx-10 px-3 py-2 rounded-full">
            <Search size={18} className="text-gray-500" />
            <input
              type="text"
              placeholder="Search for food..."
              className="bg-transparent outline-none px-2 text-sm w-full"
            />
          </div>

          <div className="flex flex-col gap-3">
            <button className="text-gray-700 font-medium hover:text-orange-600">
              Login
            </button>
            <button className="bg-orange-600 text-white px-6 py-2 rounded-full mx-auto hover:bg-orange-700 transition">
              Sign Up
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
