import React from "react";
import { PRICING_ROUTES, PROCUREMENT_CHECKLIST } from "./data";
import { ArrowLink, Container, RedDotList, SectionHeading } from "./shared";

export function ProcurementSection() {
  return (
    <section id="procurement" aria-labelledby="gov-procurement-title" className="scroll-mt-24 bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="gov-procurement-title"
          eyebrow="Procurement & Commercial"
          title="A checklist and approved routes — no invented terms"
          intro="We separate supplier eligibility, service scope, deployment dependencies, pricing basis and contract review. There is no government-only tier, no invented rate or discount, and an inquiry is never a bid, quote acceptance or award."
        />

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <article className="rounded-xl border border-[#E3DCC9] bg-white p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#C8382F]">Procurement checklist</p>
            <h3 className="mt-2 text-lg font-bold text-[#1B1B19]">What a regulated buyer can evaluate</h3>
            <RedDotList items={PROCUREMENT_CHECKLIST} className="mt-4" />
          </article>

          <article className="rounded-xl border border-[#E3DCC9] bg-white p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#C8382F]">Approved pricing routes</p>
            <h3 className="mt-2 text-lg font-bold text-[#1B1B19]">Use the governed tools</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#56554F]">
              Verify actual included, conditional and optional scope — then model cost with approved calculators. No
              government rate is invented, and unknowns stay qualified.
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {PRICING_ROUTES.map((r) => (
                <li key={r.title} className="flex flex-col rounded-lg border border-[#E3DCC9] p-4">
                  <h4 className="text-sm font-bold text-[#1B1B19]">{r.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#56554F]">{r.body}</p>
                  <ArrowLink href={r.href} className="mt-auto self-start pt-4 text-[13px]">
                    Open<span className="sr-only"> {r.title}</span>
                  </ArrowLink>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </Container>
    </section>
  );
}
