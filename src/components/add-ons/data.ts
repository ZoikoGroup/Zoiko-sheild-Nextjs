export type AddonTypeFilter = 'All' | 'Software' | 'Usage' | 'Service' | 'Deployment' | 'Custom';
export type AddonEligibilityFilter =
  | 'All'
  | 'Eligible'
  | 'Prerequisite'
  | 'Plan change'
  | 'Qualification';
export type AddonCommercialFilter =
  | 'All'
  | 'Quote'
  | 'Usage-priced'
  | 'Custom'
  | 'Included';

export interface ContextState {
  currentPlan: string;
  buyerType: string;
  market: string;
  accountState: string;
}

export interface DemoAddonRecord {
  id: string;
  name: string;
  purpose: string;
  type: Exclude<AddonTypeFilter, 'All'>;
  commercial: Exclude<AddonCommercialFilter, 'All'>;
  compatiblePlans: string[];
  requiresMarketSupport: boolean;
  requiresQualification: boolean;
  prerequisite: string;
  permissionImpact: string;
  dataImpact: string;
  aiNote: string;
  deploymentRequirement: string;
}

export interface TrustProcurementCard {
  id: string;
  title: string;
  description: string;
  icon: string;
  iconBg: string;
}

export interface FinancialHandoffCard {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
}

export interface AddonFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const INITIAL_CONTEXT_STATE: ContextState = {
  currentPlan: 'Core',
  buyerType: 'Standard business',
  market: 'Supported market',
  accountState: 'Prospective',
};

export const CONTEXT_FIELDS: {
  key: keyof ContextState;
  label: string;
  options: readonly string[];
}[] = [
  {
    key: 'currentPlan',
    label: 'Current plan',
    options: ['Core', 'Growth', 'Enterprise', 'Evaluating / none'],
  },
  {
    key: 'buyerType',
    label: 'Buyer type',
    options: ['Standard business', 'Mid-market / regulated', 'Partner / MSP'],
  },
  {
    key: 'market',
    label: 'Market',
    options: ['Supported market', 'United States', 'United Kingdom', 'European Union', 'Restricted / review'],
  },
  {
    key: 'accountState',
    label: 'Account state',
    options: ['Prospective', 'Existing customer'],
  },
];

export const TYPE_FILTERS: readonly AddonTypeFilter[] = [
  'All',
  'Software',
  'Usage',
  'Service',
  'Deployment',
  'Custom',
];

export const ELIGIBILITY_FILTERS: readonly AddonEligibilityFilter[] = [
  'All',
  'Eligible',
  'Prerequisite',
  'Plan change',
  'Qualification',
];

export const COMMERCIAL_FILTERS: readonly AddonCommercialFilter[] = [
  'All',
  'Quote',
  'Usage-priced',
  'Custom',
  'Included',
];

export const DEMO_ADDON_RECORDS: DemoAddonRecord[] = [
  {
    id: 'ADDON-DEMO-01',
    name: 'Extended Telemetry Retention',
    purpose: 'Retain security audit trails and normalized event logs beyond standard base plan windows.',
    type: 'Usage',
    commercial: 'Usage-priced',
    compatiblePlans: ['Core', 'Growth', 'Enterprise'],
    requiresMarketSupport: true,
    requiresQualification: false,
    prerequisite: 'Active evidence storage bucket in a supported region.',
    permissionImpact: 'Read-only archival indexing within configured tenant storage.',
    dataImpact: 'Extends retention duration in the primary customer-selected region.',
    aiNote: 'No autonomous AI actions; indexing rules remain customer-configured.',
    deploymentRequirement: 'Tenant admin confirmation of retention window and export policy.',
  },
  {
    id: 'ADDON-DEMO-02',
    name: 'Compliance Evidence Packager',
    purpose: 'Automate structured export bundles and cross-control mappings for recurring external audits.',
    type: 'Software',
    commercial: 'Quote',
    compatiblePlans: ['Growth', 'Enterprise'],
    requiresMarketSupport: true,
    requiresQualification: false,
    prerequisite: 'Control Plane baseline configured with at least one framework mapping.',
    permissionImpact: 'Read access to control attestations and signed export bundle generation.',
    dataImpact: 'Produces immutable audit packages; does not certify your organization.',
    aiNote: 'Optional draft narrative mapping requires explicit human reviewer sign-off.',
    deploymentRequirement: 'Self-service enablement once plan compatibility is verified.',
  },
  {
    id: 'ADDON-DEMO-03',
    name: 'Dedicated Onboarding & Migration',
    purpose: 'Structured implementation assistance for identity directories, cloud accounts, and workflow routing.',
    type: 'Service',
    commercial: 'Quote',
    compatiblePlans: ['Core', 'Growth', 'Enterprise', 'Evaluating / none'],
    requiresMarketSupport: false,
    requiresQualification: false,
    prerequisite: 'Designated customer project owner and scoped connector list.',
    permissionImpact: 'Scoped temporary onboarding session with customer admin present.',
    dataImpact: 'Configuration metadata only; customer retains production credential custody.',
    aiNote: 'Human-delivered engineering service; not an AI module.',
    deploymentRequirement: 'Scheduled implementation engagement defined in statement of work.',
  },
  {
    id: 'ADDON-DEMO-04',
    name: 'Single-Tenant Region Isolation',
    purpose: 'Dedicated compute and residency boundary isolation for regulated or multi-entity workloads.',
    type: 'Deployment',
    commercial: 'Custom',
    compatiblePlans: ['Enterprise'],
    requiresMarketSupport: true,
    requiresQualification: true,
    prerequisite: 'Completed security architecture and data residency qualification.',
    permissionImpact: 'Isolated KMS key custody and customer-managed break-glass logging.',
    dataImpact: 'Enforces strict regional processing pinning with documented subprocessor list.',
    aiNote: 'AI features disabled by default unless separately approved in writing.',
    deploymentRequirement: 'Provisioned only after qualification sign-off and custom agreement.',
  },
  {
    id: 'ADDON-DEMO-05',
    name: 'Webhook & SIEM Streaming',
    purpose: 'Low-latency outbound event forwarding to customer SIEM, SOAR, or ticketing endpoints.',
    type: 'Software',
    commercial: 'Included',
    compatiblePlans: ['Growth', 'Enterprise'],
    requiresMarketSupport: false,
    requiresQualification: false,
    prerequisite: 'Authenticated TLS webhook receiver or supported connector.',
    permissionImpact: 'Outbound read-only alert forwarding configured by security admin.',
    dataImpact: 'Transfers selected alert payloads to customer-designated destination.',
    aiNote: 'Passes deterministic event fields; no autonomous write actions.',
    deploymentRequirement: 'Self-service endpoint verification.',
  },
  {
    id: 'ADDON-DEMO-06',
    name: 'Custom Integration Adapter',
    purpose: 'Bespoke connector scoping for proprietary internal systems or non-standard identity stores.',
    type: 'Custom',
    commercial: 'Custom',
    compatiblePlans: ['Core', 'Growth', 'Enterprise'],
    requiresMarketSupport: false,
    requiresQualification: true,
    prerequisite: 'Technical API specification review and security boundary sign-off.',
    permissionImpact: 'Read/write permissions defined per custom specification.',
    dataImpact: 'Reviewed case by case before any scope commitment is issued.',
    aiNote: 'No AI write authority; custom adapter permissions require explicit approval.',
    deploymentRequirement: 'Engineering feasibility review prior to commercial quoting.',
  },
];

export function resolveDemoEligibility(
  record: DemoAddonRecord,
  context: ContextState,
): Exclude<AddonEligibilityFilter, 'All'> {
  if (context.market === 'Restricted / review' || record.requiresQualification) {
    return 'Qualification';
  }
  if (!record.compatiblePlans.includes(context.currentPlan)) {
    return 'Plan change';
  }
  if (context.buyerType === 'Partner / MSP' && record.type === 'Deployment') {
    return 'Qualification';
  }
  if (context.accountState === 'Prospective' && record.type === 'Usage') {
    return 'Prerequisite';
  }
  return 'Eligible';
}

export const TRUST_PROCUREMENT_CARDS: TrustProcurementCard[] = [
  {
    id: 'permissions-data',
    title: 'Permissions & data',
    description:
      'Any new read/write/action scope or data category is disclosed before activation — no silent escalation.',
    icon: '/images/add-ons/icon-trust-permissions.svg',
    iconBg: '#E9F0F6',
  },
  {
    id: 'ai-decision-rights',
    title: 'AI & decision rights',
    description:
      'Automation extensions never grant autonomous authority without explicit decision-right controls and approvals.',
    icon: '/images/add-ons/icon-trust-ai-rights.svg',
    iconBg: '#F0EBF5',
  },
  {
    id: 'compliance-certification',
    title: 'Compliance & certification',
    description:
      'An add-on never changes your compliance status. Certification questions route to Trust / Legal, not marketing copy.',
    icon: '/images/add-ons/icon-trust-compliance.svg',
    iconBg: '#EAF3EE',
  },
];

export const FINANCIAL_HANDOFF_CARDS: FinancialHandoffCard[] = [
  {
    id: 'estimate',
    title: 'Estimate Your Cost',
    description: 'Carries your selected add-on IDs, quantities and target plan as inputs.',
    ctaLabel: 'Estimate →',
    href: '/cybersecurity-costs',
  },
  {
    id: 'tco',
    title: 'Total Cost of Ownership',
    description:
      'Keeps recurring, usage, service and deployment impacts separate across the lifecycle.',
    ctaLabel: 'Model TCO →',
    href: '/pricing',
  },
  {
    id: 'roi',
    title: 'ROI Calculator',
    description: 'Illustrative value modeling with editable, separately-disclosed assumptions.',
    ctaLabel: 'Estimate value →',
    href: '/how-pricing-works',
  },
];

export const ADDONS_FAQ_ITEMS: AddonFaqItem[] = [
  {
    id: 'permissions',
    question: 'Does an add-on change permissions?',
    answer:
      'Some add-ons introduce new read, write, or routing scopes when enabled. Any permission delta is disclosed in the registry record and requires explicit administrator approval before activation.',
  },
  {
    id: 'subprocessors',
    question: 'Does it add subprocessors or providers?',
    answer:
      'Only where explicitly documented in the add-on’s trust provenance record. Additional subprocessors or regional providers are never introduced silently.',
  },
  {
    id: 'uses-ai',
    question: 'Does it use AI?',
    answer:
      'Where an optional extension includes AI-assisted triage or drafting, it is labeled explicitly alongside its human approval requirement. No AI capability executes autonomous changes without configured decision rights.',
  },
  {
    id: 'data-location',
    question: 'Does it change data location or retention?',
    answer:
      'Data residency and retention impacts depend on the specific add-on and your target market. Storage or streaming extensions document whether records remain within your base plan’s region or require separate scoping.',
  },
  {
    id: 'write-actions',
    question: 'Does it add response or write actions?',
    answer:
      'Read-only visibility extensions remain strictly read-only. If an add-on supports outbound ticketing or remediation workflows, write capabilities stay gated behind role permissions and explicit human confirmation.',
  },
  {
    id: 'certified',
    question: 'Is it certified or compliant?',
    answer:
      'No add-on certifies your organization on its own. Current attestation coverage and scope boundaries are maintained on the Trust Center and reviewed with Legal / Trust rather than inferred from product packaging.',
  },
  {
    id: 'live-now',
    question: 'Is it live now?',
    answer:
      'Only add-ons backed by a current, approved entry in the public Add-on Registry appear as live catalog options. Pending or unapproved items remain hidden or marked under review until verified.',
  },
];
