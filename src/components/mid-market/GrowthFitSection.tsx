import React from "react";
import { GROWTH_FIT } from "./data";
import { BoundaryTable, Container, SectionHeading } from "./shared";

export function GrowthFitSection() {
  return (
    <section id="growth-fit" aria-labelledby="mm-fit-title" className="scroll-mt-24 bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="mm-fit-title"
          eyebrow="Growth Signals & Fit"
          title="Find a neutral next step for where you are"
          wideTitle
          intro="Guidance only — we don't classify your business by size, score suitability, or run a security assessment. A lean-team situation is sent to a simpler path, never pushed up a tier."
        />
        <div className="mt-8">
          <BoundaryTable
            caption="Growth signals, how we read them, and a neutral next step"
            headers={["Your situation / signal", "How we read it", "Neutral next step"]}
            rows={GROWTH_FIT}
          />
        </div>
      </Container>
    </section>
  );
}
