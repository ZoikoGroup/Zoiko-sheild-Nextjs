import type { Metadata } from "next";
import {
  RoiCalculatorClient,
  HowItWorksSection,
  LimitationsSection,
  FaqSection,
  FinalCtaSection,
} from "@/components/roi-calculator";

const description =
  "Explore potential value from your security operations. Model hypothetical labor-time value, cost and payback from your own assumptions — illustrative, transparent and non-binding.";

export const metadata: Metadata = {
  title: "ROI Calculator | Zoiko Shield",
  description,
  openGraph: {
    title: "ROI Calculator | Zoiko Shield",
    description,
    images: ["/images/roi-calculator/hero-analyst-dual-monitors.webp"],
  },
};

export default function RoiCalculatorPage() {
  return (
    <main className="w-full bg-zoiko-beige antialiased">
      <RoiCalculatorClient afterHeroSlot={<HowItWorksSection />} beforeDiscussSlot={<LimitationsSection />} />
      <FaqSection />
      <FinalCtaSection />
    </main>
  );
}
