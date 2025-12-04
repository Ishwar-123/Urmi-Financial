import React from "react";
import clsx from "clsx";

const Loader = ({ size = "md", className }) => {
  const sizes = {
    sm: "w-6 h-6",
    md: "w-10 h-10",
    lg: "w-14 h-14",
  };

  return (
    <div className={clsx("flex items-center justify-center", className)}>
      <div className={clsx("relative", sizes[size])}>
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primaryTeal to-accentGold opacity-25 blur-md animate-pulse" />
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-accentGold border-r-accentGold animate-spin" />
      </div>
    </div>
  );
};

export default Loader;
