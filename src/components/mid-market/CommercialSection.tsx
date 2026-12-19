import React from "react";
import { COST_DRIVERS, DRIVER_TAG_STYLES, PRICING_TOOLS, PROCUREMENT_MATERIALS } from "./data";
import { ArrowLink, Container, RedDotList, SectionHeading } from "./shared";

export function CommercialSection() {
  return (
    <section aria-labelledby="mm-commercial-title" className="bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="mm-commercial-title"
          eyebrow="Commercial Drivers"
          title={<span className="xl:whitespace-nowrap">How scope changes shape cost — not a fabricated price</span>}
          className="!max-w-none"
          intro="We show what moves as you grow; the registry and approved tools determine actual amounts, basis, limits, taxes and terms. A smaller or unchanged scope is always a valid choice."
        />

        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COST_DRIVERS.map((d) => (
            <li key={d.title} className="flex flex-col rounded-xl border border-[#E3DCC9] bg-white p-5">
              <span className={`w-fit rounded-full px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.08em] ${DRIVER_TAG_STYLES[d.tone]}`}>
                {d.tag}
              </span>
              <h3 className="mt-3 text-[15px] font-bold text-[#1B1B19]">{d.title}</h3>
              <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-[#56554F]">{d.body}</p>
              <p className="mt-4 border-t border-[#ECE7DA] pt-3 text-xs text-[#75726A]">
                <span className="sr-only">Source: </span>
                {d.source}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <article className="rounded-xl border border-[#E3DCC9] bg-white p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#C8382F]">Approved pricing tools</p>
            <h3 className="mt-2 text-lg font-bold text-[#1B1B19]">Model cost with the governed calculators</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#56554F]">
              Your selected scope carries into the approved tools — unknowns stay as unknowns rather than assumed zero,
              and no amount is invented here.
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {PRICING_TOOLS.map((t) => (
                <li key={t.title} className="flex flex-col rounded-lg border border-[#E3DCC9] p-4">
                  <h4 className="text-sm font-bold text-[#1B1B19]">{t.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#56554F]">{t.body}</p>
                  <ArrowLink href={t.href} className="mt-auto self-start pt-4 text-[13px]">
                    Open<span className="sr-only"> {t.title}</span>
                  </ArrowLink>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-xl border border-[#E3DCC9] bg-white p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#C8382F]">Procurement materials</p>
            <h3 className="mt-2 text-lg font-bold text-[#1B1B19]">What a buyer can prepare</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#56554F]">
              Everything a growing team needs to validate before commitment — no sensitive uploads, and no quote without
              approval.
            </p>
            <RedDotList items={PROCUREMENT_MATERIALS} className="mt-4" />
          </article>
        </div>
      </Container>
    </section>
  );
}
