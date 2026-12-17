import type { Metadata } from "next";
import {
  PricingHeroSection,
  ChooseYourPathSection,
  PlansAtAGlanceSection,
  CostFactorsSection,
  PlatformFoundationsSection,
  AddOnsExpansionSection,
  EnterpriseSection,
  OrganizationTypeSection,
  PricingToolsSection,
  ValueTotalCostSection,
  HowBuyingWorksSection,
  CommercialTransparencySection,
  TrustProofSection,
  PricingFaqSection,
  GetStartedSection,
} from "@/components/pricing-overview";

export const metadata: Metadata = {
  title: "Plans & Pricing Overview | Zoiko Shield",
  description:
    "Security pricing you can understand before you talk to sales. Compare plans, see what shapes your cost, and validate value with transparent tools.",
};

export default function PricingOverviewPage() {
  return (
    <main className="w-full antialiased">
      <PricingHeroSection />
      <ChooseYourPathSection />
      <PlansAtAGlanceSection />
      <CostFactorsSection />
      <PlatformFoundationsSection />
      <AddOnsExpansionSection />
      <EnterpriseSection />
      <OrganizationTypeSection />
      <PricingToolsSection />
      <ValueTotalCostSection />
      <HowBuyingWorksSection />
      <CommercialTransparencySection />
      <TrustProofSection />
      <PricingFaqSection />
      <GetStartedSection />
    </main>
  );
}
