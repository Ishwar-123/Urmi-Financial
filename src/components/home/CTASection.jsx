import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/common";
import { slideUpVariants, staggerContainerVariants } from "@/utils/animations";

const CTASection = () => {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primaryTeal/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accentGold/20 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-12 md:p-16 lg:p-20 text-center space-y-8"
        >
          <motion.div className="space-y-4" variants={slideUpVariants}>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold">
              Ready to Transform Your{" "}
                Financial Future?

            </h2>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">
              Start your journey towards financial success today. Our expert advisors are ready to guide you every step of the way.
            </p>
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
            variants={slideUpVariants}
            transition={{ delay: 0.2 }}
          >
            <Button as={Link} to="/contact" variant="secondary" size="lg">
              Book a Consultation
            </Button>
            <Button as={Link} to="/tools" variant="secondary" size="lg">
              Try Our Calculators
            </Button>
          </motion.div>

          <motion.p
            className="text-sm text-white/50 pt-4"
            variants={slideUpVariants}
            transition={{ delay: 0.3 }}
          >
            📞 Call us: +91 93289 33841 | 💬 WhatsApp: +91 93289 33841
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
