import React from "react";
import clsx from "clsx";

const Card = ({
  children,
  className = "",
  hover = false,
  gradient = false,
}) => {
  return (
    <div
      className={clsx(
        "rounded-2xl border transition-all duration-300",
        gradient
          ? "bg-gradient-to-br from-white to-slate-50 border-slate-200"
          : "bg-white border-slate-200",
        hover && "hover:border-primaryTeal hover:shadow-lg",
        className
      )}
    >
      {children}
    </div>
  );
};

export default Card;
