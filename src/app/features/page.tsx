import type { Metadata } from "next";
import {
  HeroSection,
  TaxonomySection,
  DomainsSection,
  JourneysSection,
  FeatureFinderSection,
  GovernedResponseSection,
  AiGovernanceSection,
  IntegrationsSection,
  GovernanceReportingSection,
  ConditionalSection,
  TrustSection,
  FaqSection,
  FinalCtaSection,
} from "@/components/features";

export const metadata: Metadata = {
  title: "Features | Zoiko Shield",
  description:
    "Explore Zoiko Shield capabilities across evidence, control assurance, detection and response, governed AI, integrations, administration and reporting — each with its readiness state, authority, prerequisites and limitations.",
};

export default function FeaturesPage() {
  return (
    <main className="w-full bg-[#F5F3EE] antialiased">
      <HeroSection />
      <TaxonomySection />
      <DomainsSection />
      <JourneysSection />
      <FeatureFinderSection />
      <GovernedResponseSection />
      <AiGovernanceSection />
      <IntegrationsSection />
      <GovernanceReportingSection />
      <ConditionalSection />
      <TrustSection />
      <FaqSection />
      <FinalCtaSection />
    </main>
  );
}
