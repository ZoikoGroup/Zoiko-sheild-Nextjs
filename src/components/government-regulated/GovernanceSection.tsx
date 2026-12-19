import React from "react";
import { GOVERNANCE_CARDS, RESPONSIBILITIES } from "./data";
import { BoundaryTable, Container, RedDotList, SectionHeading } from "./shared";

export function GovernanceSection() {
  return (
    <section aria-labelledby="gov-governance-title" className="bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="gov-governance-title"
          eyebrow="Governance & Responsibilities"
          title="Who agrees to what — kept explicit"
          intro="Risk acceptance, assessor findings, provider services and action authorization are distinct responsibilities. Opening this page grants nothing, and an AI recommendation is never a legal or risk decision."
        />

        <div className="mt-8">
          <BoundaryTable
            caption="Responsibilities each actor agrees to, and the boundary that applies"
            headers={["Actor", "Responsibility to agree", "Boundary"]}
            rows={RESPONSIBILITIES}
          />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {GOVERNANCE_CARDS.map((c) => (
            <article key={c.title} className="rounded-xl border border-[#E3DCC9] bg-white p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#C8382F]">{c.eyebrow}</p>
              <h3 className="mt-2 text-lg font-bold text-[#1B1B19]">{c.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#56554F]">{c.body}</p>
              <RedDotList items={c.bullets} className="mt-4" />
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
