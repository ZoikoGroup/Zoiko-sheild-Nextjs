import React from "react";
import { ButtonLink, Container, SectionEyebrow } from "./shared";

const pillars = [
  {
    title: "Complex deployment",
    body: "Multi-region, hybrid or private, restricted networks, and complex integrations.",
  },
  {
    title: "Governance",
    body: "Advanced roles, segregation of duties, approval workflows, and enterprise controls where supported.",
  },
  {
    title: "Commercial scope",
    body: "Custom scope, term, volume, support, and services — from the enterprise catalog.",
  },
  {
    title: "Procurement",
    body: "Security review, DPA/legal, order form, PO/invoice, and vendor onboarding as available.",
  },
  {
    title: "Support & services",
    body: "Named support and service models, offered only when contractually available.",
  },
  {
    title: "Integrations at scale",
    body: "Assisted and custom integration across large, distributed environments.",
  },
];

export function EnterpriseSection() {
  return (
    <section aria-labelledby="enterprise-title" className="border-b border-[#EFE7DD] bg-[#F5F1EA] py-16 lg:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#14212B] to-[#1B2E3A] px-6 py-10 sm:px-10 lg:px-12 lg:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#D63F2D]/25 blur-3xl"
          />
          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
            <div>
              <SectionEyebrow index="07" label="Enterprise" dark />
              <h2
                id="enterprise-title"
                className="mt-4 font-hanken text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[40px]"
              >
                When scale, governance, and procurement get complex
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/70 sm:text-lg">
                Enterprise isn&apos;t a catch-all for undisclosed pricing. It&apos;s a genuinely different commercial and
                technical scope — here&apos;s what makes it enterprise-specific.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/pricing/enterprise" arrow>
                  Explore Enterprise
                </ButtonLink>
                <ButtonLink href="/trust-center" variant="ghostDark">
                  Request a security review
                </ButtonLink>
                <ButtonLink href="/contact" variant="ghostDark">
                  Talk to sales
                </ButtonLink>
              </div>
            </div>

            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {pillars.map((p) => (
                <li key={p.title} className="rounded-xl border border-white/10 bg-white/[0.05] p-5">
                  <h3 className="font-hanken text-base font-bold text-white">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/65">{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
