import React from "react";
import { ButtonLink, Container } from "./shared";

export function FinalCtaSection() {
  return (
    <section aria-labelledby="features-cta-title" className="bg-[#F5F1EA] py-14 sm:py-16">
      <Container>
        <div
          className="rounded-2xl px-6 py-14 text-center sm:px-12"
          style={{ background: "radial-gradient(120% 140% at 80% 0%, #1E4A5A 0%, #143A4A 45%, #12333F 100%)" }}
        >
          <h2 id="features-cta-title" className="text-[28px] font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
            Found a capability that fits? Keep your context.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/75">
            Move from a feature straight into a demo, a plan comparison, an architecture conversation, or the docs —
            with the feature ID carried forward so nothing is re-entered.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="#feature-finder">Explore a Capability</ButtonLink>
            <ButtonLink href="/book-a-demo?source=features" variant="outlineDark">
              Book a Demo
            </ButtonLink>
            <ButtonLink href="/compare-plans?source=features" variant="outlineDark">
              Compare Plans
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
