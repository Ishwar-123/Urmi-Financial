import React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const NAV_ITEMS = [
  { to: "/", label: "Home", icon: "🏠", color: "blue" },
  { to: "/about", label: "About", icon: "ℹ️", color: "green" },
  { to: "/services", label: "Services", icon: "💼", color: "red" },
  { to: "/tools", label: "Tools", icon: "🧮", color: "yellow" },
  { to: "/blog", label: "Blog", icon: "📝", color: "blue" },
  { to: "/contact", label: "Contact", icon: "📞", color: "green" },
];

const MobileMenu = ({ isOpen, onClose }) => {
  const location = useLocation();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop with colorful blur */}
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Colorful Sidebar */}
          <motion.div
            className="fixed top-0 right-0 bottom-0 w-80 bg-gradient-to-br from-white via-blue-50 to-green-50 shadow-2xl z-50 overflow-y-auto"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
          >
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-blue-500 via-green-500 to-red-500 p-6 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-white/20 backdrop-blur-sm p-2 rounded-xl">
                    <div className="text-3xl">🌸</div>
                  </div>
                  <div className="text-white">
                    <div className="text-xl font-extrabold">URMI</div>
                    <div className="text-xs font-semibold opacity-90">FINANCIAL SERVICES</div>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-all"
                >
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Navigation Links */}
            <nav className="p-6 space-y-3">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = location.pathname === item.to;

                return (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Link
                      to={item.to}
                      onClick={onClose}
                      className={`flex items-center gap-4 p-4 rounded-2xl font-semibold transition-all transform hover:scale-105 ${
                        isActive
                          ? item.color === 'blue' ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg" :
                            item.color === 'green' ? "bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg" :
                            item.color === 'red' ? "bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg" :
                            "bg-gradient-to-r from-yellow-500 to-yellow-600 text-white shadow-lg"
                          : "bg-white/50 text-slate-700 hover:bg-white hover:shadow-md"
                      }`}
                    >
                      <span className="text-3xl">{item.icon}</span>
                      <span className="text-lg">{item.label}</span>
                      {isActive && (
                        <motion.span
                          className="ml-auto text-2xl"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring" }}
                        >
                          ✓
                        </motion.span>
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* CTA Section */}
            <div className="p-6 space-y-4">
              <div className="bg-gradient-to-br from-blue-500 via-green-500 to-red-500 p-6 rounded-2xl text-white shadow-xl">
                <div className="text-4xl mb-3">🚀</div>
                <h3 className="font-bold text-xl mb-2">Get Started Today!</h3>
                <p className="text-sm text-white/90 mb-4">
                  Start your investment journey with expert guidance
                </p>
                <Link
                  to="/contact"
                  onClick={onClose}
                  className="block w-full bg-white text-blue-600 font-bold py-3 px-4 rounded-xl text-center hover:bg-yellow-100 transition-all shadow-lg"
                >
                  📞 Book Free Consultation
                </Link>
              </div>

              {/* Contact Info */}
              <div className="bg-white/50 backdrop-blur-sm p-4 rounded-xl space-y-3 text-sm">
                <a href="tel:+919328933841" className="flex items-center gap-3 text-slate-700 hover:text-green-600">
                  <span className="text-xl">📱</span>
                  <span className="font-semibold">+91 93289 33841</span>
                </a>
                <a href="mailto:care@urmifinserve.com" className="flex items-center gap-3 text-slate-700 hover:text-blue-600">
                  <span className="text-xl">✉️</span>
                  <span className="font-semibold">care@urmifinserve.com</span>
                </a>
                <a href="https://wa.me/919328933841" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-slate-700 hover:text-green-600">
                  <span className="text-xl">💬</span>
                  <span className="font-semibold">WhatsApp Available</span>
                </a>
              </div>
            </div>

            {/* Decorative gradient at bottom */}
            <div className="h-2 bg-gradient-to-r from-blue-500 via-green-500 via-yellow-500 to-red-500" />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
