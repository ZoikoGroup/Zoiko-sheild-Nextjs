import React from "react";
import { Container, ContractCard, SectionHeading } from "./shared";

const CARDS = [
  {
    eyebrow: "Governance & admin",
    title: "Roles, approvals & auditability",
    body: "Canonical roles and permissions only where implemented, named approval checkpoints where approved, and audit history capturing actor, time, change, reason and version.",
    bullets: [
      "Role-based access & segregation of duties",
      "Approval workflows at named decision points",
      "Corrections & supersession preserve history",
    ],
  },
  {
    eyebrow: "Reporting & executive views",
    title: "Summaries that don't strengthen the claim",
    body: "A report can summarize governed records — it must not remove limitations or turn uncertain or conditional states into executive certainty.",
    bullets: [
      "Operational reports: current context only",
      "Assurance brief: evidence context, not an audit opinion",
      "Executive / board view: only when an authoritative route is current",
    ],
  },
];

export function GovernanceReportingSection() {
  return (
    <section aria-labelledby="features-governance-title" className="bg-[#F5F1EA] py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="features-governance-title"
          eyebrow="Governance, admin & reporting"
          title="Who can do what — and what a report may claim"
          wideTitle
        />
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {CARDS.map((c) => (
            <ContractCard key={c.title} {...c} />
          ))}
        </div>
      </Container>
    </section>
  );
}
