import React from "react";
import { COMMERCIAL_DRIVERS, PRICING_ROUTES } from "./data";
import { ArrowLink, ButtonLink, Container, RedDotList, SectionHeading } from "./shared";

export function CommercialSection() {
  return (
    <section aria-labelledby="msp-commercial-title" className="bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="msp-commercial-title"
          eyebrow="Commercial Scope"
          title="Drivers and routes — no invented MSP rate"
          intro="We separate base plan, client coverage, service model, onboarding, bill-to and partner terms. There is no MSP-specific tier, margin, commission, minimum or discount assumed — and an inquiry is not a commercial agreement."
        />

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <article className="rounded-xl border border-[#E3DCC9] bg-white p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#C8382F]">Commercial drivers</p>
            <h3 className="mt-2 text-lg font-bold text-[#1B1B19]">What shapes a provider&apos;s cost discussion</h3>
            <RedDotList items={COMMERCIAL_DRIVERS} className="mt-4" />
          </article>

          <article className="rounded-xl border border-[#E3DCC9] bg-white p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#C8382F]">Approved pricing routes</p>
            <h3 className="mt-2 text-lg font-bold text-[#1B1B19]">Use the governed tools</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#56554F]">
              Verify actual inclusion and eligibility, then model cost with approved calculators — no multi-client price
              logic is invented, and unknowns stay qualified.
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {PRICING_ROUTES.map((r) => (
                <li key={r.title} className="flex flex-col rounded-lg border border-[#E3DCC9] p-4">
                  <h4 className="text-sm font-bold text-[#1B1B19]">{r.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#56554F]">{r.body}</p>
                  <ArrowLink href={r.href} className="mt-auto self-start pt-4 text-[13px]">
                    Open<span className="sr-only"> {r.title}</span>
                  </ArrowLink>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="mt-6 flex flex-col gap-5 rounded-xl bg-[#143A4A] px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div>
            <h3 className="text-lg font-bold text-white">Looking for a partner relationship?</h3>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-white/75">
              Resale, referral or white-label is a separate, approved process — this evaluation page can&apos;t create
              an agreement, commission or program status. Your explicit intent is preserved if you choose to continue.
            </p>
          </div>
          <ButtonLink href="/partners?source=managed-service-providers" arrow className="shrink-0">
            Explore Company Partners
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
