import React from "react";
import { FileText, ListChecks, Shield, ShieldCheck, Spline, Sun } from "lucide-react";
import { ButtonLink, Container, SectionHeading } from "./shared";

const foundations = [
  {
    icon: Shield,
    title: "Security operations",
    body: "Threat, detection, and investigation capabilities as validated by the product registry.",
  },
  {
    icon: ListChecks,
    title: "Continuous assurance",
    body: "Control monitoring, evidence operations, and assessment workflows where supported.",
  },
  {
    icon: Sun,
    title: "Governed AI",
    body: "AI-assisted correlation under documented human authority boundaries where supported.",
  },
  {
    icon: FileText,
    title: "Evidence & reporting",
    body: "Traceable evidence, reporting, and auditor or leadership outputs where supported.",
  },
  {
    icon: Spline,
    title: "Integrations",
    body: "Connect to your existing security, cloud, and identity stack — actual connectors and limits are registry-driven.",
  },
  {
    icon: ShieldCheck,
    title: "Trust & governance",
    body: "Security, privacy, responsible AI, support, and operational trust — linked, not claimed.",
  },
];

export function PlatformFoundationsSection() {
  return (
    <section aria-labelledby="foundations-title" className="border-b border-[#EFE7DD] bg-[#F5F1EA] py-20 lg:py-24">
      <Container>
        <SectionHeading
          id="foundations-title"
          index="05"
          label="Platform foundations"
          title="Capabilities available across Zoiko Shield"
          intro="What Zoiko Shield fundamentally is. Specific availability, connectors, and limits are plan- and registry-driven — this is foundation, not a promise that every capability is in every plan."
        />

        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {foundations.map(({ icon: Icon, title, body }) => (
            <li key={title} className="rounded-xl border border-[#EADFD3] bg-[#FDFBF7] p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FBE3DF] text-[#C2382B]">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-hanken text-lg font-bold text-[#14212B]">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#5F6B73]">{body}</p>
            </li>
          ))}
        </ul>

        <ButtonLink href="/pricing-features" variant="secondary" arrow className="mt-8">
          Explore all features
        </ButtonLink>
      </Container>
    </section>
  );
}
