"use client";

import React from "react";
import { AlignLeft, BarChart3, Coins } from "lucide-react";
import { useComparePlans } from "./ComparePlansContext";
import { ArrowLink, Container, SectionHeading } from "./shared";

const TOOLS = [
  {
    icon: BarChart3,
    title: "Estimate Your Cost",
    body: "Carry selected plans, scope assumptions, and buyer context into a live estimate.",
    cta: "Estimate cost",
    href: "/estimate-your-cost",
  },
  {
    icon: Coins,
    title: "ROI Calculator",
    body: "Selected plan carries only as a scenario label; every assumption stays editable.",
    cta: "Open calculator",
    href: "/roi-calculator",
  },
  {
    icon: AlignLeft,
    title: "Total Cost of Ownership",
    body: "Carry selected plan, operating model, and deployment assumptions into a TCO view.",
    cta: "View TCO",
    href: "/total-cost-of-ownership",
  },
];

export function PricingToolsSection() {
  const { carryQuery } = useComparePlans();

  return (
    <section aria-labelledby="pricing-tools-title" className="bg-[#F5F3EE] py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="pricing-tools-title"
          eyebrow="Pricing tools"
          title="Move comparison into financial tools"
          intro="When you move from Compare Plans to a pricing tool, your selected plans and non-sensitive context carry forward — no re-entering scope."
        />
        <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {TOOLS.map(({ icon: Icon, ...t }) => (
            <li key={t.title} className="flex flex-col rounded-2xl border border-[#E6E1D6] bg-white p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F6E1DE]">
                <Icon aria-hidden="true" className="h-5 w-5 text-[#D23C3C]" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-[#1B1B19]">{t.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#56554F]">{t.body}</p>
              <ArrowLink href={`${t.href}?${carryQuery}`} className="mt-5">
                {t.cta}
              </ArrowLink>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
