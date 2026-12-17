"use client";

import React, { useId, useState } from "react";
import { Plus } from "lucide-react";
import { Container, SectionHeading, focusRing } from "./shared";

const FAQS = [
  {
    q: "Which Zoiko Shield plan is right for me?",
    a: "It depends on your operating model, scope, and context. Set your market and buyer type above, select 2–4 paths, and the matrix identifies where each fits or requires qualification. Any \"matches your needs\" result states the inputs and rule used — we don't rank opaquely or surface a sponsored nudge.",
  },
  {
    q: "What is actually included in each plan?",
    a: "Every matrix row renders from current entitlement records using eight explicit states — Included, Limited, Add-on, Custom, Depends, Preview, Not available, and Unknown. Expand Details on any row to see the exact limit, dependency, and source.",
  },
  {
    q: "Does Zoiko Shield have an enterprise plan?",
    a: "Yes. Enterprise is a sales-led path for qualified deployment, governance, procurement, and custom scope. It is defined with you against your requirements — not a placeholder for undisclosed pricing.",
  },
  {
    q: "Which plans include integrations and support?",
    a: "All paths include the standard connector library. Custom integration, private connectivity, support channels, coverage hours, and response targets vary by path and are shown by actual entitlement in the Integrations and Support & services rows.",
  },
  {
    q: "Why don't I see a price on every plan?",
    a: "A price renders only where a current public offer is authoritative for your market and buyer context. Where it isn't, you'll see the price basis and a qualification route instead — never a guessed or fabricated range.",
  },
  {
    q: "I'm already a customer — will this push me to upgrade?",
    a: "No. Set \"Existing customer\" in the context resolver and the page shows expansion and add-on options against your current contract. It is not an upgrade-only funnel, and you can always talk to your account team instead.",
  },
];

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section aria-labelledby="compare-faq-title" className="bg-[#F5F3EE] py-16 sm:py-20">
      <Container>
        <SectionHeading id="compare-faq-title" eyebrow="Pricing FAQ" title="Compare-plan questions, answered" />
        <ul className="mt-8 border-t border-[#E3DCC9]">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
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
                    onClick={() => setOpen(isOpen ? null : i)}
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
