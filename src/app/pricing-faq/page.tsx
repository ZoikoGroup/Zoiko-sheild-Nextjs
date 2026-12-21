import type { Metadata } from "next";
import {
  PricingFaqExplorer,
  PricingToolsSection,
  AskQuestionSection,
  TrustMethodologySection,
  PricingFaqCta,
} from "@/components/pricing-faq";

export const metadata: Metadata = {
  title: "Pricing FAQ | Zoiko Shield",
  description:
    "How Zoiko Shield pricing works, what drives cost, the difference between an estimate and a quote, and how plans, add-ons, billing and contracts fit together.",
};

export default function PricingFaqPage() {
  return (
    <main className="w-full antialiased">
      <PricingFaqExplorer />
      <PricingToolsSection />
      <AskQuestionSection />
      <TrustMethodologySection />
      <PricingFaqCta />
    </main>
  );
}
