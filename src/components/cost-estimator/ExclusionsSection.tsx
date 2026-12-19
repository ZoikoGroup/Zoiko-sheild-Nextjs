import React from "react";
import { EXCLUSIONS } from "./data";
import { Container, RedDotList, SectionHeading } from "./shared";

export function ExclusionsSection() {
  return (
    <section aria-labelledby="ce-exclusions-title" className="bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="ce-exclusions-title"
          eyebrow="Exclusions, Taxes & Quote Boundary"
          title="What an estimate does — and does not — include"
          wideTitle
        />
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {EXCLUSIONS.map((c) => (
            <article key={c.title} className="rounded-xl border border-[#E3DCC9] bg-white p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#C8382F]">{c.eyebrow}</p>
              <h3 className="mt-2 text-lg font-bold text-[#1B1B19]">{c.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#56554F]">{c.body}</p>
              <RedDotList items={c.bullets} className="mt-4" />
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
