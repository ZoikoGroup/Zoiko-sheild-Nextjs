import React from "react";
import { PROVIDER_FIT } from "./data";
import { BoundaryTable, Container, SectionHeading } from "./shared";

export function ProviderFitSection() {
  return (
    <section id="provider-fit" aria-labelledby="msp-fit-title" className="scroll-mt-24 bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="msp-fit-title"
          eyebrow="Provider Fit"
          title="Find a neutral next step for your model"
          intro="Guidance only — we don't impose a minimum client count, score suitability, or force partner enrollment. A direct buyer is routed to a direct path, never through an intermediary."
        />
        <div className="mt-8">
          <BoundaryTable
            caption="Provider situations, how we read them, and a neutral next step"
            headers={["Your situation", "How we read it", "Neutral next step"]}
            rows={PROVIDER_FIT}
          />
        </div>
      </Container>
    </section>
  );
}
