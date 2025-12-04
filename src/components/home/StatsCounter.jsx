import React from "react";
import { motion } from "framer-motion";
import { AnimatedCounter } from "@/components/common";
import { COMPANY_STATS } from "@/utils/constants";
import { staggerContainerVariants } from "@/utils/animations";

const StatsCounter = () => {
  return (
    <section className="relative py-16 md:py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primaryTeal/10 via-transparent to-accentGold/10" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {COMPANY_STATS.map((stat, idx) => (
            <motion.div
              key={idx}
              className="text-center space-y-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="flex items-baseline justify-center gap-1">
                <AnimatedCounter
                  from={0}
                  to={stat.value}
                  duration={2}
                  suffix={stat.suffix}
                />
              </div>
              <p className="text-sm md:text-base text-white/70">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default StatsCounter;
