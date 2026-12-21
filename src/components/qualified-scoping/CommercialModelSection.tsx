import React from "react";
import Link from "next/link";
import { Box, CreditCard, File, LineChart, ShieldCheck, User, type LucideIcon } from "lucide-react";
import { Container, SectionHeader } from "./shared";

const DRIVERS: { title: string; description: string; authority: string; icon: LucideIcon }[] = [
  {
    title: "Core platform",
    description: "Registered base scope, included services and term basis where published.",
    authority: "Plan / Commercial Registry",
    icon: CreditCard,
  },
  {
    title: "Scoped protection & usage",
    description: "Quantity basis and coverage/volume units where approved — unknown until measured.",
    authority: "Pricing Unit / Data Registry",
    icon: LineChart,
  },
  {
    title: "Capability selection",
    description: "Included, optional, dependency or custom — each with its current state.",
    authority: "Features & Plan Registry",
    icon: ShieldCheck,
  },
  {
    title: "Deployment & integration",
    description: "Architecture complexity and approved delivery model.",
    authority: "Architecture + Commercial",
    icon: Box,
  },
  {
    title: "Services & support",
    description: "One-time vs recurring service, scope, windows and responsibilities.",
    authority: "Service / Support Registry",
    icon: User,
  },
  {
    title: "Contract terms",
    description: "Effective dates, tax, renewals and exclusions — subject to the agreement and order form.",
    authority: "Approved quote / signed agreement",
    icon: File,
  },
];

const TOOLS = [
  {
    title: "How pricing works",
    description: "The pricing model and cost drivers in detail.",
    linkLabel: "Learn the model",
    href: "/how-pricing-works",
  },
  {
    title: "Estimate Your Cost",
    description: "Indicative scoping from inputs you control — not a quote.",
    linkLabel: "Estimate",
    href: "/cost-estimator",
  },
  {
    title: "Total Cost of Ownership",
    description: "Multiyear full-cost modeling, drivers kept separate.",
    linkLabel: "Model TCO",
    href: "/total-cost-of-ownership",
  },
];

export default function CommercialModelSection() {
  return (
    <section aria-labelledby="commercial-model-title" className="bg-[#F0EDE6] py-14 sm:py-16">
      <Container>
        <SectionHeader
          id="commercial-model-title"
          eyebrow="Commercial model"
          title="How the assessment is formed — not an amount"
          intro="These are the drivers a commercial assessment considers. We don't publish an exact figure or say every item is included; actual pricing and terms require approved commercial records."
        />

        <ul className="mt-8 space-y-3">
          {DRIVERS.map(({ title, description, authority, icon: Icon }) => (
            <li key={title} className="flex items-start gap-4 rounded-xl border border-[#E4DED3] bg-white p-4 sm:p-5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F0EDE6] text-[#123B4A]">
                <Icon aria-hidden="true" className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-[#14191E]">{title}</h3>
                <p className="mt-1 text-[13px] text-[#646B70]">{description}</p>
                <p className="mt-1.5 text-[11px] font-semibold text-[#2F6FA8]">Authority: {authority}</p>
              </div>
            </li>
          ))}
        </ul>

        <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {TOOLS.map((t) => (
            <li key={t.title} className="rounded-xl border border-[#E4DED3] bg-white p-5">
              <h3 className="text-[15px] font-bold text-[#14191E]">{t.title}</h3>
              <p className="mt-2 text-[13px] text-[#646B70]">{t.description}</p>
              <Link
                href={t.href}
                className="mt-3 inline-block text-[13px] font-bold text-[#D63A3A] transition-colors hover:text-[#B92F2F]"
              >
                {t.linkLabel} <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
