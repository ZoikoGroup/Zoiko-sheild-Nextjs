import React from "react";
import { ButtonLink, Container } from "./shared";

export function FinalCtaSection() {
  return (
    <section aria-labelledby="mm-cta-title" className="bg-zoiko-beige py-14 sm:py-16">
      <Container>
        <div
          className="rounded-2xl px-6 py-14 text-center sm:px-12"
          style={{ background: "radial-gradient(120% 140% at 80% 0%, #1E4A5A 0%, #143A4A 45%, #12333F 100%)" }}
        >
          <h2 id="mm-cta-title" className="text-[28px] font-extrabold tracking-[-0.02em] text-white sm:text-[34px]">
            Coordinate your next stage of growth — on your terms.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/75">
            Build a non-binding scope brief, evaluate coexistence and operating paths, and compare the plans approved
            for your context — with nothing committed until you choose.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/compare-plans?source=mid-market">Compare suitable plans</ButtonLink>
            <ButtonLink href="#growth-brief" variant="outlineDark">
              Build a growth scope brief
            </ButtonLink>
            <ButtonLink href="#discuss-requirements" variant="outlineDark">
              Discuss requirements
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
