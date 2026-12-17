import React from "react";
import { ButtonLink, Container, SectionHeading } from "./shared";

const themes = [
  {
    title: "Tool consolidation",
    body: "Potential to reduce duplicated tool and process overhead.",
    evidence: "Calculator or case evidence",
  },
  {
    title: "Audit effort",
    body: "Potential reduction in manual evidence collection.",
    evidence: "Methodology / case proof",
  },
  {
    title: "Operational efficiency",
    body: "Faster triage, reporting, and process integration where the product supports it.",
    evidence: "Benchmark or source",
  },
  {
    title: "Risk & assurance visibility",
    body: "Better continuous evidence and decision traceability.",
    evidence: "Product proof, not dollar claim",
  },
  {
    title: "Services leverage",
    body: "Managed or advisory paths may shift your staffing and operating model.",
    evidence: "Scope-specific model",
  },
];

export function ValueTotalCostSection() {
  return (
    <section aria-labelledby="value-title" className="bg-[#EFE7DD] py-20 lg:py-24">
      <Container>
        <SectionHeading
          id="value-title"
          index="10"
          label="Value & total cost"
          title="The value story — with proof, not promises"
          intro="ROI and TCO are decision-support tools. Each value theme is tied to a methodology or evidence requirement, never a guaranteed dollar figure."
        />

        <dl className="mt-10 divide-y divide-[#EADFD3] rounded-xl border border-[#EADFD3] bg-[#FDFBF7] px-6 shadow-sm sm:px-7">
          {themes.map((t) => (
            <div key={t.title} className="flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
              <dt>
                <span className="block font-hanken text-base font-bold text-[#14212B]">{t.title}</span>
                <span className="mt-1 block text-sm text-[#5F6B73]">{t.body}</span>
              </dt>
              <dd className="shrink-0 text-[13px] font-semibold text-[#1F7A6D] sm:text-right">
                <span className="sr-only">Evidence basis: </span>
                {t.evidence}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href="/roi-calculator">Calculate ROI</ButtonLink>
          <ButtonLink href="/total-cost-of-ownership" variant="secondary">
            View TCO
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
