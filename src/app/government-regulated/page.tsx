import type { Metadata } from "next";
import {
  GovernmentRegulatedClient,
  BuyerFitSection,
  OperatingPathsSection,
  EvidenceModelSection,
  EvidenceSection,
  ResidencySection,
  GovernanceSection,
  ProcurementSection,
  LifecycleSection,
  FaqSection,
  FinalCtaSection,
} from "@/components/government-regulated";

const description =
  "Evaluate security and assurance for regulated operations. Build a non-binding requirements brief, inspect evidence with its scope and limits, and start a qualified conversation — with evidence, assessment and authorization kept as separate steps.";

export const metadata: Metadata = {
  title: "Government & Regulated | Zoiko Shield",
  description,
  openGraph: {
    title: "Government & Regulated | Zoiko Shield",
    description,
    images: ["/images/government-regulated/hero-scales-of-justice.webp"],
  },
};

export default function GovernmentRegulatedPage() {
  return (
    <main className="w-full bg-zoiko-beige antialiased">
      <GovernmentRegulatedClient
        afterHeroSlot={
          <>
            <BuyerFitSection />
            <OperatingPathsSection />
          </>
        }
        afterBriefSlot={
          <>
            <EvidenceModelSection />
            <EvidenceSection />
            <ResidencySection />
            <GovernanceSection />
            <ProcurementSection />
            <LifecycleSection />
          </>
        }
      />
      <FaqSection />
      <FinalCtaSection />
    </main>
  );
}
