import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, SectionHeading } from "@/components/common";
import { TESTIMONIALS } from "@/utils/constants";
import { slideUpVariants, staggerContainerVariants } from "@/utils/animations";

const TestimonialsCarousel = () => {
  const [currentIdx, setCurrentIdx] = useState(0);

  const handleNext = () => {
    setCurrentIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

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
              eyebrow="Client Success Stories"
              title="What Our Clients Say"
              subtitle="Real experiences from people who have achieved their financial goals with our guidance and support."
              align="center"
            />
          </motion.div>

          {/* Testimonials Display */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIdx}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="p-8 md:p-12" gradient>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                    {/* Testimonial Content */}
                    <div className="md:col-span-2 space-y-4">
                      {/* Rating */}
                      <div className="flex gap-1">
                        {[...Array(TESTIMONIALS[currentIdx].rating)].map((_, i) => (
                          <span key={i} className="text-lg text-accentGold">
                            ★
                          </span>
                        ))}
                      </div>

                      {/* Quote */}
                      <p className="text-lg md:text-xl text-white/90 leading-relaxed font-medium">
                        "{TESTIMONIALS[currentIdx].content}"
                      </p>

                      {/* Author */}
                      <div className="space-y-1 pt-4">
                        <h4 className="font-heading font-semibold text-white">
                          {TESTIMONIALS[currentIdx].name}
                        </h4>
                        <p className="text-sm text-white/60">
                          {TESTIMONIALS[currentIdx].role}
                        </p>
                      </div>
                    </div>

                    {/* Image */}
                    <div className="flex items-center justify-center">
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-primaryTeal to-accentGold rounded-2xl blur-xl opacity-20" />
                        <img
                          src={TESTIMONIALS[currentIdx].image}
                          alt={TESTIMONIALS[currentIdx].name}
                          className="relative w-32 h-32 rounded-2xl object-cover border border-white/20"
                          onError={(e) => {
                            e.target.src =
                              "https://via.placeholder.com/128?text=" +
                              TESTIMONIALS[currentIdx].name.charAt(0);
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8">
              <button
                onClick={handlePrev}
                className="rounded-full border border-white/20 p-3 text-white/70 hover:text-accentGold hover:border-accentGold transition-all"
                aria-label="Previous testimonial"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {TESTIMONIALS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === currentIdx
                        ? "w-8 bg-accentGold"
                        : "w-2 bg-white/20 hover:bg-white/40"
                    }`}
                    aria-label={`Go to testimonial ${idx + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={handleNext}
                className="rounded-full border border-white/20 p-3 text-white/70 hover:text-accentGold hover:border-accentGold transition-all"
                aria-label="Next testimonial"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsCarousel;
