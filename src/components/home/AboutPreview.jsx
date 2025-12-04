import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { SectionHeading, Button } from "@/components/common";
import { slideUpVariants, staggerContainerVariants } from "@/utils/animations";

const AboutPreview = () => {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-12"
        >
          <motion.div variants={slideUpVariants}>
            <SectionHeading
              eyebrow="About Urmi Financial"
              title="Your Bridge to Financial Success"
              subtitle="We understand that your financial journey is more than just numbers—it's a story of dreams, aspirations, and the legacy you want to leave behind."
              align="center"
            />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Mission & Vision */}
            <motion.div
              className="space-y-6"
              variants={slideUpVariants}
              transition={{ delay: 0.2 }}
            >
              <div className="space-y-4">
                <h3 className="font-heading text-2xl font-bold">Our Mission</h3>
                <p className="text-white/70 leading-relaxed">
                  To be the bridge to financial success for every Indian. We aim to provide guidance, support, and reliable financial services, ensuring individuals across the nation can achieve their financial goals with confidence and clarity.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="font-heading text-2xl font-bold">Our Vision</h3>
                <p className="text-white/70 leading-relaxed">
                  A financially literate and secure India where every individual's financial dreams are realized. We strive to empower our clients through personalized services, fostering financial well-being and prosperity.
                </p>
              </div>

              <div className="pt-4">
                <Button as={Link} to="/about" variant="secondary">
                  Learn More About Us
                </Button>
              </div>
            </motion.div>

            {/* Values Grid */}
            <motion.div
              className="grid grid-cols-2 gap-4"
              variants={slideUpVariants}
              transition={{ delay: 0.3 }}
            >
              {[
                {
                  icon: "🎯",
                  title: "Integrity",
                  description: "Honest and transparent in all dealings",
                },
                {
                  icon: "🤝",
                  title: "Trust",
                  description: "Building lasting relationships with clients",
                },
                {
                  icon: "💼",
                  title: "Expertise",
                  description: "Professional guidance and knowledge",
                },
                {
                  icon: "🌟",
                  title: "Excellence",
                  description: "Committed to superior service quality",
                },
              ].map((value, idx) => (
                <motion.div
                  key={idx}
                  className="rounded-2xl bg-white/5 border border-white/10 p-4 hover:bg-white/8 transition-all"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + idx * 0.1 }}
                >
                  <div className="text-3xl mb-2">{value.icon}</div>
                  <h4 className="font-heading font-semibold mb-1">{value.title}</h4>
                  <p className="text-xs text-white/60">{value.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutPreview;
