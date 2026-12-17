import React from "react";
import { Activity, Check, CircleCheck, CircleDot, Lock, Shield, Sparkles, UserRound } from "lucide-react";
import { ArrowLink, Container, SectionHeading } from "./shared";

const items = [
  { icon: Shield, title: "Security", body: "How we protect your data and environment.", link: { label: "Trust Center", href: "/trust-center" } },
  { icon: Lock, title: "Privacy", body: "Data protection and privacy practices.", link: { label: "Privacy Notice", href: "/privacy-notice" } },
  { icon: Sparkles, title: "Responsible AI", body: "Governed AI under human authority boundaries.", link: { label: "Responsible AI", href: "/responsible-ai" } },
  { icon: Activity, title: "Reliability", body: "Operational status and uptime history.", link: { label: "System Status", href: "/system-status" } },
  {
    icon: CircleCheck,
    title: "Compliance support",
    body: "Framework mappings & evidence — not certification.",
    link: { label: "Compliance", href: "/framework-coverage" },
  },
  { icon: UserRound, title: "Support", body: "Availability is plan- and contract-specific.", link: { label: "Support", href: "/support-center" } },
  {
    icon: CircleDot,
    title: "Accessibility",
    body: "This pricing experience meets WCAG 2.2 AA.",
    link: { label: "Accessibility Statement", href: "/accessibility-statement" },
  },
];

export function TrustProofSection() {
  return (
    <section aria-labelledby="trust-title" className="border-b border-[#EFE7DD] bg-[#F5F1EA] py-20 lg:py-24">
      <Container>
        <SectionHeading
          id="trust-title"
          index="13"
          label="Trust & proof"
          title="Pricing is part of our trust architecture"
          intro="Support, reliability, and compliance capabilities are plan- and context-specific. We link to the authoritative source rather than making claims here."
        />

        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, body, link }) => (
            <li key={title} className="flex flex-col rounded-xl border border-[#EADFD3] bg-[#FDFBF7] p-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E3F1EE] text-[#1F7A6D]">
                <Icon aria-hidden="true" className="h-[18px] w-[18px]" />
              </span>
              <h3 className="mt-4 font-hanken text-base font-bold text-[#14212B]">{title}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#5F6B73]">{body}</p>
              <ArrowLink href={link.href} className="mt-auto pt-4">
                {link.label}
              </ArrowLink>
            </li>
          ))}
          <li className="flex flex-col rounded-xl border border-[#BFDDD6] bg-[#E3F1EE] p-5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#1F7A6D]">
              <Check aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={2.5} />
            </span>
            <h3 className="mt-4 font-hanken text-base font-bold text-[#14212B]">No compliance-by-purchase</h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[#4A5A5C]">
              A higher plan does not, by itself, make you compliant.
            </p>
          </li>
        </ul>
      </Container>
    </section>
  );
}
