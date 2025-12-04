import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-500 rounded-full blur-3xl"></div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* ABOUT US */}
          <div>
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="text-5xl">💼</div>
                <div>
                  <div className="font-heading text-xl font-bold bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                    Urmi Financial
                  </div>
                  <div className="text-xs text-slate-400">Services Pvt Ltd</div>
                </div>
              </div>
            </div>
            
            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              India's 1st Certified Financial Guardian Company, Financial Services & Training Enterprise. Registered MSME under Govt. of India.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative w-11 h-11 bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-blue-500/50"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative w-11 h-11 bg-gradient-to-br from-sky-400 to-sky-500 hover:from-sky-500 hover:to-sky-600 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-sky-500/50"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative w-11 h-11 bg-gradient-to-br from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-pink-500/50"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative w-11 h-11 bg-gradient-to-br from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-blue-600/50"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="text-lg font-bold mb-6 flex items-center gap-3 group">
              <div className="w-1 h-8 bg-gradient-to-b from-blue-400 to-green-400 rounded-full"></div>
              <span className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                OUR SERVICES
              </span>
            </h3>
            <ul className="space-y-3">
              {[
                { name: "Mutual Funds", path: "/services/mutual-funds", icon: "📊" },
                { name: "AIF / PMS", path: "/services/aif-pms", icon: "💼" },
                { name: "Model Portfolio", path: "/services/model-portfolio", icon: "📈" },
                { name: "Equity Trading", path: "/services/equity", icon: "🏦" },
                { name: "Demat Account", path: "/services/demat-account", icon: "💳" },
                { name: "Insurance", path: "/services/insurance", icon: "🛡️" },
                { name: "Fixed Deposit", path: "/services/fixed-deposit", icon: "💰" },
                { name: "Will Making", path: "/services/will-making", icon: "📋" },
              ].map((service, idx) => (
                <li key={idx}>
                  <Link
                    to={service.path}
                    className="group flex items-center gap-2 text-slate-300 hover:text-white text-sm transition-all duration-300 hover:translate-x-2"
                  >
                    <span className="text-base opacity-70 group-hover:opacity-100 transition-opacity">{service.icon}</span>
                    <span className="group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-green-400 group-hover:bg-clip-text transition-all">
                      {service.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* TOOLS */}
          <div>
            <h3 className="text-lg font-bold mb-6 flex items-center gap-3">
              <div className="w-1 h-8 bg-gradient-to-b from-green-400 to-blue-400 rounded-full"></div>
              <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                QUICK TOOLS
              </span>
            </h3>
            <ul className="space-y-3">
              {[
                { name: "Financial Calculators", path: "/tools", icon: "🧮" },
                { name: "SIP Calculator", path: "/tools/sip", icon: "📊" },
                { name: "EMI Calculator", path: "/tools/emi", icon: "🏠" },
                { name: "Retirement Planner", path: "/tools/retirement", icon: "👴" },
                { name: "Fund Performance", path: "/services", icon: "📈" },
                { name: "Pay Premium Online", path: "/contact", icon: "💳" },
              ].map((tool, idx) => (
                <li key={idx}>
                  <Link
                    to={tool.path}
                    className="group flex items-center gap-2 text-slate-300 hover:text-white text-sm transition-all duration-300 hover:translate-x-2"
                  >
                    <span className="text-base opacity-70 group-hover:opacity-100 transition-opacity">{tool.icon}</span>
                    <span className="group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-green-400 group-hover:to-blue-400 group-hover:bg-clip-text transition-all">
                      {tool.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* GET IN TOUCH */}
          <div>
            <h3 className="text-lg font-bold mb-6 flex items-center gap-3">
              <div className="w-1 h-8 bg-gradient-to-b from-blue-400 via-green-400 to-blue-400 rounded-full"></div>
              <span className="bg-gradient-to-r from-blue-400 via-green-400 to-blue-400 bg-clip-text text-transparent">
                GET IN TOUCH
              </span>
            </h3>
            
            {/* Call Us */}
            <div className="mb-5 group">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500/20 to-green-500/20 rounded-xl flex items-center justify-center group-hover:from-blue-500/30 group-hover:to-green-500/30 transition-all">
                  <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <h4 className="font-semibold text-white">Call Us</h4>
              </div>
              <a href="tel:+919328933841" className="text-slate-300 hover:text-blue-400 text-sm transition-colors ml-13 block">
                +91 93289 33841
              </a>
            </div>

            {/* Mail Us */}
            <div className="mb-5 group">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded-xl flex items-center justify-center group-hover:from-green-500/30 group-hover:to-blue-500/30 transition-all">
                  <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h4 className="font-semibold text-white">Mail Us</h4>
              </div>
              <a href="mailto:care@urmifinserve.com" className="text-slate-300 hover:text-green-400 text-sm transition-colors ml-13 block break-all">
                care@urmifinserve.com
              </a>
            </div>

            {/* Reach Us */}
            <div className="group">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500/20 to-green-500/20 rounded-xl flex items-center justify-center group-hover:from-blue-500/30 group-hover:to-green-500/30 transition-all">
                  <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h4 className="font-semibold text-white">Visit Us</h4>
              </div>
              <div className="text-slate-300 text-sm leading-relaxed ml-13 space-y-2">
                <p className="hover:text-white transition-colors">
                  <span className="font-semibold text-blue-400">Surat:</span> 806, Eight Floor, Homeland City, Udhna Magdalla Road, Vesu, Surat 395007
                </p>
                <p className="hover:text-white transition-colors">
                  <span className="font-semibold text-green-400">Bharuch:</span> 24-25 First Floor, Amardeep Complex, Station Road
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider with gradient */}
        <div className="h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent mb-12"></div>

        {/* AMFI & Disclaimers Section */}
        <div className="space-y-8">
          {/* AMFI Statement */}
          <div className="text-center">
            <div className="inline-block px-6 py-3 bg-gradient-to-r from-blue-500/10 to-green-500/10 border border-blue-500/30 rounded-2xl mb-6">
              <p className="text-white text-sm font-semibold">
                🏆 Urmi Financial Services Pvt Ltd is an AMFI Registered Mutual Fund Distributor
              </p>
            </div>
            
            {/* Quick Links */}
            <div className="flex flex-wrap justify-center gap-3 text-xs mb-6">
              {[
                { name: "Privacy Policy", path: "/privacy-policy" },
                { name: "Commission Disclosures", path: "/commission-disclosures" },
                { name: "Code of Conducts", path: "/code-of-conducts" },
                { name: "Terms & Condition", path: "/terms-condition" },
              ].map((link, idx) => (
                <React.Fragment key={idx}>
                  <Link
                    to={link.path}
                    className="text-slate-400 hover:text-transparent hover:bg-gradient-to-r hover:from-blue-400 hover:to-green-400 hover:bg-clip-text transition-all font-medium"
                  >
                    {link.name}
                  </Link>
                  {idx < 3 && <span className="text-slate-600">•</span>}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Disclaimers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-900/30 to-slate-900/30 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-6">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-lg">⚠️</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-2 text-sm">Investment Advisory</h4>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    All existing and prospective investors are advised to check and evaluate the Exit loads and other cost structures (TER) applicable at the time of making the investment before finalizing any investment decision for Mutual Funds schemes.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-900/30 to-slate-900/30 backdrop-blur-sm border border-green-500/20 rounded-2xl p-6">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-lg">📋</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-2 text-sm">Market Disclaimer</h4>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    Mutual fund investments are subject to market risks. Please read the scheme information and other related documents carefully before investing. Past performance is not indicative of future returns.
                  </p>
                </div>
              </div>
            </div>
          </div>

{/* Certification Logos - Minimal */}
<div className="flex justify-center items-center gap-3 flex-wrap py-3 text-sm">
  <div className="bg-white px-3 py-2 rounded-lg shadow border border-green-200 flex items-center gap-2">
    <span className="w-7 h-7 bg-green-600 text-white rounded font-bold flex items-center justify-center text-sm">A</span>
    <span className="text-green-700 font-semibold text-xs">AMFI • ARN-312394</span>
  </div>
  
  <div className="bg-gradient-to-r from-blue-50 to-green-50 px-3 py-2 rounded-lg shadow border-2 border-blue-200">
    <span className="text-xs font-bold">
      <span className="text-blue-600">MUTUAL</span>
      <span className="text-slate-700">FUNDS</span>
      <span className="text-green-600"> Sahi Hai</span>
    </span>
  </div>
</div>


          {/* Copyright */}
          <div className="text-center pt-8 border-t border-slate-800">
            <p className="text-sm text-slate-400">
              © {currentYear} <span className="text-transparent bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text font-semibold">Urmi Financial Services Pvt Ltd</span>. All rights reserved.
            </p>
            <p className="text-xs text-slate-500 mt-2">
              Empowering Financial Dreams Since 2010 ✨
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Line */}
      <div className="h-1 bg-gradient-to-r from-blue-500 via-green-500 to-blue-500"></div>
    </footer>
  );
};

export default Footer;
