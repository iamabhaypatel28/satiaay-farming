"use client";
import { Menu, X, Search } from "lucide-react";
import React, { useEffect, useState } from "react";
import Image from "next/image";

const Header = ({ onNavigate, currentPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: "Home", key: "home" },
    { name: "Mushrooms", key: "mushrooms" },
    { name: "Farming Guide", key: "farming" },
    { name: "Buy/Order", key: "business" },
    { name: "About", key: "about" },
  ];

  const handleMenuClick = (menuKey) => {
    if (onNavigate) {
      onNavigate(menuKey);
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed w-full z-50 transition-all duration-500 ${
          scrollY > 50
            ? "bg-white/98 backdrop-blur-xl shadow-2xl border-b border-green-100"
            : "bg-white/90 backdrop-blur-lg shadow-lg"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3">
            {/* Logo */}
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => handleMenuClick("home")}>
              <div className="relative w-16 h-16 md:w-20 md:h-20">
                <Image
                  src="/images/logo/Logo.png"
                  alt="Mushroom Farm Logo"
                  width={80}
                  height={80}
                  className="object-contain"
                  priority
                />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 via-lime-600 to-emerald-500 bg-clip-text text-transparent">
                  Satiaay Farming
                </h1>
                <p className="text-xs text-gray-600">India's Largest Platform</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {menuItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => handleMenuClick(item.key)}
                  className={`font-medium transition-colors duration-300 relative group ${
                    currentPage === item.key
                      ? "text-green-600"
                      : "text-gray-800 hover:text-green-600"
                  }`}
                >
                  {item.name}
                  <span className={`absolute bottom-0 left-0 h-0.5 bg-green-600 transition-all duration-300 ${
                    currentPage === item.key ? "w-full" : "w-0 group-hover:w-full"
                  }`}></span>
                </button>
              ))}
            </nav>

            {/* Right Section */}
            <div className="flex items-center space-x-3">
              {/* Search Icon */}
              <button className="hidden md:block p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-full transition-all duration-300">
                <Search className="w-5 h-5" />
              </button>

              {/* CTA Button */}
              <button className="px-6 py-2.5 bg-gradient-to-r from-green-600 via-lime-600 to-emerald-500 text-white rounded-full hover:shadow-xl transition-all duration-300 transform hover:scale-105 font-semibold text-sm hidden md:block">
                Get Started
              </button>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden p-2 text-gray-800 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all duration-300"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-gray-200 shadow-2xl">
            <div className="px-4 py-6 space-y-4">
              <nav className="space-y-3">
                {menuItems.map((item) => (
                  <button
                    key={item.key}
                    onClick={() => handleMenuClick(item.key)}
                    className={`block w-full text-left px-4 py-3 font-medium rounded-xl transition-all duration-300 ${
                      currentPage === item.key
                        ? "bg-green-100 text-green-600"
                        : "text-gray-800 hover:bg-green-50 hover:text-green-600"
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
              </nav>

              {/* Mobile CTA */}
              <button className="w-full px-6 py-3 bg-gradient-to-r from-green-600 via-lime-600 to-emerald-500 text-white rounded-xl hover:shadow-xl transition-all duration-300 font-semibold mt-4">
                Start Farming
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
