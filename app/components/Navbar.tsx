"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const menuItems = [
  "AI Offerings",
  "Managed Services",
  "Consulting",
  "Outsourcing",
  "Capabilities",
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-black py-3 shadow-lg" : "bg-black py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Logo */}
        <div className="text-white font-bold text-xl">
          JVJ OPTICALS
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-8 text-white text-sm">
          {menuItems.map((item) => (
            <Link key={item} href="#">
              {item}
            </Link>
          ))}
        </nav>

        {/* Desktop Button */}
        <button className="hidden md:block border border-white text-white px-5 py-2 text-sm hover:bg-white hover:text-black transition">
          ENQUIRE
        </button>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Full Menu */}
      {isOpen && (
        <div className="md:hidden bg-black text-white px-6 pt-4 pb-6">
          {menuItems.map((item, index) => (
            <div
              key={item}
              className="flex items-center justify-between py-4 border-b border-gray-700"
            >
              <span className="text-lg">{item}</span>
              <span className="text-xl">▾</span>
            </div>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;