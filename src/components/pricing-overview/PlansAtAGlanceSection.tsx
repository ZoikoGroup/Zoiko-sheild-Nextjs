import React from "react";
import { Check, ShieldAlert } from "lucide-react";
import { ButtonLink, Container, SectionHeading } from "./shared";

interface Plan {
  name: string;
  audience: string;
  summary: string;
  pricingLabel: string;
  pricingNote: string;
  highlights: string[];
  cta: { label: string; href: string };
  footnote: string;
  recommended?: string;
}

const plans: Plan[] = [
  {
    name: "Essentials",
    audience: "For small and growing teams establishing core security and assurance.",
    summary: "Stand up continuous protection and evidence with a clear path to expand as you grow.",
    pricingLabel: "Personalized pricing",
    pricingNote: "Scope-based. Get an indicative estimate in minutes.",
    highlights: ["Core security operations", "Baseline continuous assurance", "Standard integrations"],
    cta: { label: "Get estimate", href: "/estimate-your-cost" },
    footnote: "Entitlements shown are plan-defining highlights, not a full feature list.",
  },
  {
    name: "Growth",
    audience: "For scaling teams adding integrations, governance, and evidence obligations.",
    summary: "Scale coverage and reporting as your team, stack, and compliance scope grow.",
    pricingLabel: "Personalized pricing",
    pricingNote: "Priced by protected scope and capabilities.",
    highlights: ["Expanded security domains", "Advanced assurance & evidence", "Governance & reporting controls"],
    cta: { label: "Get estimate", href: "/estimate-your-cost" },
    footnote: "Recommendation reflects typical mid-market scope — validate fit for your environment.",
    recommended: "Recommended for mid-market",
  },
  {
    name: "Scale",
    audience: "For larger organizations with complex integrations and higher assurance needs.",
    summary: "Operate at scale with deeper governance, broader coverage, and richer evidence.",
    pricingLabel: "Personalized pricing",
    pricingNote: "Scope- and usage-informed where applicable.",
    highlights: ["Full platform domains", "Advanced governance & roles", "Priority support options"],
    cta: { label: "Get estimate", href: "/estimate-your-cost" },
    footnote: "Support and service levels are entitlement-specific.",
  },
  {
    name: "Enterprise",
    audience: "For complex scale, procurement, and custom governance or service scope.",
    summary: "A tailored commercial and technical scope built around your environment and requirements.",
    pricingLabel: "Custom scope",
    pricingNote: "Term, volume, support, and services defined with you.",
    highlights: ["Custom scope & terms", "Procurement & security review", "Named service & support models"],
    cta: { label: "Explore Enterprise", href: "/pricing/enterprise" },
    footnote: "What makes it custom is explained on the Enterprise page — not undisclosed pricing.",
  },
];

const comparisonTopics = [
  "Security coverage",
  "Assurance",
  "Integrations",
  "Reporting",
  "Governance",
  "Support",
  "Customization",
];

export function PlansAtAGlanceSection() {
  return (
    <section aria-labelledby="plans-glance-title" className="bg-[#F5F1EA] py-20 lg:py-24">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="plans-glance-title"
            index="03"
            label="Plans at a glance"
            title="A summary to help you choose where to look next"
            intro="This is a summary layer — enough signal to decide whether to open the full comparison. Plan names, prices, included units, and entitlements render from the Pricing & Entitlement Registry."
          />
          <p className="flex shrink-0 items-center gap-2 text-xs font-medium text-[#1F7A6D]">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#1F7A6D]" />
            Rendered from Pricing Registry · v-current
          </p>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan) => {
            const featured = Boolean(plan.recommended);
            return (
              <li
                key={plan.name}
                className={`relative flex flex-col rounded-xl bg-[#FDFBF7] p-6 ${
                  featured
                    ? "border border-[#D63F2D] shadow-[0_18px_40px_-18px_rgba(214,63,45,0.45)]"
                    : "border border-[#EADFD3]"
                }`}
              >
                {plan.recommended && (
                  <span className="absolute -top-3 left-6 rounded-full border border-[#F0C2BB] bg-[#FBE7E4] px-3 py-0.5 text-xs font-semibold text-[#B0322A]">
                    {plan.recommended}
                  </span>
                )}
                <h3 className="font-hanken text-2xl font-bold text-[#14212B]">{plan.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5F6B73]">{plan.audience}</p>
                <hr className="my-5 border-[#EADFD3]" />
                <p className="text-[15px] leading-relaxed text-[#14212B]">{plan.summary}</p>

                <p className="mt-5 font-hanken text-base font-bold text-[#14212B]">{plan.pricingLabel}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-[#5F6B73]">{plan.pricingNote}</p>

                <ul className="mt-5 space-y-2.5">
                  {plan.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-[#14212B]">
                      <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#1F7A6D]" strokeWidth={2.5} />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  <ButtonLink
                    href={plan.cta.href}
                    variant={featured ? "primary" : "secondary"}
                    className="w-full"
                  >
                    {plan.cta.label}
                  </ButtonLink>
                  <p className="mt-3 text-xs leading-relaxed text-[#7A858C]">{plan.footnote}</p>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#EBC9C4] bg-[#F8E4E2] px-5 py-4 text-sm leading-relaxed text-[#8A2A22]">
          <ShieldAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            <strong className="font-semibold">No fabricated prices.</strong> Where a public, authoritative price exists
            in the registry, this page shows the amount with its unit, cadence, currency, and tax/term context. Where
            pricing is personalized, you&apos;ll see an estimate route instead of a placeholder number.
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-6 rounded-2xl bg-[#14212B] px-7 py-7 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="font-hanken text-xl font-bold text-white sm:text-2xl">
              Need the details? Compare every plan side by side.
            </h3>
            <p className="mt-1.5 text-sm text-white/65">The full feature matrix lives on Compare Plans. Here&apos;s what it covers:</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {comparisonTopics.map((t) => (
                <li key={t} className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/85">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <ButtonLink href="/compare-plans" arrow className="shrink-0">
            Compare plans
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
