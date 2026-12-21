import type { Metadata } from 'next';
import {
  AddonsCatalogSection,
  AddonsCtaSection,
  AddonsFaqSection,
  AddonsHeroSection,
  FinancialHandoffSection,
  TrustProcurementSection,
} from '@/components/add-ons';

export const metadata: Metadata = {
  title: 'Add-ons | Zoiko Shield',
  description:
    'Explore approved optional security extensions by outcome, plan eligibility, prerequisite, data impact, deployment requirement and commercial state.',
  openGraph: {
    title: 'Add-ons | Zoiko Shield',
    description:
      'Extend your security program without hiding the dependencies. Explore plan eligibility, permissions, AI impact, and commercial scoping.',
    images: ['/images/add-ons/hero-addons-review.webp'],
  },
};

export default function PricingAddOnsPage() {
  return (
    <div className="min-h-screen w-full bg-[#F5F4EF]">
      <AddonsHeroSection />
      <AddonsCatalogSection />
      <TrustProcurementSection />
      <FinancialHandoffSection />
      <AddonsFaqSection />
      <AddonsCtaSection />
    </div>
  );
}
