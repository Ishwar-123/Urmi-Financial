import React from "react";
import clsx from "clsx";

const baseStyles =
  "inline-flex items-center justify-center rounded-full font-medium tracking-wide transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:opacity-60 disabled:cursor-not-allowed";

const sizes = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
  xl: "px-10 py-5 text-lg",
};

const variants = {
  primary:
    "bg-gradient-to-r from-primaryTeal to-accentGold text-black shadow-glow-gold hover:shadow-glow-gold-lg hover:-translate-y-0.5",
  secondary:
    "bg-white/5 text-white border border-white/15 backdrop-blur-xl shadow-glass-soft hover:bg-white/10 hover:border-accentGold",
  ghost: "border border-white/20 text-white hover:border-accentGold hover:text-accentGold",
  outline: "border-2 border-accentGold text-accentGold hover:bg-accentGold/10",
};

const Button = ({
  as: Component = "button",
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}) => {
  return (
    <Component
      className={clsx(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </Component>
  );
};

export default Button;
