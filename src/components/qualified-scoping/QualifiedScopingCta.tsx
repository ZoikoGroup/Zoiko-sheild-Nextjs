import React from "react";
import { Container } from "./shared";

export default function QualifiedScopingCta() {
  return (
    <section aria-labelledby="qualified-scoping-cta-title" className="bg-[#F0EDE6] pb-14 pt-4 sm:pb-16">
      <Container>
        <div className="rounded-xl bg-gradient-to-br from-[#143E4D] to-[#0B2A35] px-6 py-10 text-center text-white">
          <h2 id="qualified-scoping-cta-title" className="text-2xl font-extrabold tracking-tight">
            Scope it, then talk to the right owner
          </h2>
          <p className="mx-auto mt-3 max-w-[500px] text-[15px] leading-relaxed text-white/80">
            Build a non-binding brief, compare standard plans, or start a qualified conversation. Nothing commits you —
            and nothing is decided automatically.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#scope-brief"
              className="rounded-lg bg-[#D63A3A] px-6 py-3 text-[15px] font-semibold text-white shadow-[0_6px_16px_rgba(214,58,58,0.35)] transition-colors hover:bg-[#B92F2F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Build scope brief
            </a>
            <a
              href="#discuss-requirements"
              className="rounded-lg border border-white/30 px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Discuss requirements
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
