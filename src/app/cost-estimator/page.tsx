import type { Metadata } from "next";
import {
  CostEstimatorClient,
  ExclusionsSection,
  CostDriversSection,
  JourneysSection,
  FaqSection,
  FinalCtaSection,
} from "@/components/cost-estimator";

const description =
  "Estimate your Zoiko Shield costs. Explore the pricing factors for your planned security scope — indicative, non-binding and tax-excluded, with cost drivers shown instead of a fabricated number.";

export const metadata: Metadata = {
  title: "Cost Estimator | Zoiko Shield",
  description,
  openGraph: {
    title: "Cost Estimator | Zoiko Shield",
    description,
    images: ["/images/cost-estimator/hero-shield-calculator-cost-planning.webp"],
  },
};

export default function CostEstimatorPage() {
  return (
    <main className="w-full bg-zoiko-beige antialiased">
      <CostEstimatorClient
        middleSlot={
          <>
            <ExclusionsSection />
            <CostDriversSection />
            <JourneysSection />
          </>
        }
      />
      <FaqSection />
      <FinalCtaSection />
    </main>
  );
}
