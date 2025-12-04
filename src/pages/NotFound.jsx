import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/common";

const NotFound = () => {
  return (
    <div className="min-h-screen pt-32 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-primaryTeal/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-accentGold/10 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          className="text-center space-y-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="text-8xl md:text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primaryTeal to-accentGold"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            404
          </motion.div>

          <h1 className="font-heading text-4xl md:text-5xl font-bold">
            Page Not Found
          </h1>

          <p className="text-lg text-white/70 leading-relaxed">
            We couldn't find the page you're looking for. It might have been moved or doesn't exist. Let us help you get back on track.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button as={Link} to="/" variant="primary" size="lg">
              Go to Home
            </Button>
            <Button as={Link} to="/contact" variant="secondary" size="lg">
              Contact Us
            </Button>
          </div>

          <div className="pt-8 border-t border-white/10">
            <p className="text-sm text-white/60">
              Or explore our main sections:
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              {[
                { to: "/", label: "Home" },
                { to: "/about", label: "About" },
                { to: "/services", label: "Services" },
                { to: "/blog", label: "Blog" },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-sm text-primaryTeal hover:text-accentGold transition-colors font-medium"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;
