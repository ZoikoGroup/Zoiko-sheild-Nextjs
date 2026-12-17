"use client";

import React from "react";
import { useComparePlans } from "./ComparePlansContext";
import { ButtonLink, Container } from "./shared";

export function FinalCtaSection() {
  const { carryQuery } = useComparePlans();

  return (
    <section aria-labelledby="compare-cta-title" className="bg-[#F5F1EA] py-14 sm:py-16">
      <Container>
        <div
          className="rounded-2xl px-6 py-14 text-center sm:px-12"
          style={{ background: "radial-gradient(120% 140% at 80% 0%, #1E4A5A 0%, #143A4A 45%, #12333F 100%)" }}
        >
          <h2 id="compare-cta-title" className="text-[28px] font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
            Ready to move from comparison to a plan?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/75">
            Take your selected paths and context straight into an estimate, a demo, or an account-team conversation —
            without re-entering a thing.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="#plans">Choose a Plan</ButtonLink>
            <ButtonLink href={`/contact?topic=pricing&${carryQuery}`} variant="outlineDark">
              Request Pricing
            </ButtonLink>
            <ButtonLink href={`/estimate-your-cost?${carryQuery}`} variant="outlineDark">
              Estimate Your Cost
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
