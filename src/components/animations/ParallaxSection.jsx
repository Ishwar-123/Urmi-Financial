import React, { useRef, useEffect, useState } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";

const ParallaxSection = ({
  children,
  offset = 0.5,
  className = "",
}) => {
  const ref = useRef(null);
  const y = useMotionValue(0);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView) return;

    const handleScroll = () => {
      const element = ref.current;
      if (!element) return;

      const rect = element.getBoundingClientRect();
      const scrollProgress = Math.max(0, 1 - rect.top / window.innerHeight);
      y.set(scrollProgress * 50 * offset);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isInView, y, offset]);

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default ParallaxSection;
