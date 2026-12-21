import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, SectionHeader } from "./shared";

const TOOLS = [
  {
    title: "ROI Calculator",
    body: "Models benefits versus costs from your editable assumptions — not a savings guarantee.",
    cta: "Model value",
    href: "/roi-calculator",
  },
  {
    title: "Estimate Your Cost",
    body: "Scopes an indicative cost from your inputs — not a binding quote.",
    cta: "Estimate",
    href: "/cost-estimator",
  },
  {
    title: "Total Cost of Ownership",
    body: "Models multiyear full costs, including recurring, usage, service and deployment.",
    cta: "Model TCO",
    href: "/total-cost-of-ownership",
  },
];

export default function PricingToolsSection() {
  return (
    <section
      id="pricing-tools"
      aria-labelledby="pricing-tools-title"
      className="scroll-mt-20 bg-[#F7F5F0] py-14 sm:py-16"
    >
      <Container>
        <SectionHeader
          id="pricing-tools-title"
          eyebrow="Pricing tools"
          title="Three tools, three different jobs"
          intro="Keep them distinct: ROI models value, Estimate scopes indicative cost, TCO models multiyear full cost. None is a binding quote."
        />

        <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {TOOLS.map((tool) => (
            <li key={tool.title}>
              <Link
                href={tool.href}
                className="group flex h-full flex-col rounded-xl border border-[#E4DED3] bg-white p-5 transition-all hover:border-[#D63A3A]/40 hover:shadow-[0_8px_24px_rgba(20,25,30,0.06)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D63A3A]"
              >
                <h3 className="text-[15px] font-bold text-[#14191E]">{tool.title}</h3>
                <p className="mt-2 flex-1 text-[13px] leading-relaxed text-[#646B70]">{tool.body}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-[#D63A3A]">
                  {tool.cta}
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
