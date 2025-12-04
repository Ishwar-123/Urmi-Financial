import React from "react";
import { motion } from "framer-motion";

const ZoomIn = ({
  children,
  delay = 0,
  duration = 0.6,
  className = "",
  scale = 0.9,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        duration,
        delay,
        ease: "easeOut",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default ZoomIn;
