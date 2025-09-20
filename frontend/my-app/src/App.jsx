import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router";
import Navbar from "./Navbar";
import Home from "./Home";
import About from "./About";
import Services from "./component/Services";
import OurClient from "./component/OurClient";
import Contact from "./component/Contact";
import Footer from "./component/Footer";
import MySkill from "./component/Services";
import { Sun, Moon } from "lucide-react";

const App = () => {
  const [darkMode, setDarkMode] = useState(false);

  // Apply theme to <html> root
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  // Load theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
    }
  }, []);

  return (
    <div className="font-poppins min-h-screen bg-white text-black dark:bg-black dark:text-white transition-colors duration-500">
      {/* Navbar */}
      <Navbar />

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/myskill" element={<MySkill />} />
        <Route path="/services" element={<Services />} />
        <Route path="/ourclient" element={<OurClient />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />

      {/* Fixed Theme Toggle Button (right side) */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="fixed right-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full shadow-lg bg-gray-200 dark:bg-gray-800 hover:scale-110 transition"
      >
        {darkMode ? <Sun size={22} className="text-yellow-400" /> : <Moon size={22} className="text-gray-900" />}
      </button>
    </div>
  );
};

export default App;
