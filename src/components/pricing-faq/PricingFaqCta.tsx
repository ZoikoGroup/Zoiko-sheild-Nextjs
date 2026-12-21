import React from "react";
import Link from "next/link";
import { Container } from "./shared";

export default function PricingFaqCta() {
  return (
    <section aria-labelledby="pricing-faq-cta-title" className="bg-[#F7F5F0] py-10 sm:py-12">
      <Container>
        <div className="rounded-xl bg-gradient-to-br from-[#143E4D] to-[#0B2A35] px-6 py-10 text-center text-white">
          <h2 id="pricing-faq-cta-title" className="text-2xl font-extrabold tracking-tight">
            Ready for numbers specific to you?
          </h2>
          <p className="mx-auto mt-3 max-w-[500px] text-[15px] leading-relaxed text-white/80">
            Model your scope with the pricing tools, or request an authoritative quote. A binding figure — with price,
            taxes and terms — comes only from commercial review.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#pricing-tools"
              className="rounded-lg bg-[#D63A3A] px-6 py-3 text-[15px] font-semibold text-white shadow-[0_6px_16px_rgba(214,58,58,0.35)] transition-colors hover:bg-[#B92F2F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Use the pricing tools
            </a>
            <Link
              href="/contact"
              className="rounded-lg border border-white/30 px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Request a quote
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
