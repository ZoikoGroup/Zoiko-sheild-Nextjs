import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D23C3C]";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1184px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={`flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#C8382F] sm:text-xs ${className}`}
    >
      <span aria-hidden="true" className="inline-block h-px w-5 bg-[#C8382F]" />
      {children}
    </p>
  );
}

interface HeadingProps {
  id: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  className?: string;
  /** Keep the title on a single line from the lg breakpoint up (intro stays narrow). */
  wideTitle?: boolean;
}

export function SectionHeading({ id, eyebrow, title, intro, className = "", wideTitle = false }: HeadingProps) {
  return (
    <div className={`${wideTitle ? "" : "max-w-3xl"} ${className}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2
        id={id}
        className={`mt-4 text-[30px] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#1B1B19] sm:text-4xl lg:text-[40px] ${
          wideTitle ? "lg:whitespace-nowrap" : ""
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#56554F] sm:text-[17px]">{intro}</p>
      )}
    </div>
  );
}

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: "red" | "navy" | "outline" | "outlineDark";
  className?: string;
  arrow?: boolean;
}

export const buttonStyles = {
  red: "bg-[#D23C3C] text-white hover:bg-[#B8302F] shadow-sm",
  navy: "bg-[#143A4A] text-white hover:bg-[#0E2B37]",
  outline: "bg-white/60 text-[#1B1B19] border border-[#DCD6CA] hover:border-[#D23C3C]/50 hover:bg-white",
  outlineDark: "bg-transparent text-white border border-white/30 hover:border-white/60 hover:bg-white/5",
} as const;

export function ButtonLink({ href, children, variant = "red", className = "", arrow = false }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-[15px] font-semibold transition-colors ${focusRing} ${buttonStyles[variant]} ${className}`}
    >
      {children}
      {arrow && <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
    </Link>
  );
}

export function ArrowLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-1.5 text-sm font-semibold text-[#C8382F] transition-colors hover:text-[#9A2620] ${focusRing} rounded ${className}`}
    >
      {children}
      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
