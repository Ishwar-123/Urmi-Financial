import React from "react";
import { motion } from "framer-motion";

const FloatingElements = ({ children, duration = 6 }) => {
  return (
    <motion.div
      animate={{
        y: [-20, 20, -20],
        rotate: [0, 5, -5, 0],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
  );
};

export default FloatingElements;
