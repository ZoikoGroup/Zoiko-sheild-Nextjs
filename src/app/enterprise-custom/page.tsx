import type { Metadata } from "next";
import {
  EnterpriseCustomClient,
  FitCheckSection,
  EvaluateProgramSection,
  ArchitectureAuthoritySection,
  DecisionRightsSection,
  CommercialModelSection,
  TrustProcurementSection,
  EvaluationLifecycleSection,
  ExistingCustomersSection,
  EnterpriseFaqSection,
  EnterpriseCtaSection,
} from "@/components/enterprise-custom";

export const metadata: Metadata = {
  title: "Enterprise — Custom Requirements | Zoiko Shield",
  description:
    "Shape an enterprise security program around your requirements. Build a non-binding scope brief, review authority boundaries, and start a qualified conversation.",
  openGraph: {
    title: "Enterprise — Custom Requirements | Zoiko Shield",
    description:
      "Shape an enterprise security program around your requirements. Build a non-binding scope brief, review authority boundaries, and start a qualified conversation.",
    images: ["/images/enterprise-custom/hero-enterprise-towers.webp"],
  },
};

export default function EnterpriseCustomPage() {
  return (
    <div className="min-h-screen w-full bg-[#F0EDE6]">
      {/* 1–11. Hero, Fit Check, Evaluate Program, Scope Brief, Governance & Inquiry */}
      <EnterpriseCustomClient
        fitAndEvaluateSlot={
          <>
            <FitCheckSection />
            <EvaluateProgramSection />
          </>
        }
        middleGovernanceSlot={
          <>
            <ArchitectureAuthoritySection />
            <DecisionRightsSection />
            <CommercialModelSection />
            <TrustProcurementSection />
            <EvaluationLifecycleSection />
            <ExistingCustomersSection />
          </>
        }
      />

      {/* 12. Enterprise FAQ */}
      <EnterpriseFaqSection />

      {/* 13. Bottom CTA */}
      <EnterpriseCtaSection />
    </div>
  );
}
