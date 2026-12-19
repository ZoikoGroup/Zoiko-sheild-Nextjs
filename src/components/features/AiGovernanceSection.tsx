import React from "react";
import { Container, ContractCard, SectionHeading } from "./shared";

const CARDS = [
  {
    eyebrow: "Purpose & grounding",
    title: "Why it exists, what it reads",
    body: "Approved intended use, owner, and explicitly unsupported use — grounded in cited retrieval or approved source categories with freshness and limitations.",
    bullets: ["Cited grounding with provenance", "Stated freshness and limitations", "Unsupported uses named, not implied"],
  },
  {
    eyebrow: "Decision rights & tools",
    title: "What it may decide or touch",
    body: "Output / action authority class and approved tool categories with permissions, prerequisites and state — never inferred autonomy.",
    bullets: [
      "Advisory / review / approval classes",
      "Read-only, tool-assisted or controlled action",
      "Named human authority for consequential outcomes",
    ],
  },
  {
    eyebrow: "Override & fallback",
    title: "How a human stays in control",
    body: "Reject, correct, stop, escalate — plus a safe deterministic or manual path. Data use, retention and training handling are stated per feature.",
    bullets: [
      "Override and escalation available",
      "Deterministic / manual fallback path",
      "Feature-specific data & retention boundary",
    ],
  },
];

export function AiGovernanceSection() {
  return (
    <section aria-labelledby="features-ai-title" className="bg-[#F5F1EA] py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="features-ai-title"
          eyebrow="AI security & governance"
          title="Assistance, separated from authority"
          intro="Fluency, prioritization or correlation output is not itself a security, risk, compliance or legal conclusion. Each AI capability publishes its contract."
        />
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {CARDS.map((c) => (
            <ContractCard key={c.title} {...c} />
          ))}
        </div>
      </Container>
    </section>
  );
}
