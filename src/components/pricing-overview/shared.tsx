import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** Shared design tokens for the Plans & Pricing Overview page. */
export const tone = {
  ink: "text-[#14212B]",
  muted: "text-[#5F6B73]",
  red: "text-[#C2382B]",
  beigeBg: "bg-[#EFE7DD]",
  whiteBg: "bg-white",
  card: "bg-[#FDFBF7] border border-[#EADFD3]",
} as const;

interface EyebrowProps {
  index: string;
  label: string;
  dark?: boolean;
  center?: boolean;
}

export function SectionEyebrow({ index, label, dark = false, center = false }: EyebrowProps) {
  const color = dark ? "text-[#F08A78]" : "text-[#C2382B]";
  const line = dark ? "bg-[#F08A78]" : "bg-[#C2382B]";
  return (
    <p
      className={`flex items-center gap-3 font-jetbrains text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] ${color} ${
        center ? "justify-center" : ""
      }`}
    >
      <span aria-hidden="true" className={`inline-block h-px w-6 ${line}`} />
      <span>{index}</span>
      <span>· {label}</span>
    </p>
  );
}

interface HeadingProps {
  index: string;
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  dark?: boolean;
  center?: boolean;
  id: string;
}

export function SectionHeading({ index, label, title, intro, dark = false, center = false, id }: HeadingProps) {
  return (
    <div className={center ? "text-center" : "max-w-3xl"}>
      <SectionEyebrow index={index} label={label} dark={dark} center={center} />
      <h2
        id={id}
        className={`mt-4 font-hanken text-3xl sm:text-4xl lg:text-[40px] font-extrabold leading-[1.12] tracking-tight ${
          dark ? "text-white" : "text-[#14212B]"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-4 text-base sm:text-[17px] leading-relaxed ${dark ? "text-white/70" : "text-[#5F6B73]"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}

interface ArrowLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}

export function ArrowLink({ href, children, className = "", dark = false }: ArrowLinkProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-1.5 text-sm font-semibold ${
        dark ? "text-[#F4A595] hover:text-white" : "text-[#C2382B] hover:text-[#97261C]"
      } transition-colors ${className}`}
    >
      {children}
      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghostDark";
  arrow?: boolean;
  className?: string;
}

export function ButtonLink({ href, children, variant = "primary", arrow = false, className = "" }: ButtonLinkProps) {
  const styles = {
    primary: "bg-[#D63F2D] text-white hover:bg-[#B8331F] shadow-sm",
    secondary: "bg-[#FDFBF7] text-[#14212B] border border-[#DCCFBF] hover:border-[#C2382B]/50 hover:bg-white",
    ghostDark: "bg-transparent text-white border border-white/30 hover:border-white/60 hover:bg-white/5",
  }[variant];
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-[15px] font-semibold transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D63F2D] ${styles} ${className}`}
    >
      {children}
      {arrow && <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
    </Link>
  );
}

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1180px] px-5 sm:px-8 ${className}`}>{children}</div>;
}
