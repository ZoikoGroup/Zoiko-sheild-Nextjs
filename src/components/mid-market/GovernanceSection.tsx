import React from "react";
import { PROOF_CARDS, RESPONSIBILITIES, type ProofState } from "./data";
import { ArrowLink, BoundaryTable, Container, SectionHeading } from "./shared";

const PROOF_STYLES: Record<ProofState, string> = {
  Public: "bg-[#E2F0E6] text-[#2E7D4F]",
  "Request access": "bg-[#E1ECF5] text-[#2F5D7F]",
};

export function GovernanceSection() {
  return (
    <section aria-labelledby="mm-governance-title" className="bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="mm-governance-title"
          eyebrow="Governance, Decision Rights & Proof"
          title="What stays yours as teams grow"
          intro="Authority and evidence boundaries are explicit. Opening this page grants nothing, an inquiry authorizes nothing, and an AI-related capability never implies unrestricted autonomy or data use."
        />

        <div className="mt-8">
          <BoundaryTable
            caption="What each actor is responsible for, and the boundary that applies"
            headers={["Actor", "Responsible for", "Boundary"]}
            rows={RESPONSIBILITIES}
          />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {PROOF_CARDS.map((c) => (
            <article key={c.title} className="flex flex-col rounded-xl border border-[#E3DCC9] bg-white p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-bold text-[#1B1B19]">{c.title}</h3>
                <span className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${PROOF_STYLES[c.state]}`}>
                  <span className="sr-only">Access: </span>
                  {c.state}
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#56554F]">{c.body}</p>
              <p className="mt-4 border-t border-[#ECE7DA] pt-3 text-xs text-[#75726A]">{c.meta}</p>
              <ArrowLink href={c.link.href} className="mt-auto self-start pt-4">
                {c.link.label}
              </ArrowLink>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
