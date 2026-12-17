import React from "react";

interface SectionEyebrowProps {
  text: string;
  variant?: "light" | "dark";
  className?: string;
}

export default function SectionEyebrow({
  text,
  variant = "light",
  className = "",
}: SectionEyebrowProps) {
  const isDark = variant === "dark";

  return (
    <div className={`flex items-center gap-[9px] ${className}`}>
      <span
        className={`h-[2px] w-[22px] shrink-0 ${
          isDark ? "bg-[#E89A94]" : "bg-[#D23B3B]"
        }`}
        aria-hidden="true"
      />
      <span
        className={`font-sans text-[11.5px] font-bold uppercase leading-[17.83px] tracking-[0.14em] ${
          isDark ? "text-[#E89A94]" : "text-[#D23B3B]"
        }`}
      >
        {text}
      </span>
    </div>
  );
}
