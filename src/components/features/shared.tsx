import React from "react";
import { Check } from "lucide-react";
import { STATE_STYLES, type ReadinessState } from "./data";

export {
  ArrowLink,
  ButtonLink,
  Container,
  Eyebrow,
  SectionHeading,
  focusRing,
} from "../compare-plans/shared";

export function StatePill({ state, className = "" }: { state: ReadinessState; className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATE_STYLES[state]} ${className}`}
    >
      {state === "Current" && <Check aria-hidden="true" className="h-3 w-3" strokeWidth={3} />}
      {state}
    </span>
  );
}

/** White bordered card used by the AI and Governance sections. */
export function ContractCard({
  eyebrow,
  title,
  body,
  bullets,
}: {
  eyebrow: string;
  title: string;
  body: string;
  bullets: string[];
}) {
  return (
    <article className="rounded-xl border border-[#E3DCC9] bg-white p-6">
      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#C8382F]">{eyebrow}</p>
      <h3 className="mt-2 text-lg font-bold text-[#1B1B19]">{title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-[#56554F]">{body}</p>
      <ul className="mt-4 space-y-2">
        {bullets.map((b) => (
          <li key={b} className="flex items-start gap-2.5 text-sm text-[#3A3935]">
            <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#D23C3C]" />
            {b}
          </li>
        ))}
      </ul>
    </article>
  );
}
