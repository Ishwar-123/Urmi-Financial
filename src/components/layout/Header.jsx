import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "./Navbar";
import MobileMenu from "./MobileMenu";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-xl shadow-xl border-b-4 border-gradient-to-r from-blue-500 via-green-500 to-red-500"
            : "bg-gradient-to-r from-blue-50/50 via-green-50/50 to-white/50 backdrop-blur-sm"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 md:h-24 items-center justify-between">
            {/* Logo - Colorful */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="relative">
                {/* Animated gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-green-400 to-red-400 rounded-2xl blur-xl opacity-50 group-hover:opacity-80 transition-opacity animate-pulse" />
                
                {/* Logo container */}
                <div className="relative bg-gradient-to-br from-blue-500 via-green-500 to-red-500 p-3 rounded-2xl shadow-lg group-hover:shadow-2xl transition-all transform group-hover:scale-110">
                  <div className="text-3xl">🌸</div>
                </div>
              </div>
              
              <div className="flex flex-col">
                <div className="text-2xl md:text-3xl font-extrabold leading-tight">
                  <span className="bg-gradient-to-r from-blue-600 via-green-600 to-blue-600 bg-clip-text text-transparent">
                    URMI
                  </span>
                </div>
                <div className="text-[10px] md:text-xs font-bold tracking-wider bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                  FINANCIAL SERVICES
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <Navbar />

            {/* CTA Button - Desktop */}
            <div className="hidden lg:flex items-center gap-4">
              <Link
                to="/contact"
                className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:shadow-2xl hover:from-green-600 hover:to-green-700 transition-all transform hover:scale-105"
              >
                📞 Get Started
              </Link>
            </div>

            {/* Mobile Menu Button - Colorful */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden relative p-3 rounded-xl bg-gradient-to-br from-blue-500 to-green-500 text-white hover:from-blue-600 hover:to-green-600 transition-all shadow-lg transform hover:scale-110"
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Colorful bottom border when scrolled */}
        {isScrolled && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-green-500 via-yellow-500 to-red-500" />
        )}
      </motion.header>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
};

export default Header;
