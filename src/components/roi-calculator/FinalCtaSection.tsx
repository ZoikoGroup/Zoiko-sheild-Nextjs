import React from "react";
import { ButtonLink, Container } from "./shared";

export function FinalCtaSection() {
  return (
    <section aria-labelledby="roi-cta-title" className="bg-zoiko-beige py-14 sm:py-16">
      <Container>
        <div
          className="rounded-2xl px-6 py-14 text-center sm:px-12"
          style={{ background: "radial-gradient(120% 140% at 80% 0%, #1E4A5A 0%, #143A4A 45%, #12333F 100%)" }}
        >
          <h2 id="roi-cta-title" className="text-[28px] font-extrabold tracking-[-0.02em] text-white sm:text-[34px]">
            Modeled a scenario worth discussing?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/75">
            Explore the value from your own assumptions, then take it to a specialist or check indicative cost — nothing is
            committed until you choose.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="#calculator">Explore your ROI scenario</ButtonLink>
            <ButtonLink href="#discuss-scenario" variant="outlineDark">
              Discuss a scenario
            </ButtonLink>
            <ButtonLink href="/cost-estimator" variant="outlineDark">
              Estimate Your Cost
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
