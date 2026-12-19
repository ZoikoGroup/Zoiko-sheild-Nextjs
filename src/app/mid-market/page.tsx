import type { Metadata } from "next";
import {
  MidMarketClient,
  GrowthFitSection,
  PrioritiesSection,
  TransitionSection,
  GovernanceSection,
  CommercialSection,
  RoadmapSection,
  ExistingCustomersSection,
  FaqSection,
  FinalCtaSection,
} from "@/components/mid-market";

const description =
  "Security for organizations entering their next stage of growth. Build a non-binding scope brief, evaluate coexistence and operating paths, and compare the plans approved for your context — with nothing committed until you choose.";

export const metadata: Metadata = {
  title: "Mid-Market | Zoiko Shield",
  description,
  openGraph: {
    title: "Mid-Market | Zoiko Shield",
    description,
    images: ["/images/mid-market/hero-growing-team-conference-room.webp"],
  },
};

export default function MidMarketPage() {
  return (
    <main className="w-full bg-zoiko-beige antialiased">
      <MidMarketClient
        afterHeroSlot={
          <>
            <GrowthFitSection />
            <PrioritiesSection />
          </>
        }
        afterBriefSlot={
          <>
            <TransitionSection />
            <GovernanceSection />
            <CommercialSection />
            <RoadmapSection />
            <ExistingCustomersSection />
          </>
        }
      />
      <FaqSection />
      <FinalCtaSection />
    </main>
  );
}
