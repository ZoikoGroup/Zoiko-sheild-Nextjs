import React from "react";
import { Clock, LineChart, ReceiptText, Shield } from "lucide-react";
import { ButtonLink, Container, SectionHeading } from "./shared";

const tools = [
  {
    icon: LineChart,
    title: "ROI Calculator",
    body: "Quantify potential value using transparent, visible assumptions.",
    facts: ["Inputs & outputs shown", "Methodology link provided"],
    status: { label: "Illustrative — not a guarantee", style: "bg-[#EFE7DD] text-[#5F6B73]" },
    cta: { label: "Open ROI Calculator", href: "/roi-calculator", primary: false },
    note: "Decision-support only · not guaranteed savings",
  },
  {
    icon: ReceiptText,
    title: "Estimate Your Cost",
    body: "Create a scope-based indicative estimate or a qualified pricing request.",
    facts: ["Scope categories captured", "Estimate authority shown"],
    status: { label: "Indicative · timestamped", style: "bg-[#FBE3DF] text-[#B0322A]" },
    cta: { label: "Estimate your cost", href: "/estimate-your-cost", primary: true },
    note: "Indicative estimate · validated before quote",
  },
  {
    icon: Clock,
    title: "Total Cost of Ownership",
    body: "Compare direct and indirect cost over time against a stated baseline.",
    facts: ["Cost categories & horizon", "Assumptions & baseline source"],
    status: { label: "Illustrative model", style: "bg-[#EFE7DD] text-[#5F6B73]" },
    cta: { label: "View TCO analysis", href: "/total-cost-of-ownership", primary: false },
    note: "Model output · depends on your assumptions",
  },
];

export function PricingToolsSection() {
  return (
    <section aria-labelledby="tools-title" className="border-b border-[#EFE7DD] bg-[#F5F1EA] py-20 lg:py-24">
      <Container>
        <SectionHeading
          id="tools-title"
          index="09"
          label="Pricing tools"
          title="Validate value and cost before you talk to anyone"
          intro="Every tool shows its assumptions and whether a result is illustrative, indicative, or binding. No invented savings, no false precision."
        />

        <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {tools.map(({ icon: Icon, title, body, facts, status, cta, note }) => (
            <li key={title} className="flex flex-col overflow-hidden rounded-xl border border-[#EADFD3] bg-[#FDFBF7]">
              <div className="flex-1 p-6 pb-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FBE3DF] text-[#C2382B]">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-hanken text-xl font-bold text-[#14212B]">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#5F6B73]">{body}</p>
                <ul className="mt-5 space-y-2 text-[13px] text-[#7A858C]">
                  {facts.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <span className={`mt-4 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${status.style}`}>
                  {status.label}
                </span>
              </div>
              <div className="border-t border-[#EADFD3] p-6 pt-5 text-center">
                <ButtonLink href={cta.href} variant={cta.primary ? "primary" : "secondary"} className="w-full">
                  {cta.label}
                </ButtonLink>
                <p className="mt-3 text-xs text-[#7A858C]">{note}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#BFDDD6] bg-[#E3F1EE] px-5 py-4 text-[15px] leading-relaxed text-[#1B5E54]">
          <Shield aria-hidden="true" className="mt-1 h-4 w-4 shrink-0" />
          <p>
            If the pricing source is unavailable, tools capture your scope without inventing a number. For
            enterprise-complex scope, you&apos;ll get a structured summary and an expert route — never a fake estimate.
          </p>
        </div>
      </Container>
    </section>
  );
}
