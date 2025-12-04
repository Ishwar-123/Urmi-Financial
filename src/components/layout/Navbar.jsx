import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const NAV_ITEMS = [
  { to: "/", label: "Home", icon: "🏠" },
  { to: "/about", label: "About", icon: "ℹ️" },
  { 
    to: "/services", 
    label: "Service", 
    icon: "💼",
    hasDropdown: true,
    dropdownItems: [
      { to: "/services/mutual-funds", label: "Mutual Funds", icon: "📊" },
      { to: "/services/aif-pms", label: "AIF / PMS", icon: "💼" },
      { to: "/services/model-portfolio", label: "Model Portfolio", icon: "📈" },
      { to: "/services/equity", label: "Equity (BSE, NSE)", icon: "🏦" },
      { to: "/services/demat-account", label: "Demat", icon: "💳" },
      { to: "/services/insurance", label: "Insurance", icon: "🛡️" },
      { to: "/services/fixed-bond", label: "Fixed Bond", icon: "💰" },
      { to: "/services/will-making", label: "Will Making", icon: "📋" },
      { to: "/services/nps", label: "NPS", icon: "🎓" },
      { to: "/services/p2p-lending", label: "P2P Lending", icon: "🤝" },
      { to: "/services/loan", label: "Loan", icon: "💵" },
      { to: "/services/saving-current-account", label: "Saving / Current Account", icon: "💰" },
      { to: "/services/pan-card", label: "Help to Make PAN Card", icon: "🆔" },
    ]
  },
  { 
    to: "/tools", 
    label: "Tools", 
    icon: "🧮"
  },
  { to: "/blog", label: "Blog", icon: "📝" },
  { to: "/contact", label: "Contact", icon: "📞" },
];

const Navbar = () => {
  const location = useLocation();
  const [activeDropdown, setActiveDropdown] = useState(null);

  return (
    <nav className="hidden lg:flex items-center">
      <ul className="flex items-center gap-2">
        {NAV_ITEMS.map((item) => {
          const isActive = location.pathname === item.to || location.pathname.startsWith(item.to + '/');
          
          return (
            <li 
              key={item.to}
              className="relative"
              onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link to={item.to} className="relative group">
                <motion.div
                  className={`px-4 py-2 rounded-xl font-semibold transition-all flex items-center gap-2 ${
                    isActive
                      ? "bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-lg"
                      : "text-slate-700 hover:text-white hover:bg-gradient-to-r hover:from-green-500 hover:to-blue-500"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span>{item.label}</span>
                  {item.hasDropdown && (
                    <motion.span
                      animate={{ rotate: activeDropdown === item.label ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="text-sm"
                    >
                      ▼
                    </motion.span>
                  )}
                </motion.div>

                {/* Hover gradient background */}
                {!isActive && (
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-green-400 rounded-xl opacity-0 group-hover:opacity-10 transition-opacity -z-10" />
                )}
              </Link>

              {/* Dropdown Menu */}
              <AnimatePresence>
                {item.hasDropdown && activeDropdown === item.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-72 z-50"
                  >
                    <div className="bg-white rounded-2xl shadow-2xl border-4 border-gradient-to-r from-blue-300 via-green-300 to-blue-300 overflow-hidden">
                      {/* Dropdown Header */}
                      <div className="bg-gradient-to-r from-blue-500 via-green-500 to-blue-500 p-4 text-white">
                        <div className="flex items-center gap-3">
                          <span className="text-3xl">{item.icon}</span>
                          <div>
                            <h3 className="font-bold text-lg">{item.label}</h3>
                            <p className="text-xs text-white/80">Choose from our offerings</p>
                          </div>
                        </div>
                      </div>

                      {/* Dropdown Items */}
                      <div className="p-2 max-h-96 overflow-y-auto">
                        {item.dropdownItems.map((dropItem, idx) => (
                          <Link
                            key={dropItem.to}
                            to={dropItem.to}
                            className="block"
                          >
                            <motion.div
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: idx * 0.03 }}
                              className={`flex items-center gap-3 p-3 rounded-xl transition-all group ${
                                location.pathname === dropItem.to
                                  ? "bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-lg"
                                  : "hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 text-slate-700"
                              }`}
                            >
                              <span className={`text-2xl transition-transform group-hover:scale-125 ${
                                location.pathname === dropItem.to ? "" : "group-hover:rotate-12"
                              }`}>
                                {dropItem.icon}
                              </span>
                              <span className="font-semibold text-sm flex-1">
                                {dropItem.label}
                              </span>
                              <span className={`text-xs transition-transform ${
                                location.pathname === dropItem.to 
                                  ? "text-white" 
                                  : "text-blue-500 group-hover:translate-x-1"
                              }`}>
                                →
                              </span>
                            </motion.div>
                          </Link>
                        ))}
                      </div>

                      {/* Dropdown Footer */}
                      <div className="bg-gradient-to-r from-slate-50 to-blue-50 p-3 border-t-2 border-blue-200">
                        <Link
                          to={item.to}
                          className="block text-center text-sm font-bold text-blue-600 hover:text-green-600 transition-colors"
                        >
                          View All {item.label} →
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default Navbar;
