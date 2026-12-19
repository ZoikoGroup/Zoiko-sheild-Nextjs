import React from "react";
import { ButtonLink, Container } from "./shared";

export function FinalCtaSection() {
  return (
    <section aria-labelledby="ce-cta-title" className="bg-zoiko-beige py-14 sm:py-16">
      <Container>
        <div
          className="rounded-2xl px-6 py-14 text-center sm:px-12"
          style={{ background: "radial-gradient(120% 140% at 80% 0%, #1E4A5A 0%, #143A4A 45%, #12333F 100%)" }}
        >
          <h2 id="ce-cta-title" className="text-[28px] font-extrabold tracking-[-0.02em] text-white sm:text-[34px]">
            Have a scope in mind? Turn it into a conversation.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/75">
            Build a transparent cost scope, compare configurations, then request a scoped quote — with your assumptions
            carried forward and nothing committed until you choose.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="#estimator">Start estimating</ButtonLink>
            <ButtonLink href="#request-quote" variant="outlineDark">
              Request a quote
            </ButtonLink>
            <ButtonLink href="/compare-plans?source=cost-estimator" variant="outlineDark">
              Compare Plans
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
