import type { Metadata } from "next";
import {
  CostsHeroSection,
  PricingTrustStripSection,
  CybersecurityCostsClient,
  MethodologySection,
  CostsFaqSection,
  CostsCtaSection,
} from "@/components/cybersecurity-costs";

export const metadata: Metadata = {
  title: "Estimate Your Cost | Zoiko Shield",
  description:
    "Explore the choices that influence Zoiko Shield cost, see what requires a custom quote, and prepare a clearer purchasing conversation.",
  openGraph: {
    title: "Estimate Your Cost | Zoiko Shield",
    description:
      "Explore the choices that influence Zoiko Shield cost, see what requires a custom quote, and prepare a clearer purchasing conversation.",
    images: ["/images/cybersecurity-costs/hero-procurement-discussion.webp"],
  },
};

export default function CybersecurityCostsPage() {
  return (
    <div className="min-h-screen w-full bg-[#F0EDE6]">
      {/* Hero Section */}
      <CostsHeroSection />

      {/* Dark Pricing Trust Strip */}
      <PricingTrustStripSection />

      {/* Interactive Scope & Cost Builder (Sections 03–13) */}
      <CybersecurityCostsClient methodologySlot={<MethodologySection />} />

      {/* Section 14: Cost Questions FAQ */}
      <CostsFaqSection />

      {/* Bottom CTA Banner */}
      <CostsCtaSection />
    </div>
  );
}
