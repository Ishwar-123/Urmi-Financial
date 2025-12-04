import React from "react";
import { motion } from "framer-motion";
import { Card, SectionHeading } from "@/components/common";
import { WHY_US_FEATURES } from "@/utils/constants";
import { slideUpVariants, staggerContainerVariants } from "@/utils/animations";

const WhyUsSection = () => {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-16"
        >
          <motion.div variants={slideUpVariants}>
            <SectionHeading
              eyebrow="Why Choose Us"
              title="Our Commitment to Your Success"
              subtitle="We go beyond traditional financial advisory to provide comprehensive, personalized solutions backed by expertise and unwavering dedication."
              align="center"
            />
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={staggerContainerVariants}
          >
            {WHY_US_FEATURES.map((feature, idx) => (
              <motion.div
                key={idx}
                variants={slideUpVariants}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="h-full p-8 flex flex-col gap-4" hover gradient>
                  <div className="text-5xl">{feature.icon}</div>
                  <h3 className="font-heading text-xl font-semibold">
                    {feature.title}
                  </h3>
                  <p className="text-white/70 leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Additional Trust Factors */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-8"
            variants={staggerContainerVariants}
          >
            {[
              { label: "Years of Experience", value: "15+" },
              { label: "Happy Clients", value: "5000+" },
              { label: "AUM", value: "500Cr+" },
              { label: "Cities Covered", value: "10+" },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                className="text-center p-4 rounded-xl bg-white/5 border border-white/10"
                variants={slideUpVariants}
                transition={{ delay: 0.3 + idx * 0.05 }}
              >
                <div className="font-heading text-2xl font-bold text-accentGold mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-white/60">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyUsSection;
