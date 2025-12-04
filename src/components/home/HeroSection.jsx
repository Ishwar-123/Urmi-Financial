import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/common";
import { FloatingElements } from "@/components/animations";
import { slideUpVariants, staggerContainerVariants } from "@/utils/animations";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen pt-20 flex items-center justify-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-primaryTeal/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-accentGold/10 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Left Content */}
          <motion.div className="space-y-6" variants={slideUpVariants}>
            <motion.div
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.2em] text-accentGold/90"
              variants={slideUpVariants}
              transition={{ delay: 0.1 }}
            >
              <span className="h-2 w-2 rounded-full bg-accentGold animate-pulse" />
              <span>Welcome to Financial Excellence</span>
            </motion.div>

            <motion.div
              className="space-y-2"
              variants={slideUpVariants}
              transition={{ delay: 0.2 }}
            >
              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Your Trusted{" "}
                <span className="bg-gradient-to-r from-primaryTeal to-accentGold bg-clip-text text-transparent">
                  Financial Companion
                </span>
              </h1>
              <p className="text-lg md:text-xl text-white/70">
                Build a secure, prosperous future with expert guidance across investments, retirement planning, and wealth protection.
              </p>
            </motion.div>

            <motion.p
              className="text-base text-white/60 leading-relaxed max-w-lg"
              variants={slideUpVariants}
              transition={{ delay: 0.3 }}
            >
              We bridge the gap between your financial dreams and reality through personalized solutions, expert guidance, and unwavering commitment to your success.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 pt-4"
              variants={slideUpVariants}
              transition={{ delay: 0.4 }}
            >
              <Button as={Link} to="/contact" variant="primary" size="lg">
                Start Your Plan
              </Button>
              <Button as={Link} to="/services" variant="secondary" size="lg">
                Explore Services
              </Button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              className="flex items-center gap-6 pt-6 border-t border-white/10"
              variants={slideUpVariants}
              transition={{ delay: 0.5 }}
            >
              <div className="flex items-center gap-2">
                <span className="text-2xl">✓</span>
                <span className="text-sm text-white/60">SEBI Registered</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">✓</span>
                <span className="text-sm text-white/60">ISO Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">✓</span>
                <span className="text-sm text-white/60">Expert Team</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Visual Elements */}
          <motion.div
            className="relative h-full min-h-96 lg:min-h-full"
            variants={slideUpVariants}
            transition={{ delay: 0.2 }}
          >
            {/* Floating Cards */}
            <FloatingElements duration={8}>
              <motion.div
                className="absolute top-10 right-10 w-48 h-32 bg-gradient-to-br from-primaryTeal/20 to-accentGold/20 rounded-3xl border border-white/10 backdrop-blur-xl p-4 shadow-glass-soft"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
              >
                <div className="text-2xl mb-2">📊</div>
                <p className="text-sm font-medium">Mutual Funds</p>
                <p className="text-xs text-white/60">Diversified Growth</p>
              </motion.div>
            </FloatingElements>

            <FloatingElements duration={10} style={{ transitionDelay: "0.5s" }}>
              <motion.div
                className="absolute top-1/3 left-0 w-48 h-32 bg-gradient-to-br from-accentGold/20 to-primaryTeal/20 rounded-3xl border border-white/10 backdrop-blur-xl p-4 shadow-glass-soft"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 }}
              >
                <div className="text-2xl mb-2">🛡️</div>
                <p className="text-sm font-medium">Life Insurance</p>
                <p className="text-xs text-white/60">Family Protection</p>
              </motion.div>
            </FloatingElements>

            <FloatingElements duration={9}>
              <motion.div
                className="absolute bottom-20 right-0 w-48 h-32 bg-gradient-to-br from-primaryTeal/20 to-accentGold/20 rounded-3xl border border-white/10 backdrop-blur-xl p-4 shadow-glass-soft"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 }}
              >
                <div className="text-2xl mb-2">🎓</div>
                <p className="text-sm font-medium">NPS</p>
                <p className="text-xs text-white/60">Retirement Planning</p>
              </motion.div>
            </FloatingElements>

            {/* Central Glowing Element */}
            <motion.div
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-primaryTeal/30 to-accentGold/30 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex flex-col items-center gap-2 text-white/50">
          <span className="text-sm">Scroll to explore</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
