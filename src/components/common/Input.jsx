import React from "react";
import clsx from "clsx";

const Input = ({
  label,
  type = "text",
  className,
  error,
  required = false,
  ...props
}) => {
  return (
    <label className="block text-sm">
      {label && (
        <span className="mb-2 block text-xs font-medium text-white/70">
          {label} {required && <span className="text-accentGold">*</span>}
        </span>
      )}
      <input
        type={type}
        className={clsx(
          "w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/40",
          "focus:border-accentGold focus:ring-2 focus:ring-accentGold/60 focus:outline-none",
          "transition-all",
          error && "border-red-400 focus:ring-red-400",
          className
        )}
        {...props}
      />
      {error && (
        <span className="mt-1 block text-xs text-red-400">{error}</span>
      )}
    </label>
  );
};

export default Input;
