"use client";

import React, { useId, useState } from "react";
import { Plus } from "lucide-react";
import { ButtonLink, Container, SectionHeading } from "./shared";

const faqs = [
  {
    q: "How much does Zoiko Shield cost?",
    a: "Pricing is scope-based: it depends on your protected scope, the capabilities you select, and any add-ons or services. Where a public, authoritative price exists we show it with its unit, cadence, and currency. Otherwise, the cost estimator gives you an indicative figure in minutes.",
  },
  {
    q: "What determines the price?",
    a: "Protected scope, capabilities, add-ons, data and usage (only where applicable), integrations and deployment, assurance and governance complexity, and support or services. How Pricing Works explains each driver in depth.",
  },
  {
    q: "Can I compare plans?",
    a: "Yes. Compare Plans shows every plan side by side across security coverage, assurance, integrations, reporting, governance, support, and customization — no contact details required.",
  },
  {
    q: "Are add-ons included in my plan?",
    a: "No. Add-ons are optional capabilities and services beyond your base plan. Eligibility, plan dependencies, and beta or restricted status are disclosed before you act, and you can reduce or remove an add-on through your account.",
  },
  {
    q: "Do you offer enterprise pricing?",
    a: "Yes. Enterprise covers genuinely different commercial and technical scope — complex deployment, governance, procurement, and named services. It is defined with you, not a placeholder for undisclosed pricing.",
  },
  {
    q: "Can I estimate before talking to sales?",
    a: "Yes. The cost estimator, ROI calculator, and TCO model are all available without a sales call. Each one shows its assumptions and whether the result is illustrative, indicative, or binding.",
  },
  {
    q: "I'm already a customer — how do I expand?",
    a: "Expansion uses your existing account context, so there's no need to re-enter company data. Add capabilities, scope, or services from your account, or contact your account team.",
  },
];

export function PricingFaqSection() {
  const [open, setOpen] = useState<number | null>(null);
  const baseId = useId();

  return (
    <section aria-labelledby="pricing-faq-title" className="bg-[#EFE7DD] py-20 lg:py-24">
      <Container className="max-w-[860px]">
        <SectionHeading
          id="pricing-faq-title"
          index="14"
          label="Pricing FAQ"
          title="Top questions, answered up front"
          center
        />

        <ul className="mt-10 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            const btnId = `${baseId}-q-${i}`;
            const panelId = `${baseId}-a-${i}`;
            return (
              <li key={f.q} className="rounded-xl border border-[#EADFD3] bg-[#FDFBF7]">
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 rounded-xl px-6 py-5 text-left font-hanken text-base font-bold text-[#14212B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D63F2D]"
                  >
                    {f.q}
                    <Plus
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-[#5F6B73] transition-transform duration-200 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  hidden={!isOpen}
                  className="px-6 pb-5 text-[15px] leading-relaxed text-[#5F6B73]"
                >
                  {f.a}
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 flex justify-center">
          <ButtonLink href="/pricing-faq" variant="secondary" arrow>
            View full Pricing FAQ
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
