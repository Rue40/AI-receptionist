import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0b132b]/95 backdrop-blur-md shadow-lg py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-white cursor-pointer">
          <span className="text-red-500">Reception</span> Odoo AI
        </h1>

        {/* Nav links */}
        <ul className="hidden md:flex space-x-8 text-white font-medium">
          <li>
            <NavLink to="/" className="hover:text-red-400 transition">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/how" className="hover:text-red-400 transition">
              How It Works
            </NavLink>
          </li>
          <li>
            <NavLink to="/integrations" className="hover:text-red-400 transition">
              Integrations
            </NavLink>
          </li>
          <li>
            <NavLink to="/pricing" className="hover:text-red-400 transition">
              Pricing
            </NavLink>
          </li>
          <li>
            <NavLink to="/setup" className="hover:text-red-400 transition">
              Set Up
            </NavLink>
          </li>
        </ul>

        {/* Buttons */}
        <div className="hidden md:flex space-x-4">
          <button className="px-5 py-2 border border-red-500 text-red-500 rounded-full hover:bg-red-500 hover:text-white transition">
            Login
          </button>
          <button className="px-5 py-2 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-full shadow-md hover:scale-105 transition">
            Get Started
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
