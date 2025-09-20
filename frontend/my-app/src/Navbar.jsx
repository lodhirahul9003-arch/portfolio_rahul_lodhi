import React, { useState, useEffect } from "react";
import { Link, NavLink } from "react-router"; // ✅ yahi sahi import hai
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Clients", path: "/ourclient" },
    { name: "Contact", path: "/contact" },
  ];

  // Scroll detector
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full top-0 left-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0b0b1d]/95 backdrop-blur-lg shadow-lg border-b border-orange-500/40 text-white"
          : "bg-transparent text-white"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="text-2xl font-extrabold tracking-wide">
          <Link
            to="/"
            className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-pink-500 animate-gradient"
          >
            MyPortfolio
          </Link>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center space-x-8 font-medium">
          {navItems.map((item, i) => (
            <li
              key={item.path}
              className="opacity-100 animate-fadeInUp"
              style={{ animationDelay: `${i * 150}ms` }}
            >
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `relative group px-3 py-2 transition-all text-white ${
                    isActive ? "text-orange-400 font-bold" : ""
                  }`
                }
              >
                {item.name}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-orange-500 to-pink-500 transition-all duration-300 group-hover:w-full group-hover:shadow-[0_0_8px_#ff6a00]" />
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Mobile Button */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-orange-500/20 transition"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col px-6 py-4 space-y-3 bg-[#0b0b1d]/95 backdrop-blur-md shadow-xl border-t border-orange-500/40">
          {navItems.map((item, i) => (
            <li
              key={item.path}
              className="opacity-100 animate-fadeInUp"
              style={{ animationDelay: `${i * 200}ms` }}
            >
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `block px-4 py-2 rounded-lg transition-all duration-300 text-white hover:bg-gradient-to-r hover:from-orange-500 hover:to-pink-500 ${
                    isActive ? "bg-orange-500 text-white font-bold" : ""
                  }`
                }
                onClick={() => setOpen(false)}
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
