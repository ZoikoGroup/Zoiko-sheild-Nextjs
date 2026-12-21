import type { Metadata } from "next";
import {
  QualifiedScopingHero,
  FitCheckSection,
  QualifiedScopingClient,
  OutcomesSection,
  AuthorityBoundarySection,
  DecisionRightsSection,
  CommercialModelSection,
  EvaluationJourneySection,
  ExistingCustomersSection,
  TrustProcurementSection,
  FaqSection,
  QualifiedScopingCta,
} from "@/components/qualified-scoping";

const DESCRIPTION =
  "Build a credible, non-binding enterprise scope in bands, see what needs validation, and start a qualified conversation with the right owner.";

export const metadata: Metadata = {
  title: "Qualified Scoping — Enterprise | Zoiko Shield",
  description: DESCRIPTION,
  openGraph: {
    title: "Qualified Scoping — Enterprise | Zoiko Shield",
    description: DESCRIPTION,
    images: ["/images/qualified-scoping/hero-team-scoping-session.webp"],
  },
};

export default function QualifiedScopingPage() {
  return (
    <main className="w-full antialiased">
      <QualifiedScopingHero />
      <FitCheckSection />
      <QualifiedScopingClient>
        <OutcomesSection />
        <AuthorityBoundarySection />
        <DecisionRightsSection />
        <CommercialModelSection />
        <EvaluationJourneySection />
        <ExistingCustomersSection />
        <TrustProcurementSection />
      </QualifiedScopingClient>
      <FaqSection />
      <QualifiedScopingCta />
    </main>
  );
}
