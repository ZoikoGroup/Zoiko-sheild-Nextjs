import React from "react";
import { ButtonLink, Container } from "./shared";

export function FinalCtaSection() {
  return (
    <section aria-labelledby="tco-cta-title" className="bg-zoiko-beige py-14 sm:py-16">
      <Container>
        <div
          className="rounded-2xl px-6 py-14 text-center sm:px-12"
          style={{ background: "radial-gradient(120% 140% at 80% 0%, #1E4A5A 0%, #143A4A 45%, #12333F 100%)" }}
        >
          <h2 id="tco-cta-title" className="text-[28px] font-extrabold tracking-[-0.02em] text-white sm:text-[34px]">
            Modeled a lifecycle cost worth discussing?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/75">
            Stress-test your assumptions, print the breakdown, then take it to a specialist or move to an indicative cost
            estimate — with nothing committed until you choose.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="#calculator">Build a TCO comparison</ButtonLink>
            <ButtonLink href="#discuss-scope" variant="outlineDark">
              Discuss scope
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
