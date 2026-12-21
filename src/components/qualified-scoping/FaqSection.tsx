"use client";

import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { FAQS } from "./data";
import { Container, SectionHeader } from "./shared";

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section aria-labelledby="qualified-scoping-faq-title" className="bg-[#F0EDE6] py-14 sm:py-16">
      <Container className="max-w-[820px]">
        <SectionHeader id="qualified-scoping-faq-title" eyebrow="FAQ" title="Direct answers" />
        <ul className="mt-6">
          {FAQS.map((faq, i) => {
            const isOpen = open === i;
            const panelId = `qs-faq-panel-${i}`;
            return (
              <li key={faq.question} className="border-b border-[#DDD6CA]">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left text-[15px] font-semibold text-[#14191E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D63A3A]"
                  >
                    {faq.question}
                    {isOpen ? (
                      <Minus aria-hidden="true" className="h-4 w-4 shrink-0 text-[#D63A3A]" />
                    ) : (
                      <Plus aria-hidden="true" className="h-4 w-4 shrink-0 text-[#D63A3A]" />
                    )}
                  </button>
                </h3>
                <div id={panelId} hidden={!isOpen} className="pb-4 pr-8 text-sm leading-relaxed text-[#646B70]">
                  {faq.answer}
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
