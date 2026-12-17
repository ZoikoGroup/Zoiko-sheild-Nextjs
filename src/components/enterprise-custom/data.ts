export type BuyerIdentity =
  | "New buyer"
  | "Existing customer"
  | "Partner / MSP"
  | "Not sure";

export const BUYER_IDENTITIES: BuyerIdentity[] = [
  "New buyer",
  "Existing customer",
  "Partner / MSP",
  "Not sure",
];

export interface FitCheckCard {
  title: string;
  description: string;
  iconPath: string;
}

export const FIT_CHECK_CARDS: FitCheckCard[] = [
  {
    title: "Complex entity structure",
    description:
      "Multiple organizations, workspaces, delegated access or cross-entity visibility.",
    iconPath: "/images/enterprise-custom/icon-fit-entity.svg",
  },
  {
    title: "Multi-region scope",
    description:
      "Requested markets, residency or jurisdiction needs that require validation.",
    iconPath: "/images/enterprise-custom/icon-fit-region.svg",
  },
  {
    title: "Sensitive evidence & retention",
    description:
      "Assurance objectives and retention needs beyond the standard window.",
    iconPath: "/images/enterprise-custom/icon-fit-evidence.svg",
  },
  {
    title: "Complex connectors & action rights",
    description:
      "Custom integrations, deployment constraints or governed action authority.",
    iconPath: "/images/enterprise-custom/icon-fit-connectors.svg",
  },
];

export interface EvaluationTopicCard {
  title: string;
  description: string;
  bullets: string[];
  href: string;
  iconPath: string;
}

export const EVALUATION_TOPICS: EvaluationTopicCard[] = [
  {
    title: "Governance & decision rights",
    description:
      "Who can approve, reverse and audit action — kept separate from automation and service scope.",
    bullets: [
      "Read / act authority and escalation matrix",
      "Customer authorization held separately",
      "AI recommendation is not human authorization",
    ],
    href: "/ai-decision-rights",
    iconPath: "/images/enterprise-custom/icon-eval-governance.svg",
  },
  {
    title: "Architecture & integration",
    description:
      "What is connected, hosted and operated by whom — validated against capability, geography and approval records.",
    bullets: [
      "Entity boundaries & delegated access",
      "Approved deployment modes only",
      "Connector state & data direction",
    ],
    href: "/architecture",
    iconPath: "/images/enterprise-custom/icon-eval-architecture.svg",
  },
  {
    title: "Assurance & evidence",
    description:
      "What evidence can be inspected and under what scope — without implying certification or a compliance outcome.",
    bullets: [
      "Evidence availability & access scope",
      "Controls mapping & limitations",
      "Residency & retention qualification",
    ],
    href: "/evidence-ledger-verification",
    iconPath: "/images/enterprise-custom/icon-eval-assurance.svg",
  },
];

export interface ScopeBriefState {
  orgSizeBand: string;
  entityCountBand: string;
  intendedMarkets: string[];
  primaryGoal: string;
  footprintBand: string;
  operatingModel: string;
  deploymentPreference: string;
  assuranceFocus: string;
  integrationComplexity: string;
  retentionWindow: string;
}

export const DEFAULT_SCOPE_BRIEF: ScopeBriefState = {
  orgSizeBand: "Not sure",
  entityCountBand: "Not sure",
  intendedMarkets: [],
  primaryGoal: "Not sure",
  footprintBand: "Not sure",
  operatingModel: "Not sure",
  deploymentPreference: "Not sure",
  assuranceFocus: "Not sure",
  integrationComplexity: "Not sure",
  retentionWindow: "Not sure",
};

export const INTENDED_MARKET_OPTIONS: string[] = [
  "North America",
  "United Kingdom",
  "European Union",
  "APAC",
  "Middle East",
  "Global",
];

export const ORG_SIZE_BANDS: string[] = [
  "Not sure",
  "1–250 employees",
  "251–1,000 employees",
  "1,001–5,000 employees",
  "5,000+ employees",
];

export const ENTITY_COUNT_BANDS: string[] = [
  "Not sure",
  "Single entity",
  "2–5 entities",
  "6–20 entities",
  "20+ entities",
];

export const PRIMARY_GOAL_OPTIONS: string[] = [
  "Not sure",
  "Continuous control & audit assurance",
  "Security operations & governed response",
  "Multi-entity / multi-region governance",
  "Custom deployment & integration review",
];

export interface BoundaryColumnItem {
  title: string;
  subtitle: string;
}

export const CUSTOMER_REQUIREMENTS_ITEMS: BoundaryColumnItem[] = [
  {
    title: "Entity, environment & region",
    subtitle: "Structure, markets and coverage bands",
  },
  {
    title: "Integration requirements",
    subtitle: "Connector categories & permissions — reviewed, not connected",
  },
  {
    title: "Data & operating requirements",
    subtitle: "Telemetry categories, retention and operating model",
  },
];

export const QUALIFIED_REVIEW_ITEMS: BoundaryColumnItem[] = [
  {
    title: "Deployment & region review",
    subtitle: "Architecture & operations — approved modes only",
  },
  {
    title: "Connector & permissions review",
    subtitle: "Integrations Registry — state & data direction",
  },
  {
    title: "Assurance & privacy review",
    subtitle: "Trust, Privacy & Legal — scope and limitations",
  },
];

export interface ActorRow {
  actor: string;
  canDo: string;
  cannotDo: string;
}

export const DECISION_RIGHTS_ROWS: ActorRow[] = [
  {
    actor: "Anonymous buyer",
    canDo: "Read public facts and prepare a scope brief.",
    cannotDo: "View private contract, proof or tenant state.",
  },
  {
    actor: "Authorized customer admin",
    canDo: "Request a scope change via the account process.",
    cannotDo: "Gain new permissions by opening this page.",
  },
  {
    actor: "Zoiko sales",
    canDo: "Qualify intent and open commercial discussion.",
    cannotDo: "Approve security controls or bind terms without authority.",
  },
  {
    actor: "Architecture / assurance reviewer",
    canDo: "Evaluate requested constraints and document dependencies.",
    cannotDo: "Promise capability without registered evidence.",
  },
  {
    actor: "Security owner",
    canDo: "Approve requested action authority within applicable agreements.",
    cannotDo: "Treat an AI recommendation as a human authorization.",
  },
  {
    actor: "Customer decision owner",
    canDo: "Approve authority and contract changes via authorized procedure.",
    cannotDo: "Authorize actions through a general inquiry form.",
  },
  {
    actor: "AI-assisted feature",
    canDo: "Display verified approved use, boundaries and human oversight.",
    cannotDo: "Imply autonomous action, training rights or a compliance guarantee.",
  },
];

export interface PrivacyGuardrailItem {
  text: string;
  iconPath: string;
}

export const PRIVACY_GUARDRAIL_ITEMS: PrivacyGuardrailItem[] = [
  {
    text: "No account credentials, keys or tokens.",
    iconPath: "/images/enterprise-custom/icon-no-credentials.svg",
  },
  {
    text: "No security logs, telemetry or vulnerability details.",
    iconPath: "/images/enterprise-custom/icon-no-logs.svg",
  },
  {
    text: "No tenant identifiers, IP addresses or hostnames.",
    iconPath: "/images/enterprise-custom/icon-no-identifiers.svg",
  },
  {
    text: "No audit reports or personal evidence — no uploads by default.",
    iconPath: "/images/enterprise-custom/icon-no-uploads.svg",
  },
];

export interface CommercialDriverCard {
  badge: "Fixed" | "Scoped" | "Usage" | "Service" | "Terms" | "Capability";
  title: string;
  description: string;
  registrySource: string;
}

export const COMMERCIAL_DRIVERS: CommercialDriverCard[] = [
  {
    badge: "Fixed",
    title: "Core platform",
    description:
      "Registered base scope, included services and term basis where published.",
    registrySource: "Plan / Commercial Registry",
  },
  {
    badge: "Scoped",
    title: "Scoped protection",
    description:
      "Quantity basis and coverage units where approved — unknown until measured.",
    registrySource: "Pricing Unit Registry",
  },
  {
    badge: "Usage",
    title: "Usage & evidence",
    description: "Volume and retention terms only where approved.",
    registrySource: "Data / Pricing Registry",
  },
  {
    badge: "Service",
    title: "Services & support",
    description:
      "One-time vs recurring service, scope, windows and responsibilities.",
    registrySource: "Service / Support Registry",
  },
  {
    badge: "Scoped",
    title: "Deployment & integration",
    description: "Architecture complexity and approved delivery model.",
    registrySource: "Architecture + Commercial",
  },
  {
    badge: "Service",
    title: "Add-ons",
    description:
      "Separate optional extension, usage expansion and custom scope.",
    registrySource: "Add-on Registry",
  },
  {
    badge: "Terms",
    title: "Contract terms",
    description:
      "Effective dates, tax, renewals and exclusions subject to agreement.",
    registrySource: "Approved quote / signed agreement",
  },
  {
    badge: "Capability",
    title: "Capability selection",
    description:
      "Included, optional, dependency or custom — with current state.",
    registrySource: "Features + Plan Registry",
  },
];

export interface CommercialActionCard {
  eyebrow: string;
  title: string;
  description: string;
  linkLabel: string;
  href: string;
}

export const COMMERCIAL_ACTION_CARDS: CommercialActionCard[] = [
  {
    eyebrow: "How Pricing Works",
    title: "The commercial drivers, explained",
    description:
      "See how scope, usage, integration, assurance, deployment and support shape a commercial assessment — no amount estimated here.",
    linkLabel: "How pricing works →",
    href: "/how-pricing-works",
  },
  {
    eyebrow: "Estimate Your Cost",
    title: "Transfer scope, keep control",
    description:
      "Choose to transfer your scope and see exactly which values move. If the estimator is unavailable, you'll see no estimate and a safe alternative — never a guessed figure.",
    linkLabel: "Estimate cost →",
    href: "/how-pricing-works",
  },
  {
    eyebrow: "Request Pricing",
    title: "A qualified route",
    description:
      "A contact acknowledgment is an inquiry, not a quote. Formal commercial records come only from the Commercial authority after qualified scope.",
    linkLabel: "Request pricing →",
    href: "#discuss-requirements",
  },
];

export interface TrustProofCard {
  title: string;
  badge: "Public" | "Request access" | "Restricted" | "Secure workflow";
  description: string;
  ownerLine: string;
  linkLabel: string;
  href: string;
}

export const TRUST_PROOF_CARDS: TrustProofCard[] = [
  {
    title: "Security Practices",
    badge: "Public",
    description: "Authoritative public description of controls and posture.",
    ownerLine: "Owner: Security · Reviewed: current version",
    linkLabel: "View description →",
    href: "/security-trust-center",
  },
  {
    title: "Certifications & Assurance",
    badge: "Request access",
    description:
      "Approved, valid evidence with scope and date — no certification inferred from a badge.",
    ownerLine: "Owner: Trust / Legal · Access verified each request",
    linkLabel: "Request access →",
    href: "/trust-center",
  },
  {
    title: "Architecture Material",
    badge: "Restricted",
    description:
      "Conceptual public document, or an access request — conceptual vs validated kept distinct.",
    ownerLine: "Owner: Architecture · Audience-controlled",
    linkLabel: "Request access →",
    href: "/architecture",
  },
  {
    title: "Privacy & Data Protection",
    badge: "Public",
    description:
      "Current privacy and data-processing information — no unapproved location promise.",
    ownerLine: "Owner: Privacy / Legal · Current",
    linkLabel: "View information →",
    href: "/privacy-data-protection",
  },
  {
    title: "Responsible AI",
    badge: "Public",
    description: "Published AI decision-rights and data-use boundaries.",
    ownerLine: "Owner: AI Governance · Current",
    linkLabel: "View boundaries →",
    href: "/responsible-ai",
  },
  {
    title: "Procurement Questionnaire",
    badge: "Secure workflow",
    description:
      "Routed to a secure evidence workflow — never uploaded through a general contact form.",
    ownerLine: "Owner: Trust / Sales · Authorized",
    linkLabel: "Start securely →",
    href: "/contact",
  },
];

export interface LifecycleStep {
  stepNumber: number;
  title: string;
  subtitle: string;
  variant: "default" | "filled" | "complete";
}

export const LIFECYCLE_STEPS: LifecycleStep[] = [
  { stepNumber: 1, title: "Explore", subtitle: "Public evaluation", variant: "default" },
  {
    stepNumber: 2,
    title: "Scope drafted",
    subtitle: "Requirements selected",
    variant: "default",
  },
  { stepNumber: 3, title: "Inquiry", subtitle: "Receipt only", variant: "filled" },
  {
    stepNumber: 4,
    title: "Discovery",
    subtitle: "Specialist review",
    variant: "default",
  },
  {
    stepNumber: 5,
    title: "Formal offer",
    subtitle: "Commercial record",
    variant: "default",
  },
  {
    stepNumber: 6,
    title: "Agreement",
    subtitle: "Executed externally",
    variant: "default",
  },
  {
    stepNumber: 7,
    title: "Implementation",
    subtitle: "Provisioning & owners",
    variant: "default",
  },
  {
    stepNumber: 8,
    title: "Ready / active",
    subtitle: "Operational acceptance",
    variant: "complete",
  },
];

export interface ExistingCustomerColumn {
  title: "Expand" | "Reduce" | "Exit / retrieve";
  iconPath: string;
  steps: string[];
}

export const EXISTING_CUSTOMER_COLUMNS: ExistingCustomerColumn[] = [
  {
    title: "Expand",
    iconPath: "/images/enterprise-custom/icon-customer-expand.svg",
    steps: [
      "Sign in → verified context",
      "Scope delta reviewed",
      "Add-ons eligibility & dependencies",
      "Account team & impact review",
    ],
  },
  {
    title: "Reduce",
    iconPath: "/images/enterprise-custom/icon-customer-reduce.svg",
    steps: [
      "Impact & dependency review",
      "Data review",
      "Authorized change process",
      "Effective date from authority",
    ],
  },
  {
    title: "Exit / retrieve",
    iconPath: "/images/enterprise-custom/icon-customer-exit.svg",
    steps: [
      "Account + privacy / legal channel",
      "Approved egress policy",
      "Impact review",
      "No deletion or export from this page",
    ],
  },
];

export interface EnterpriseFaqItem {
  question: string;
  answer: string;
}

export const ENTERPRISE_FAQS: EnterpriseFaqItem[] = [
  {
    question: "Is Enterprise a fixed plan?",
    answer:
      "No. Enterprise here is the path for complex needs — you compare approved plans separately, and commercial scope is validated rather than assumed. The word \"Enterprise\" never implies that every feature is included; registered entitlements and signed agreements control what's actually in scope.",
  },
  {
    question: "Can I get a price online?",
    answer:
      "Pricing depends on confirmed scope. This page explains the commercial drivers and routes you to request pricing — there's no binding amount here. You can transfer your scope into the estimator where available, but a scope brief is not an order, an estimate of exact cost, or an accepted contract.",
  },
  {
    question: "Can a specific deployment be guaranteed?",
    answer:
      "Requested deployments — dedicated or isolated tenancy, private connectivity, a specific region — are reviewed against approved availability and architecture. A requested region or residency is a request for review, not an agreed processing location, and availability shows only from the registry.",
  },
  {
    question: "Will Zoiko Shield make us compliant?",
    answer:
      "No. We help you evaluate controls and evidence against your requirements, but we never promise certification, legal compliance or an audit outcome. Assurance tooling supports your program; the compliance conclusion remains yours and your auditor's.",
  },
  {
    question: "What happens after I submit?",
    answer:
      "Your request is recorded for review only after durable confirmation — you'll see a reference once that happens, never a fake ticket. A specialist reviews your requirements across architecture, security, privacy and commercial owners. Any timelines require approved service policy; a receipt is an acknowledgment, not an accepted engagement.",
  },
  {
    question: "I'm already a customer — where do I go?",
    answer:
      "Use the authenticated account or support path for contract-specific assistance. Set \"Existing customer\" above and you're routed to a contract-aware account process for expansion, reduction or exit — your existing contract is never exposed to an anonymous page, and incidents go through Support rather than a sales form.",
  },
];
