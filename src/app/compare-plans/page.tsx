import type { Metadata } from "next";
import {
  ComparePlansProvider,
  HeroSection,
  CommercialContextSection,
  PlansSection,
  ComparisonMatrixSection,
  OperatingModelSection,
  SecurityCapabilitiesSection,
  ProcurementDepthSection,
  DeploymentDataSection,
  BuyerGuidanceSection,
  PricingToolsSection,
  ProcurementNotesSection,
  FaqSection,
  FinalCtaSection,
} from "@/components/compare-plans";

export const metadata: Metadata = {
  title: "Compare Plans | Zoiko Shield",
  description:
    "Compare Zoiko Shield paths side by side across coverage, security capabilities, assurance, integrations, deployment, support, and commercial scope — with facts resolved for your market and buyer context.",
};

export default function ComparePlansPage() {
  return (
    <main className="w-full bg-[#F5F3EE] antialiased">
      <ComparePlansProvider>
        <HeroSection />
        <CommercialContextSection />
        <PlansSection />
        <ComparisonMatrixSection />
        <OperatingModelSection />
        <SecurityCapabilitiesSection />
        <ProcurementDepthSection />
        <DeploymentDataSection />
        <BuyerGuidanceSection />
        <PricingToolsSection />
        <ProcurementNotesSection />
        <FaqSection />
        <FinalCtaSection />
      </ComparePlansProvider>
    </main>
  );
}
