import React from "react";
import Image from "next/image";

interface ZoikoLogoProps {
  variant?: "light" | "dark";
  className?: string;
  height?: number;
}

export const ZoikoLogo: React.FC<ZoikoLogoProps> = ({ variant = "light", className = "", height = 36 }) => {
  return (
    <div className={`flex items-center select-none ${className}`}>
      <Image
        src="/images/zoikoshield-logo-png.png"
        alt="Zoiko Shield Logo"
        // The source is 1981×607; keep the attributes in that ratio so next/image doesn't warn.
        width={Math.round((height * 1981) / 607)}
        height={height}
        className={`h-9 w-auto object-contain ${variant === "dark" ? "brightness-110 contrast-125" : ""}`}
        priority
      />
    </div>
  );
};
