import type { Metadata } from "next";
import {
  ManagedServiceProvidersClient,
  ProviderFitSection,
  ServiceModelsSection,
  ClientSeparationSection,
  DecisionRightsSection,
  IntegrationSection,
  CommercialSection,
  LifecycleSection,
  FaqSection,
  FinalCtaSection,
} from "@/components/managed-service-providers";

const description =
  "Evaluate security and assurance for your managed clients. Build a non-binding MSP scope brief, inspect client separation and delegated authority, and start a provider conversation — no partner account or tenant connection is created.";

export const metadata: Metadata = {
  title: "Managed Service Providers | Zoiko Shield",
  description,
  openGraph: {
    title: "Managed Service Providers | Zoiko Shield",
    description,
    images: ["/images/managed-service-providers/hero-msp-team-planning-board.webp"],
  },
};

export default function ManagedServiceProvidersPage() {
  return (
    <main className="w-full bg-zoiko-beige antialiased">
      <ManagedServiceProvidersClient
        afterHeroSlot={
          <>
            <ProviderFitSection />
            <ServiceModelsSection />
          </>
        }
        afterBriefSlot={
          <>
            <ClientSeparationSection />
            <DecisionRightsSection />
            <IntegrationSection />
            <CommercialSection />
            <LifecycleSection />
          </>
        }
      />
      <FaqSection />
      <FinalCtaSection />
    </main>
  );
}
