import React from "react";
import { BUYER_FIT } from "./data";
import { BoundaryTable, Container, SectionHeading } from "./shared";

export function BuyerFitSection() {
  return (
    <section id="buyer-fit" aria-labelledby="gov-fit-title" className="scroll-mt-24 bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="gov-fit-title"
          eyebrow="Buyer Fit"
          title="Find a neutral next step for your situation"
          intro="Guidance only — we don't score compliance, infer your legal obligations, or redirect you away from a standard path when it fits. Your situation points to a review; it never asserts a status."
        />
        <div className="mt-8">
          <BoundaryTable
            caption="Buyer situations, how we read them, and a neutral next step"
            headers={["Your situation", "How we read it", "Neutral next step"]}
            rows={BUYER_FIT}
          />
        </div>
      </Container>
    </section>
  );
}
