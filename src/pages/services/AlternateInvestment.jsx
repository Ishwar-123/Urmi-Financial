import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Card, Button, SectionHeading } from "@/components/common";
import { getServiceBySlug } from "@/data/servicesData";
import { slideUpVariants, staggerContainerVariants } from "@/utils/animations";

const AlternateInvestment = () => {
  const service = getServiceBySlug("alternate-investment");

  if (!service) return <div>Service not found</div>;

  return (
    <>
      <Helmet>
        <title>{service.name} | Urmi Financial Services</title>
        <meta name="description" content={service.shortDescription} />
        <link
          rel="canonical"
          href={`https://www.urmifinserve.com/services/${service.slug}`}
        />
      </Helmet>

      <div className="space-y-0">
        {/* Hero Section */}
        <section className="relative min-h-[60vh] pt-32 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-primaryTeal/20 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-accentGold/10 rounded-full blur-3xl" />
          </div>

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
            <motion.div
              className="space-y-8 max-w-3xl"
              variants={staggerContainerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.div className="space-y-4" variants={slideUpVariants}>
                <div className="text-6xl">{service.icon}</div>
                <h1 className="font-heading text-4xl md:text-5xl font-bold leading-tight">
                  {service.name}
                </h1>
                <p className="text-xl text-white/70">
                  {service.longDescription}
                </p>
              </motion.div>

              <motion.div
                className="flex flex-col sm:flex-row gap-4"
                variants={slideUpVariants}
                transition={{ delay: 0.2 }}
              >
                <Button as={Link} to="/contact" variant="primary" size="lg">
                  Get Started
                </Button>
                <Button as={Link} to="/tools" variant="secondary" size="lg">
                  Use Calculator
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="relative py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              className="space-y-16"
              variants={staggerContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <motion.div variants={slideUpVariants}>
                <SectionHeading
                  eyebrow="Key Features"
                  title="What Makes Our Service Special"
                />
              </motion.div>

              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
                variants={staggerContainerVariants}
              >
                {service.features.map((feature, idx) => (
                  <motion.div
                    key={idx}
                    className="flex gap-4"
                    variants={slideUpVariants}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <div className="text-2xl flex-shrink-0">✓</div>
                    <div>
                      <p className="text-white/80 leading-relaxed">
                        {feature}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="relative py-20 md:py-28 bg-white/5">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              className="space-y-16"
              variants={staggerContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <motion.div variants={slideUpVariants}>
                <SectionHeading
                  eyebrow="Benefits"
                  title="Why Choose This Service"
                />
              </motion.div>

              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                variants={staggerContainerVariants}
              >
                {service.benefits.map((benefit, idx) => (
                  <motion.div
                    key={idx}
                    variants={slideUpVariants}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <Card className="h-full p-6" hover gradient>
                      <p className="text-white/80 leading-relaxed">
                        {benefit}
                      </p>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Key Notes */}
        <section className="relative py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              className="max-w-3xl mx-auto"
              variants={staggerContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <motion.div
                className="rounded-2xl border border-primaryTeal/30 bg-primaryTeal/10 p-8 md:p-12 space-y-4"
                variants={slideUpVariants}
              >
                <h3 className="font-heading text-2xl font-semibold">
                  Important Information
                </h3>
                <p className="text-white/80 leading-relaxed">
                  {service.keyNotes}
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-20 md:py-28">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primaryTeal/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accentGold/20 rounded-full blur-3xl" />
          </div>

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-12 md:p-16 text-center space-y-8"
              variants={staggerContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <motion.div className="space-y-4" variants={slideUpVariants}>
                <h2 className="font-heading text-3xl md:text-4xl font-bold">
                  Ready to Get Started?
                </h2>
                <p className="text-lg text-white/70 max-w-2xl mx-auto">
                  {service.cta}
                </p>
              </motion.div>

              <motion.div
                className="flex flex-col sm:flex-row gap-4 justify-center"
                variants={slideUpVariants}
                transition={{ delay: 0.2 }}
              >
                <Button as={Link} to="/contact" variant="primary" size="lg">
                  Schedule Consultation
                </Button>
                <Button as={Link} to="/services" variant="secondary" size="lg">
                  Explore Other Services
                </Button>
              </motion.div>

              <motion.p
                className="text-sm text-white/50 pt-4"
                variants={slideUpVariants}
                transition={{ delay: 0.3 }}
              >
                📞 +91 93289 33841 | 💬 WhatsApp: +91 93289 33841
              </motion.p>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default AlternateInvestment;
