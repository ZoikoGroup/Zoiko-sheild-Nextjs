import type { Metadata } from "next";
import {
  TotalCostOfOwnershipClient,
  CoversSection,
  MethodologySection,
  RelatedToolsSection,
  FaqSection,
  FinalCtaSection,
} from "@/components/total-cost-of-ownership";

const description =
  "Understand the total cost of ownership of your security program. Compare implementation, subscription, staffing and operating costs across multiple years with transparent, editable assumptions — decision support, not a quote.";

export const metadata: Metadata = {
  title: "Total Cost of Ownership | Zoiko Shield",
  description,
  openGraph: {
    title: "Total Cost of Ownership | Zoiko Shield",
    description,
    images: ["/images/total-cost-of-ownership/hero-finance-leader-portrait.webp"],
  },
};

export default function TotalCostOfOwnershipPage() {
  return (
    <main className="w-full bg-zoiko-beige antialiased">
      <TotalCostOfOwnershipClient
        afterHeroSlot={<CoversSection />}
        beforeDiscussSlot={
          <>
            <MethodologySection />
            <RelatedToolsSection />
          </>
        }
      />
      <FaqSection />
      <FinalCtaSection />
    </main>
  );
}
