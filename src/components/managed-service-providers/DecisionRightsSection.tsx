import React from "react";
import { TriangleAlert } from "lucide-react";
import { DECISION_RIGHTS, GRANT_LIFECYCLE } from "./data";
import { BoundaryTable, Container, GateTrack, SectionHeading } from "./shared";

export function DecisionRightsSection() {
  return (
    <section aria-labelledby="msp-rights-title" className="bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="msp-rights-title"
          eyebrow="Delegated Decision Rights & Escalation"
          title="Who may do what — per client"
          intro="Delegated grants come only from authorized systems, resolved per request and failing closed. Opening this page grants nothing, and an AI-assisted action never acts autonomously across clients."
        />

        <div className="mt-8">
          <BoundaryTable
            caption="Per-client responsibilities each actor agrees to, and the boundary that applies"
            headers={["Actor", "Responsibility to agree", "Boundary"]}
            rows={DECISION_RIGHTS}
          />
        </div>

        <h3 className="mt-12 text-lg font-bold tracking-[-0.01em] text-[#1B1B19]">
          Grant lifecycle — every grant is scoped, checked and revocable
        </h3>
        <div className="mt-6">
          <GateTrack steps={GRANT_LIFECYCLE} label="Grant lifecycle" gateNote="decision owned by the client" />
        </div>

        <p className="mt-8 flex items-start gap-2.5 rounded-lg bg-[#F6E9C9] px-4 py-3 text-[13.5px] leading-relaxed text-[#3A3935]">
          <TriangleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#B7791F]" />
          The server resolves tenant, principal and effective grant at each request, query, export, job and action —
          recording actor, affected tenant, decision and outcome, and protecting logs from cross-client access.
        </p>
      </Container>
    </section>
  );
}
