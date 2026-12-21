import React from "react";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1180px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

interface SectionHeaderProps {
  id: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  className?: string;
}

export function SectionHeader({ id, eyebrow, title, intro, className = "" }: SectionHeaderProps) {
  return (
    <div className={`max-w-[640px] ${className}`}>
      <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#D63A3A]">{eyebrow}</p>
      <h2 id={id} className="mt-2.5 text-[26px] sm:text-[28px] font-extrabold leading-tight tracking-tight text-[#14191E]">
        {title}
      </h2>
      {intro && <p className="mt-3 text-[15px] leading-relaxed text-[#646B70]">{intro}</p>}
    </div>
  );
}

export const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D63A3A]";

export const btnPrimary = `inline-flex items-center justify-center rounded-lg bg-[#D63A3A] px-6 py-3 text-[15px] font-semibold text-white shadow-[0_6px_16px_rgba(214,58,58,0.3)] transition-colors hover:bg-[#B92F2F] ${focusRing}`;

export const btnOutline = `inline-flex items-center justify-center rounded-lg border border-[#D9D2C6] bg-white px-6 py-3 text-[15px] font-semibold text-[#123B4A] transition-colors hover:border-[#123B4A]/40 hover:bg-[#F7F5F0] ${focusRing}`;
