import React from "react";
import { TriangleAlert } from "lucide-react";
import { ROADMAP } from "./data";
import { Container, GateTrack, SectionHeading } from "./shared";

export function RoadmapSection() {
  return (
    <section aria-labelledby="mm-roadmap-title" className="bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="mm-roadmap-title"
          eyebrow="Evaluation Roadmap"
          title="From exploration to responsible expansion"
          wideTitle
          intro="Each stage has its own gate and owner. No stage on this page connects, provisions or commits — agreement and readiness happen through authorized records, not here."
        />

        <h3 className="sr-only">Roadmap stages</h3>
        <div className="mt-10">
          <GateTrack steps={ROADMAP} label="Evaluation roadmap" gateNote="decision gate with an accountable owner" />
        </div>

        <p className="mt-8 flex items-start gap-2.5 rounded-lg bg-[#F6E9C9] px-4 py-3 text-[13.5px] leading-relaxed text-[#3A3935]">
          <TriangleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#B7791F]" />
          No timeline or duration is committed on this page. A submission produces a durable received / pending state —
          never an agreement, activation or scheduled rollout.
        </p>
      </Container>
    </section>
  );
}
