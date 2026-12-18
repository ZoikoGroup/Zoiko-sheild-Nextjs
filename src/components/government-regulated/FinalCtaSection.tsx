import React from "react";
import { ButtonLink, Container } from "./shared";

export function FinalCtaSection() {
  return (
    <section aria-labelledby="gov-cta-title" className="bg-zoiko-beige py-14 sm:py-16">
      <Container>
        <div
          className="rounded-2xl px-6 py-14 text-center sm:px-12"
          style={{ background: "radial-gradient(120% 140% at 80% 0%, #1E4A5A 0%, #143A4A 45%, #12333F 100%)" }}
        >
          <h2 id="gov-cta-title" className="text-[28px] font-extrabold tracking-[-0.02em] text-white sm:text-[34px]">
            Evaluate your regulated requirements with clear boundaries.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/75">
            Build a non-binding requirements brief, inspect evidence with its scope and limits, and start a qualified
            conversation — with evidence, assessment and authorization kept as separate, accountable steps.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="#requirements-brief">Build a requirements brief</ButtonLink>
            <ButtonLink href="#discuss-requirements" variant="outlineDark">
              Discuss requirements
            </ButtonLink>
            <ButtonLink href="/trust-center" variant="outlineDark">
              Review Trust Center
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
