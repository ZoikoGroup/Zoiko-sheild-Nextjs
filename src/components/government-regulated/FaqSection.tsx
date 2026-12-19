"use client";

import React, { useId, useState } from "react";
import { Plus } from "lucide-react";
import { FAQS } from "./data";
import { Container, SectionHeading, focusRing } from "./shared";

export function FaqSection() {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const baseId = useId();

  const toggle = (i: number) =>
    setOpen((s) => {
      const next = new Set(s);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <section aria-labelledby="gov-faq-title" className="bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading id="gov-faq-title" eyebrow="Government & Regulated FAQ" title="Direct answers" />
        <ul className="mt-8 border-t border-[#E3DCC9]">
          {FAQS.map((f, i) => {
            const isOpen = open.has(i);
            const btnId = `${baseId}-q-${i}`;
            const panelId = `${baseId}-a-${i}`;
            return (
              <li key={f.q} className="border-b border-[#E3DCC9]">
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(i)}
                    className={`flex w-full items-center justify-between gap-4 rounded py-5 text-left text-base font-semibold text-[#1B1B19] ${focusRing}`}
                  >
                    {f.q}
                    <span
                      aria-hidden="true"
                      className={`flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen ? "border-[#D23C3C] bg-[#D23C3C] text-white" : "border-[#DCD6CA] bg-white text-[#D23C3C]"
                      }`}
                    >
                      <Plus className={`h-3 w-3 transition-transform ${isOpen ? "rotate-45" : ""}`} strokeWidth={3} />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  hidden={!isOpen}
                  className="max-w-3xl pb-5 text-[15px] leading-relaxed text-[#56554F]"
                >
                  {f.a}
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
