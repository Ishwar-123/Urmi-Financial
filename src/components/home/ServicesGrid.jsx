import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, SectionHeading } from "@/components/common";
import { SERVICES_LIST } from "@/utils/constants";
import { slideUpVariants, staggerContainerVariants } from "@/utils/animations";

const ServicesGrid = () => {
  const serviceGroups = [
    {
      title: "Wealth & Investments",
      services: SERVICES_LIST.slice(0, 4),
    },
    {
      title: "Protection & Insurance",
      services: SERVICES_LIST.slice(4, 7),
    },
    {
      title: "Retirement & Legacy",
      services: SERVICES_LIST.slice(7, 11),
    },
  ];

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
              eyebrow="Our Services"
              title="Comprehensive Financial Solutions"
              subtitle="Tailored services across investments, protection, and retirement planning to help you achieve every financial milestone."
              align="center"
            />
          </motion.div>

          {/* All Services in One Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={staggerContainerVariants}
          >
            {SERVICES_LIST.map((service, idx) => (
              <motion.div
                key={service.id}
                variants={slideUpVariants}
                transition={{ delay: idx * 0.05 }}
              >
                <Link to={`/services/${service.slug}`}>
                  <Card
                    className="h-full flex flex-col gap-3 p-6 group"
                    hover
                    gradient
                  >
                    <div className="text-4xl group-hover:scale-110 transition-transform">
                      {service.icon}
                    </div>
                    <h3 className="font-heading font-semibold text-lg group-hover:text-accentGold transition-colors">
                      {service.name}
                    </h3>
                    <p className="text-sm text-white/60 flex-grow">
                      Professional guidance and tailored solutions
                    </p>
                    <div className="text-xs text-primaryTeal group-hover:text-accentGold transition-colors font-medium">
                      Learn More →
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            className="text-center pt-8"
            variants={slideUpVariants}
            transition={{ delay: 0.5 }}
          >
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-primaryTeal hover:text-accentGold font-semibold transition-colors"
            >
              Explore All Services
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesGrid;
