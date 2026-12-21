import React from "react";
import type { ContentState } from "./data";
import { STATE_LABEL } from "./data";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1180px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

interface SectionHeaderProps {
  id: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
}

export function SectionHeader({ id, eyebrow, title, intro }: SectionHeaderProps) {
  return (
    <div className="max-w-[640px]">
      <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#D63A3A]">{eyebrow}</p>
      <h2 id={id} className="mt-2.5 text-[26px] sm:text-[28px] font-extrabold leading-tight tracking-tight text-[#14191E]">
        {title}
      </h2>
      {intro && <p className="mt-3 text-[15px] leading-relaxed text-[#646B70]">{intro}</p>}
    </div>
  );
}

const STATE_STYLE: Record<ContentState, string> = {
  current: "bg-[#E8F4EC] text-[#2E7D4F]",
  conditional: "bg-[#E7F0F8] text-[#2F6FA8]",
  restricted: "bg-[#EFEFEF] text-[#5F6B73]",
  "under-review": "bg-[#FDF3E1] text-[#B7791F]",
};

export function StateBadge({ state }: { state: ContentState }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] ${STATE_STYLE[state]}`}
    >
      {STATE_LABEL[state]}
    </span>
  );
}
