import type { Metadata } from "next";
import {
  OptionalSecurityHero,
  OptionalSecurityClient,
  ObjectTypesSection,
  PermissionsImpactSection,
  ActivationProvisioningSection,
  CombinationBoundariesSection,
  CustomerExpansionSection,
  PricingToolsSection,
  TrustProcurementSection,
  AddonFaqSection,
  ExtensionsCtaSection,
} from "@/components/optional-security";

export const metadata: Metadata = {
  title: "Optional Security & Assurance Extensions | Zoiko Shield",
  description:
    "Explore approved optional extensions by outcome, plan eligibility, prerequisite, data impact, deployment requirement and commercial state.",
  openGraph: {
    title: "Optional Security & Assurance Extensions | Zoiko Shield",
    description:
      "Explore approved optional extensions by outcome, plan eligibility, prerequisite, data impact, deployment requirement and commercial state.",
    images: ["/images/optional-security/hero-extensions-visual.webp"],
  },
};

export default function OptionalSecurityPage() {
  return (
    <div className="min-h-screen w-full bg-[#F0EDE6]">
      {/* 1. Optional Extensions Hero Section */}
      <OptionalSecurityHero />

      {/* 2–5. Context Resolver, Object Types, Add-on Finder & Compatibility Checker */}
      <OptionalSecurityClient objectTypesSlot={<ObjectTypesSection />} />

      {/* 6. Permissions & Data Impact Section */}
      <PermissionsImpactSection />

      {/* 7. Activation & Provisioning Stepper Section */}
      <ActivationProvisioningSection />

      {/* 8. Combination & Boundaries Section */}
      <CombinationBoundariesSection />

      {/* 9. Existing Customer Expansion Section */}
      <CustomerExpansionSection />

      {/* 10. Pricing Tools Section */}
      <PricingToolsSection />

      {/* 11. Trust & Procurement Routing Section */}
      <TrustProcurementSection />

      {/* 12. Add-on FAQ Section */}
      <AddonFaqSection />

      {/* 13. Bottom CTA Conversion Section */}
      <ExtensionsCtaSection />
    </div>
  );
}
