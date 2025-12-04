import React from "react";
import clsx from "clsx";

const SectionHeading = ({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
  children,
}) => {
  const alignment =
    align === "center"
      ? "items-center text-center"
      : align === "right"
      ? "items-end text-right"
      : "items-start text-left";

  return (
    <div className={clsx("flex flex-col gap-4", alignment, className)}>
      {eyebrow && (
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-accentGold/90 w-fit">
          <span className="h-1.5 w-1.5 rounded-full bg-accentGold" />
          <span>{eyebrow}</span>
        </div>
      )}

      {title && (
        <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
          {title}
        </h2>
      )}

      {subtitle && (
        <p className="max-w-2xl text-base md:text-lg text-white/70 leading-relaxed">
          {subtitle}
        </p>
      )}

      {children}
    </div>
  );
};

export default SectionHeading;
