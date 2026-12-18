export interface TrustStripItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface FitSelectorGroup {
  key: keyof FitSelection;
  label: string;
  hint: string;
  options: readonly string[];
}

export interface FitSelection {
  buyerStatus: string | null;
  organizationBand: string | null;
  primaryGoal: string | null;
  currentCapacity: string | null;
  market: string | null;
}

export interface BadgeStyle {
  label: string;
  bg: string;
  text: string;
}

export interface OutcomePathway {
  id: string;
  title: string;
  description: string;
  icon: string;
  iconBg: string;
  badge: BadgeStyle;
  href: string;
}

export interface DecisionGroupCard {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  ctaLabel: string;
  ctaHref: string;
  featured?: boolean;
}

export interface CapabilityLabelItem {
  id: string;
  badge: BadgeStyle;
  title: string;
  description: string;
}

export interface ReadinessStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface IntegrationConnector {
  id: string;
  title: string;
  description: string;
  meta: string;
  icon: string;
  iconBg: string;
  badge: BadgeStyle;
}

export interface CostDriverItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface TrustProvenanceRow {
  label: string;
  value: string;
}

export interface TrustSupportCard {
  id: string;
  title: string;
  description: string;
  icon: string;
  rows: TrustProvenanceRow[];
}

export interface GrowthLifecycleItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  iconBg: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const TRUST_STRIP_ITEMS: TrustStripItem[] = [
  {
    id: 'verified',
    title: 'Verified, not assumed',
    description: 'Plan inclusions and capabilities are confirmed in the registry, never implied by size.',
    icon: '/images/security-solutions/icon-trust-verified.svg',
  },
  {
    id: 'no-gate',
    title: 'No premature lead gate',
    description: 'Explore, compare and read everything first. A form only appears if you choose a contact path.',
    icon: '/images/security-solutions/icon-trust-no-gate.svg',
  },
  {
    id: 'unknown',
    title: 'Unknown stays unknown',
    description: "Where availability or a rate isn't confirmed, we show a review path — never a guess.",
    icon: '/images/security-solutions/icon-trust-unknown.svg',
  },
  {
    id: 'control',
    title: 'You stay in control',
    description: 'AI suggestions are never authorization. Any real action needs your people and permissions.',
    icon: '/images/security-solutions/icon-trust-control.svg',
  },
];

export const FIT_SELECTOR_GROUPS: FitSelectorGroup[] = [
  {
    key: 'buyerStatus',
    label: 'Buyer status',
    hint: '· optional',
    options: ['New to Zoiko Shield', 'Existing customer', 'Partner / MSP', 'Not sure'],
  },
  {
    key: 'organizationBand',
    label: 'Organization band',
    hint: '· optional · no plan is inferred from this',
    options: ['Under 50 people', '50–250 people', '250–1,000 people', 'Not sure'],
  },
  {
    key: 'primaryGoal',
    label: 'Primary goal',
    hint: '· optional',
    options: [
      'Visibility & monitoring',
      'Compliance readiness',
      'Detection & response',
      'Evidence & audit',
      'Not sure',
    ],
  },
  {
    key: 'currentCapacity',
    label: 'Current capacity',
    hint: '· a preference, not a service entitlement',
    options: ["We'll self-manage", "We'd like assistance", 'Not sure'],
  },
  {
    key: 'market',
    label: 'Market',
    hint: '· a requested market is not a guarantee of availability',
    options: ['United States', 'United Kingdom', 'European Union', 'Australia', 'India', 'Other / not sure'],
  },
];

export const INITIAL_FIT_SELECTION: FitSelection = {
  buyerStatus: null,
  organizationBand: null,
  primaryGoal: null,
  currentCapacity: null,
  market: null,
};

export function getGuidanceRecommendation(selection: FitSelection): {
  summary: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
} {
  const anySelected = Object.values(selection).some((v) => v !== null);

  if (!anySelected) {
    return {
      summary:
        'Browse the outcome areas and Compare Plans freely. Answer a question or two for a more tailored suggestion — no plan is assigned and no price is shown.',
      primaryHref: '/compare-plans',
      primaryLabel: 'Compare Plans',
      secondaryHref: '#outcome-pathways',
      secondaryLabel: 'Explore outcomes',
    };
  }

  if (selection.buyerStatus === 'Existing customer') {
    return {
      summary:
        'Existing customer changes follow your current agreement and authenticated account scope. Sign in to review entitled expansion, renewal, or scope-adjustment paths.',
      primaryHref: '/sign-in',
      primaryLabel: 'Sign in to account',
      secondaryHref: '/compare-plans',
      secondaryLabel: 'Compare Plans',
    };
  }

  if (selection.buyerStatus === 'Partner / MSP') {
    return {
      summary:
        'Partner and MSP scoping is evaluated against partner program terms and multi-tenant boundaries. Review verified plan structures or discuss multi-org requirements directly.',
      primaryHref: '/partners',
      primaryLabel: 'Partner pathways',
      secondaryHref: '/compare-plans',
      secondaryLabel: 'Compare Plans',
    };
  }

  if (selection.organizationBand === '250–1,000 people') {
    return {
      summary:
        'Organizations at this scale often combine registry-confirmed plans with custom governance, residency, or procurement review. Compare verified plans or inspect custom scope options.',
      primaryHref: '/compare-plans',
      primaryLabel: 'Compare Plans',
      secondaryHref: '/enterprise-custom',
      secondaryLabel: 'Mid-Market / Enterprise',
    };
  }

  const parts: string[] = [];
  if (selection.primaryGoal && selection.primaryGoal !== 'Not sure') {
    parts.push(`Start with ${selection.primaryGoal.toLowerCase()} capability details and confirm plan inclusions on Compare Plans.`);
  } else {
    parts.push('Review the core outcome pathways and inspect confirmed plan inclusions side by side on Compare Plans.');
  }

  if (selection.currentCapacity === "We'd like assistance") {
    parts.push('Optional onboarding or managed assistance follows plan availability and separate agreement scope.');
  }

  if (selection.market && selection.market !== 'Other / not sure') {
    parts.push(`Confirm ${selection.market} availability and regional processing boundaries before deciding.`);
  }

  return {
    summary: `${parts.join(' ')} No plan or price is assigned here.`,
    primaryHref: '/compare-plans',
    primaryLabel: 'Compare Plans',
    secondaryHref: '#outcome-pathways',
    secondaryLabel: 'Explore outcomes',
  };
}

export const OUTCOME_PATHWAYS: OutcomePathway[] = [
  {
    id: 'visibility',
    title: 'Visibility & monitoring',
    description: 'Understand what you have and watch for change across your connected systems.',
    icon: '/images/security-solutions/icon-outcome-visibility.svg',
    iconBg: '#E9F0F6',
    badge: { label: 'Verified area', bg: '#EAF3EE', text: '#2F7D5B' },
    href: '/platform-overview',
  },
  {
    id: 'governance',
    title: 'Governance & compliance',
    description: 'Support selected compliance processes. Features may help; no certification is implied.',
    icon: '/images/security-solutions/icon-outcome-governance.svg',
    iconBg: '#E9F0F6',
    badge: { label: 'Conditional', bg: '#E9F0F6', text: '#2F6690' },
    href: '/compliance-control-plane',
  },
  {
    id: 'detection',
    title: 'Detection & response',
    description: 'Spot and act on issues, with human authority over any operational action.',
    icon: '/images/security-solutions/icon-outcome-detection.svg',
    iconBg: '#F8EBEA',
    badge: { label: 'Verified area', bg: '#EAF3EE', text: '#2F7D5B' },
    href: '/detection-and-response',
  },
  {
    id: 'evidence',
    title: 'Evidence & audit',
    description: 'Keep a tamper-evident record ready for audits and reviews as you grow.',
    icon: '/images/security-solutions/icon-outcome-evidence.svg',
    iconBg: '#EAF3EE',
    badge: { label: 'Verified area', bg: '#EAF3EE', text: '#2F7D5B' },
    href: '/evidence-ledger-verification',
  },
];

export const DECISION_GROUPS: DecisionGroupCard[] = [
  {
    id: 'getting-started',
    eyebrow: 'Getting started',
    title: 'Lean team, first controls',
    description: 'Little or no dedicated security staff; want core visibility and evidence.',
    bullets: [
      'Start with core evidence & visibility',
      'Low operating effort to begin',
      'Room to add capabilities later',
    ],
    ctaLabel: 'Compare Plans',
    ctaHref: '/compare-plans',
    featured: false,
  },
  {
    id: 'growing',
    eyebrow: 'Growing',
    title: 'Scaling team & systems',
    description: 'Adding people, tools and data sources; need detection and compliance support.',
    bullets: [
      'Broader coverage & integrations',
      'Detection & response options',
      'Optional assistance & services',
    ],
    ctaLabel: 'Compare Plans',
    ctaHref: '/compare-plans',
    featured: true,
  },
  {
    id: 'beyond-smb',
    eyebrow: 'Beyond SMB',
    title: 'Complex or regulated',
    description: 'Multi-site, strict regulatory needs, or custom deployment and scoping.',
    bullets: [
      'Tailored qualification',
      'Residency & security review',
      'Mid-Market or Enterprise route',
    ],
    ctaLabel: 'Mid-Market / Enterprise',
    ctaHref: '/enterprise-custom',
    featured: false,
  },
];

export const CAPABILITY_LABELS: CapabilityLabelItem[] = [
  {
    id: 'verified',
    badge: { label: 'Verified', bg: '#EAF3EE', text: '#2F7D5B' },
    title: 'Verified included',
    description: 'Plan, scope, prerequisites, version and date all confirmed.',
  },
  {
    id: 'conditional',
    badge: { label: 'Conditional', bg: '#E9F0F6', text: '#2F6690' },
    title: 'Conditional',
    description: 'Available under stated conditions; see the authoritative detail.',
  },
  {
    id: 'optional',
    badge: { label: 'Optional', bg: '#F0EBF5', text: '#6B4E8F' },
    title: 'Optional add-on',
    description: 'Separate dependency and pricing authority; labeled optional.',
  },
  {
    id: 'requested',
    badge: { label: 'Requested', bg: '#F8F1DF', text: '#7A5600' },
    title: 'Requested',
    description: 'We capture the need — but make no availability claim.',
  },
  {
    id: 'unknown',
    badge: { label: 'Unknown', bg: '#EDEAE4', text: '#5C6670' },
    title: 'Unknown / under review',
    description: 'Positive claim suppressed; a review path is shown instead.',
  },
];

export const READINESS_STEPS: ReadinessStep[] = [
  {
    stepNumber: 1,
    title: 'Identify needs',
    description: 'Clarify the outcomes that matter most now — visibility, compliance, response or evidence.',
  },
  {
    stepNumber: 2,
    title: 'Review prerequisites',
    description: 'Check the systems, access and effort a plan assumes, so there are no surprises.',
  },
  {
    stepNumber: 3,
    title: 'Compare verified options',
    description: 'Use Compare Plans to see confirmed inclusions and prerequisites side by side.',
  },
  {
    stepNumber: 4,
    title: 'Choose a path',
    description: "Pick an evaluation or contact route — or revisit later. There's no pressure to decide now.",
  },
];

export const INTEGRATION_CONNECTORS: IntegrationConnector[] = [
  {
    id: 'identity',
    title: 'Identity & access',
    description: 'Read directory and access signals. Scope and permissions confirmed per record.',
    meta: 'Mode: read · Direction: inbound · Human approval required',
    icon: '/images/security-solutions/icon-integration-identity.svg',
    iconBg: '#E9F0F6',
    badge: { label: 'Registry-gated', bg: '#E9F0F6', text: '#2F6690' },
  },
  {
    id: 'cloud',
    title: 'Cloud & infrastructure',
    description: 'Posture and configuration signals from supported providers.',
    meta: 'Mode: read · Direction: inbound · Prerequisites apply',
    icon: '/images/security-solutions/icon-integration-cloud.svg',
    iconBg: '#EAF3EE',
    badge: { label: 'Registry-gated', bg: '#E9F0F6', text: '#2F6690' },
  },
  {
    id: 'ticketing',
    title: 'Ticketing & workflow',
    description: 'Route findings into your existing tools where a connector is available.',
    meta: 'Mode: read/write · Direction: bidirectional · Permissions required',
    icon: '/images/security-solutions/icon-integration-ticketing.svg',
    iconBg: '#F0EBF5',
    badge: { label: 'Optional', bg: '#F0EBF5', text: '#6B4E8F' },
  },
  {
    id: 'custom',
    title: 'Custom / other',
    description: 'Non-standard connections are scoped and confirmed before any claim.',
    meta: 'Status: unknown until reviewed',
    icon: '/images/security-solutions/icon-integration-custom.svg',
    iconBg: '#EDEAE4',
    badge: { label: 'Review required', bg: '#EDEAE4', text: '#5C6670' },
  },
];

export const COST_DRIVERS: CostDriverItem[] = [
  {
    id: 'subscription',
    title: 'Recurring subscription',
    description: 'The core plan, usually per seat or per unit of coverage you choose.',
    icon: '/images/security-solutions/icon-cost-subscription.svg',
  },
  {
    id: 'metered',
    title: 'Metered usage',
    description: 'Consumption-based elements that vary with how much you process or store.',
    icon: '/images/security-solutions/icon-cost-metered.svg',
  },
  {
    id: 'addons',
    title: 'Add-ons',
    description: 'Optional capabilities with their own dependencies and pricing authority.',
    icon: '/images/security-solutions/icon-cost-addons.svg',
  },
  {
    id: 'onboarding',
    title: 'Onboarding & services',
    description: 'One-time implementation, migration or training where you choose them.',
    icon: '/images/security-solutions/icon-cost-onboarding.svg',
  },
  {
    id: 'effort',
    title: 'Internal operating effort',
    description: "Your team's time to run it — a real cost, even when it isn't invoiced.",
    icon: '/images/security-solutions/icon-cost-effort.svg',
  },
  {
    id: 'scope',
    title: 'Future scope changes',
    description: 'Growth, expansion or reduction later — modeled, not assumed today.',
    icon: '/images/security-solutions/icon-cost-scope.svg',
  },
];

export const TRUST_SUPPORT_CARDS: TrustSupportCard[] = [
  {
    id: 'posture',
    title: 'Security posture',
    description: 'Our own controls and attestations, shown only when current and approved.',
    icon: '/images/security-solutions/icon-support-posture.svg',
    rows: [
      { label: 'Owner', value: 'Trust team' },
      { label: 'Scope', value: 'Platform' },
      { label: 'Reviewed', value: 'Pending approval' },
      { label: 'Access', value: 'On request · gated' },
    ],
  },
  {
    id: 'compliance',
    title: 'Compliance support',
    description: 'How features may support your processes — never a certification of your org.',
    icon: '/images/security-solutions/icon-support-compliance.svg',
    rows: [
      { label: 'Owner', value: 'Compliance' },
      { label: 'Scope', value: 'Process support' },
      { label: 'Reviewed', value: 'Pending approval' },
      { label: 'Limitation', value: 'No guaranteed outcome' },
    ],
  },
  {
    id: 'boundaries',
    title: 'Support boundaries',
    description: 'Support scope and service windows are set by your plan and agreement.',
    icon: '/images/security-solutions/icon-support-boundaries.svg',
    rows: [
      { label: 'Owner', value: 'Support' },
      { label: 'Scope', value: 'Per plan' },
      { label: 'Reviewed', value: 'Pending approval' },
      { label: 'Limitation', value: 'No assumed 24/7 / SLA' },
    ],
  },
];

export const GROWTH_LIFECYCLE_CARDS: GrowthLifecycleItem[] = [
  {
    id: 'expand',
    title: 'Expand',
    description: 'Add seats, coverage or capabilities as incremental scope, subject to eligibility.',
    icon: '/images/security-solutions/icon-lifecycle-expand.svg',
    iconBg: '#EAF3EE',
  },
  {
    id: 'renew',
    title: 'Renew',
    description: 'Prepare for renewal with your account team — terms follow your agreement.',
    icon: '/images/security-solutions/icon-lifecycle-renew.svg',
    iconBg: '#E9F0F6',
  },
  {
    id: 'reduce',
    title: 'Reduce',
    description: 'Adjust scope down through the authorized account process — never automatic.',
    icon: '/images/security-solutions/icon-lifecycle-reduce.svg',
    iconBg: '#F8F1DF',
  },
  {
    id: 'transition',
    title: 'Transition',
    description: 'Plan an orderly change or exit with support, keeping your data rights intact.',
    icon: '/images/security-solutions/icon-lifecycle-transition.svg',
    iconBg: '#EDEAE4',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is',
    question: 'What is Zoiko Shield for growing businesses?',
    answer:
      'Zoiko Shield gives small and growing organizations a structured planning and operations model covering visibility, compliance support, detection & response, and tamper-evident evidence. This page helps you orient before checking exact entitlements on Compare Plans.',
  },
  {
    id: 'which-plan',
    question: 'Which plan is right for us?',
    answer:
      'No plan is recommended by headcount or market alone. Use the Fit & maturity selector to frame your operational needs, then inspect registry-confirmed inclusions, prerequisites, and limits side by side on Compare Plans.',
  },
  {
    id: 'no-security-team',
    question: 'Can we start without a dedicated security team?',
    answer:
      'Yes. Many lean teams start with core visibility and evidence capabilities first, or pair their plan with optional onboarding and managed assistance where offered. Expected internal effort is noted upfront so you can size ownership realistically.',
  },
  {
    id: 'cost',
    question: 'How much does it cost?',
    answer:
      'Pricing depends on recurring subscription units, any metered volume, optional add-ons, and optional services. No static figure is quoted here; use Estimate Your Cost or Total Cost of Ownership to model indicative ranges under versioned assumptions.',
  },
  {
    id: 'integrations',
    question: 'Are integrations included?',
    answer:
      'Supported connectors and their inclusion status depend on the specific plan and registry entry. Some workflow or ticketing connectors carry optional status, while non-standard integrations require scoping review.',
  },
  {
    id: 'compliance',
    question: 'Can it help with compliance?',
    answer:
      'Compliance support features can help structure controls, map tasks, and maintain audit evidence trails. They support your internal compliance processes and do not certify your organization.',
  },
  {
    id: 'ai-actions',
    question: 'Does AI take security actions automatically?',
    answer:
      'No. AI guidance assists analysis and planning, but it never acts as authorization. Any operational change or enforcement on connected systems requires authenticated roles, explicit permissions, and applicable agreements.',
  },
  {
    id: 'expand-later',
    question: 'Can we expand later?',
    answer:
      'Yes. Existing customers can request incremental seats, additional coverage, or eligible add-ons through their authenticated account, governed by current agreement terms.',
  },
  {
    id: 'reduce-plan',
    question: 'Can we change or reduce our plan?',
    answer:
      'Scope adjustments, reductions, and renewals run through authorized account processes and follow your active agreement window — nothing reduces or renews silently without proper contract governance.',
  },
  {
    id: 'trial',
    question: 'Is a trial available?',
    answer:
      'Evaluation routes and trial availability vary by plan and market eligibility. Use Compare Plans or request an evaluation discussion to check what is currently confirmed for your region.',
  },
  {
    id: 'setup-time',
    question: 'How long does setup take?',
    answer:
      'Initial onboarding depends on which identity, cloud, and workflow connectors you connect and whether prerequisites are ready. Reviewing system prerequisites early helps avoid delays.',
  },
  {
    id: 'data-processed',
    question: 'Where is data processed?',
    answer:
      'Supported regions and data processing locations are tied to plan eligibility and approved trust provenance records. If a specific market is not confirmed here, a review path is shown rather than assumed.',
  },
  {
    id: 'support',
    question: 'What support is available?',
    answer:
      'Support channels, coverage windows, and any service commitments depend on the chosen plan and written agreement. Standard tiers do not assume 24/7 coverage or an SLA unless explicitly confirmed.',
  },
  {
    id: 'complex-needs',
    question: 'What if our needs are more complex?',
    answer:
      'Multi-site estates, strict residency mandates, or custom procurement and deployment requirements follow our Mid-Market / Enterprise route for tailored qualification.',
  },
  {
    id: 'msp',
    question: 'Can a managed service provider use this?',
    answer:
      'Partners and MSPs follow dedicated qualification and multi-tenant scope rules. Select Partner / MSP above or visit the Partners section to inspect applicable boundaries.',
  },
  {
    id: 'demo',
    question: 'Can we request a demo?',
    answer:
      'Yes. Explore the guidance and comparison tools freely first, and whenever you are ready, use Discuss requirements or Book a Demo to schedule a walkthrough with your questions in hand.',
  },
];
