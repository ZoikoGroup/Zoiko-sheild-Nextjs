import React from "react";
import { ButtonLink, Container, SectionHeading } from "./shared";

const steps = [
  { title: "Choose a path", body: "Compare plans, audience fit, or operating model." },
  { title: "Define scope", body: "Capabilities, environment, integrations, governance, services." },
  { title: "Estimate", body: "Use the cost estimator where applicable." },
  { title: "Validate", body: "Zoiko validates assumptions for non-self-serve scope." },
  { title: "Quote", body: "Approved quote with currency, unit, term, taxes, validity." },
  { title: "Contract", body: "Signed agreement or supported self-serve purchase." },
  { title: "Expand", body: "Add-ons, scope changes, or services via your account." },
];

export function HowBuyingWorksSection() {
  return (
    <section aria-labelledby="buying-title" className="border-b border-[#EFE7DD] bg-[#F5F1EA] py-20 lg:py-24">
      <Container>
        <SectionHeading
          id="buying-title"
          index="11"
          label="How buying works"
          title="From scope to signed — a clear, honest path"
          intro="Estimate, then validate, then quote, then agree. Only an approved quote or order form is binding."
        />

        <ol className="relative mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-7 lg:gap-4">
          {/* Connector line (desktop) */}
          <span
            aria-hidden="true"
            className="absolute left-[7%] right-[7%] top-5 hidden h-0.5 bg-[#E2D6C6] lg:block"
          />
          {steps.map((s, i) => (
            <li key={s.title} className="relative flex items-start gap-4 lg:flex-col lg:items-center lg:text-center">
              <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#D63F2D] bg-white font-hanken text-sm font-bold text-[#C2382B]">
                {i + 1}
              </span>
              <div className="lg:mt-3">
                <h3 className="font-hanken text-[15px] font-bold text-[#14212B]">{s.title}</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-[#5F6B73]">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex justify-center">
          <ButtonLink href="/contact" arrow>
            Request pricing
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
