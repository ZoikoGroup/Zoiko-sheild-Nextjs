import React from "react";
import { Clock, FileText, Route, Server, Shield, User } from "lucide-react";
import { READINESS_ITEMS, TRANSITION_DISTINCTIONS, TRANSITION_STEPS } from "./data";
import { Container, SectionHeading } from "./shared";

const ICONS = { server: Server, route: Route, user: User, shield: Shield, file: FileText, clock: Clock } as const;

export function TransitionSection() {
  return (
    <section aria-labelledby="mm-transition-title" className="bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="mm-transition-title"
          eyebrow="Integration & Transition Readiness"
          title="Evaluate coexistence before any replacement"
          wideTitle
          intro="These are questions to resolve with an accountable owner — not a live connection or a promise of supported environments. The public page never connects systems or runs a migration."
        />

        <ul className="mt-8 grid grid-cols-1 gap-x-7 md:grid-cols-2">
          {READINESS_ITEMS.map((it) => {
            const Icon = ICONS[it.icon];
            return (
              <li key={it.title} className="flex gap-3.5 border-t border-[#E3DCC9] py-5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#EFECE3] text-[#3A3935]">
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-[15px] font-semibold text-[#1B1B19]">{it.title}</h3>
                  <p className="mt-1 text-sm text-[#3A3935]">{it.q}</p>
                  <p className="mt-1.5 text-xs text-[#75726A]">{it.owner}</p>
                </div>
              </li>
            );
          })}
        </ul>

        <h3 className="mt-10 text-lg font-bold tracking-[-0.01em] text-[#1B1B19]">
          Conceptual transition — each gate has an owner
        </h3>
        <ol className="mt-5 grid grid-cols-1 overflow-hidden rounded-xl border border-[#E3DCC9] bg-white sm:grid-cols-2 lg:grid-cols-6">
          {TRANSITION_STEPS.map((s, i) => (
            <li
              key={s.title}
              className="border-b border-[#E3DCC9] p-5 last:border-b-0 sm:[&:nth-child(odd)]:border-r lg:border-b-0 lg:border-r lg:last:border-r-0"
            >
              <span
                aria-hidden="true"
                className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white ${
                  s.accent ? "bg-[#D23C3C]" : "bg-[#143A4A]"
                }`}
              >
                {i + 1}
              </span>
              <h4 className="mt-4 text-[15px] font-bold text-[#1B1B19]">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h4>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#56554F]">{s.body}</p>
            </li>
          ))}
        </ol>

        <ul aria-label="Transition boundaries" className="mt-4 flex flex-wrap gap-2.5">
          {TRANSITION_DISTINCTIONS.map((d) => (
            <li key={d} className="rounded-full bg-[#F6E6C2] px-3.5 py-1.5 text-[13px] font-semibold text-[#9A6B12]">
              {d}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
