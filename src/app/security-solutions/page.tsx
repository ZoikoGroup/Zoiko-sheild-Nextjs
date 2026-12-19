import type { Metadata } from 'next';
import {
  CostClaritySection,
  FitMaturitySection,
  GrowthLifecycleSection,
  IntegrationsGovernanceSection,
  OutcomePathwaysSection,
  PlanSelectionSection,
  SecuritySolutionsHero,
  SolutionsCtaSection,
  SolutionsFaqSection,
  TrustStripSection,
  TrustSupportSection,
} from '@/components/security-solutions';

export const metadata: Metadata = {
  title: 'Security Solutions — SMB & Growth | Zoiko Shield',
  description:
    'Explore security planning, operating considerations, and plan options for small and growing businesses. Confirm availability and included scope before committing.',
  openGraph: {
    title: 'Security Solutions — SMB & Growth | Zoiko Shield',
    description:
      'Security planning for small and growing businesses. Guidance only — confirm verified plan inclusions, integrations, and cost drivers.',
    images: ['/images/security-solutions/hero-smb-team.webp'],
  },
};

export default function SecuritySolutionsPage() {
  return (
    <div className="min-h-screen w-full bg-[#F5F4EF]">
      <SecuritySolutionsHero />
      <TrustStripSection />
      <FitMaturitySection />
      <OutcomePathwaysSection />
      <PlanSelectionSection />
      <IntegrationsGovernanceSection />
      <CostClaritySection />
      <TrustSupportSection />
      <GrowthLifecycleSection />
      <SolutionsFaqSection />
      <SolutionsCtaSection />
    </div>
  );
}
