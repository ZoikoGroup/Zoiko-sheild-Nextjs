import React from "react";
import { Container, SectionHeading } from "./shared";

const CLASSES = [
  { code: "R0", title: "Advisory", body: "Recommend or explain only. No action is prepared or taken." },
  { code: "R1", title: "Review-required", body: "Prepare a bounded action for human review before anything executes." },
  { code: "R2", title: "Approval-required", body: "A named, authorized person must approve the action." },
  { code: "R3", title: "Pre-authorized delegated", body: "A narrow, reversible class executes under explicit policy." },
  { code: "R4", title: "Emergency overlay", body: "Only where explicit governance for it exists." },
  { code: "—", title: "Prohibited", body: "Not allowed. The capability may never take this action.", prohibited: true },
];

export function GovernedResponseSection() {
  return (
    <section aria-labelledby="features-response-title" className="bg-[#F5F3EE] py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="features-response-title"
          eyebrow="Governed response"
          title="Decision-right classes, never assigned by inference"
          intro={
            <>
              Response authority renders only when Product, AI or Governance authority maps the feature. A finding does
              not establish compromise, intent or severity — and no capability is &quot;autonomous&quot; without an
              explicit, proven authority.
            </>
          }
          wideTitle
        />
        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CLASSES.map((c) => (
            <li
              key={c.title}
              className={`rounded-xl border p-5 ${
                c.prohibited ? "border-[#E8C9C5] bg-[#FBEFEE]" : "border-[#E3DCC9] bg-white"
              }`}
            >
              <p className="text-xs font-bold text-[#C8382F]">
                {c.prohibited ? <span aria-label="No class">—</span> : c.code}
              </p>
              <h3 className="mt-2 text-base font-bold text-[#1B1B19]">{c.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#56554F]">{c.body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
