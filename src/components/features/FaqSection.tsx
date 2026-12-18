"use client";

import React, { useId, useState } from "react";
import { Plus } from "lucide-react";
import { Container, SectionHeading, focusRing } from "./shared";

const FAQS = [
  {
    q: "What features does Zoiko Shield have?",
    a: "Current capabilities span four core domains — Evidence Ledger & Verification, Compliance Control Plane, Detection & Response, and AI Security & Governance — plus integrations, administration and reporting. Each capability on this page carries a readiness state, its authority, prerequisites and at least one boundary. Conditional, preview, restricted and unavailable capabilities are labeled, never presented as shipped.",
  },
  {
    q: "What is the Evidence Ledger?",
    a: "It establishes evidence identity, source authority, lineage, completeness and integrity verification with full history. A verified artifact can support a conclusion, but verification does not itself establish intent, compromise, root cause, legal responsibility, compliance status or certification.",
  },
  {
    q: "What does the Compliance Control Plane do?",
    a: "It manages controls, framework mappings, tests, assessments, exceptions, linked evidence and an audit workspace. Framework mapping is not certification, and evidence facts or test outcomes inform a governed control state — they don't silently create a universal \"compliant\" or \"effective\" conclusion.",
  },
  {
    q: "Does Zoiko Shield automate response?",
    a: "Response is governed by explicit decision-right classes (Advisory, Review-required, Approval-required, Pre-authorized delegated, Emergency overlay, or Prohibited). These labels render only when a Product, AI or Governance authority maps the feature — the page never assigns response authority by inference, and no capability is \"autonomous\" without proven authority. Staffed 24×7 response, where applicable, belongs to a separate service contract.",
  },
  {
    q: "How does Zoiko Shield govern AI?",
    a: "Each AI capability publishes its purpose, grounding, permissioned tools, decision-right class, the human authority that reviews consequential outcomes, and an override / fallback path. AI assistance does not replace accountable human authority — fluency or prioritization output is not itself a security, risk, compliance or legal conclusion.",
  },
  {
    q: "Is a capability included in my plan?",
    a: "Features owns capability truth; plan inclusion is owned by Compare Plans. Open any capability and use the Compare Plans handoff — we pass the feature ID so entitlement resolves there rather than guessing here. For live service availability, routes go to System Status.",
  },
];

export function FaqSection() {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const baseId = useId();

  const toggle = (i: number) =>
    setOpen((s) => {
      const next = new Set(s);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <section aria-labelledby="features-faq-title" className="bg-[#F5F3EE] py-16 sm:py-20">
      <Container>
        <SectionHeading id="features-faq-title" eyebrow="Feature FAQ" title="Capability questions, answered" />
        <ul className="mt-8 border-t border-[#E3DCC9]">
          {FAQS.map((f, i) => {
            const isOpen = open.has(i);
            const btnId = `${baseId}-q-${i}`;
            const panelId = `${baseId}-a-${i}`;
            return (
              <li key={f.q} className="border-b border-[#E3DCC9]">
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(i)}
                    className={`flex w-full items-center justify-between gap-4 rounded py-5 text-left text-base font-semibold text-[#1B1B19] ${focusRing}`}
                  >
                    {f.q}
                    <span
                      aria-hidden="true"
                      className={`flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen ? "border-[#D23C3C] bg-[#D23C3C] text-white" : "border-[#DCD6CA] bg-white text-[#D23C3C]"
                      }`}
                    >
                      <Plus className={`h-3 w-3 transition-transform ${isOpen ? "rotate-45" : ""}`} strokeWidth={3} />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  hidden={!isOpen}
                  className="max-w-3xl pb-5 text-[15px] leading-relaxed text-[#56554F]"
                >
                  {f.a}
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
