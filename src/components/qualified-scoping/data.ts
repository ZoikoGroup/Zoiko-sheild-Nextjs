/* ------------------------------------------------------------------ */
/* Fit check                                                          */
/* ------------------------------------------------------------------ */

export interface FitFactor {
  id: string;
  title: string;
  description: string;
}

export const FIT_FACTORS: FitFactor[] = [
  {
    id: "entities",
    title: "Multiple entities or geographic scope",
    description: "Several business units, subsidiaries or regions.",
  },
  {
    id: "evidence",
    title: "Sensitive evidence or retention needs",
    description: "Regulated data, long retention or assurance objectives.",
  },
  {
    id: "connectors",
    title: "Complex connectors or action rights",
    description: "Custom integrations, or response/write actions.",
  },
  {
    id: "support",
    title: "Dedicated support or service need",
    description: "Managed operation or specific operating expectations.",
  },
  {
    id: "existing",
    title: "Existing customer",
    description: "You already have an agreement with us.",
  },
  {
    id: "partner",
    title: "MSP or partner",
    description: "Delegation and client-boundary requirements.",
  },
  {
    id: "standard",
    title: "Standard single-environment needs",
    description: "A published plan may already fit.",
  },
  {
    id: "unsure",
    title: "Not sure yet",
    description: "Still exploring — that’s fine.",
  },
];

/* ------------------------------------------------------------------ */
/* Scope brief                                                        */
/* ------------------------------------------------------------------ */

export type BriefFieldKey =
  | "entities"
  | "regions"
  | "scale"
  | "capabilities"
  | "retention"
  | "integrations"
  | "deployment"
  | "service"
  | "account";

export interface BriefField {
  key: BriefFieldKey;
  title: string;
  hint?: string;
  options: string[];
  multi?: boolean;
  /** Label used in the qualification summary panel. */
  summaryLabel?: string;
}

export const BRIEF_FIELDS: BriefField[] = [
  {
    key: "entities",
    title: "Organization & entities",
    hint: "Entity structure drives architecture review — count bands only.",
    options: ["Single entity", "2–5 entities", "6+ entities", "Not sure"],
    summaryLabel: "Entities",
  },
  {
    key: "regions",
    title: "Markets / regions requested",
    hint: "A requested region is not a claim of available residency.",
    options: ["One region", "Multiple regions", "Global", "Not sure"],
    summaryLabel: "Regions",
  },
  {
    key: "scale",
    title: "Coverage scale",
    hint: "Approximate scale of assets / users in scope.",
    options: ["Up to 1,000", "1,000–10,000", "10,000+", "Not sure"],
    summaryLabel: "Scale",
  },
  {
    key: "capabilities",
    title: "Capability needs",
    hint: "Outcome areas you're evaluating (select any).",
    options: ["Evidence & audit", "Governance & control", "Detection & response", "Custom / non-standard"],
    multi: true,
  },
  {
    key: "retention",
    title: "Evidence & retention",
    hint: "Retention objective in bands — never actual audit artifacts.",
    options: ["Standard", "Extended", "Sensitive / regulated", "Not sure"],
    summaryLabel: "Retention",
  },
  {
    key: "integrations",
    title: "Integrations & action rights",
    hint: "Connector categories and requested mode — no secrets or tenant IDs.",
    options: ["Read-only connectors", "Response / write actions", "Custom connectors", "Not sure"],
    summaryLabel: "Integrations",
  },
  {
    key: "deployment",
    title: "Deployment model",
    options: ["SaaS", "Private / single-tenant", "Hybrid", "Not sure"],
    summaryLabel: "Deployment",
  },
  {
    key: "service",
    title: "Service & support expectation",
    hint: "A preference, not a promised service window.",
    options: ["Self-managed", "Assisted", "Managed", "Not sure"],
    summaryLabel: "Service",
  },
  {
    key: "account",
    title: "Account state",
    options: ["Prospective", "Existing customer", "MSP / Partner"],
  },
];

export type ScopeBrief = {
  entities: string | null;
  regions: string | null;
  scale: string | null;
  capabilities: string[];
  retention: string | null;
  integrations: string | null;
  deployment: string | null;
  service: string | null;
  account: string;
};

export const DEFAULT_SCOPE_BRIEF: ScopeBrief = {
  entities: null,
  regions: null,
  scale: null,
  capabilities: [],
  retention: null,
  integrations: null,
  deployment: null,
  service: null,
  account: "Prospective",
};

/** Single-select fields shown as rows in the qualification summary (after "Account"). */
export const SUMMARY_KEYS = [
  "entities",
  "regions",
  "scale",
  "retention",
  "integrations",
  "deployment",
  "service",
] as const;

/** Values that indicate the requirement goes beyond a standard published plan. */
const COMPLEX_SIGNALS = new Set([
  "2–5 entities",
  "6+ entities",
  "Multiple regions",
  "Global",
  "10,000+",
  "Extended",
  "Sensitive / regulated",
  "Response / write actions",
  "Custom connectors",
  "Private / single-tenant",
  "Hybrid",
  "Managed",
  "Custom / non-standard",
]);

export type NextStep = {
  title: string;
  guidance: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
};

export function countSetSignals(brief: ScopeBrief): number {
  return SUMMARY_KEYS.filter((k) => brief[k] !== null).length + brief.capabilities.length;
}

/**
 * Neutral, rule-based routing. Never scores the buyer and never assigns a plan or price —
 * it only suggests which human owner the conversation should start with.
 */
export function deriveNextStep(brief: ScopeBrief): NextStep {
  const discuss = { label: "Discuss requirements", href: "#discuss-requirements" };
  const compare = { label: "Compare Plans", href: "/compare-plans" };

  if (brief.account === "Existing customer") {
    return {
      title: "Account-aware review",
      guidance:
        "Scope changes for current customers run through the authenticated account path, with your agreement's authority preserved.",
      primary: { label: "Sign in to your account", href: "/sign-in" },
      secondary: discuss,
    };
  }
  if (brief.account === "MSP / Partner") {
    return {
      title: "Partner scoping",
      guidance:
        "Delegation and client-boundary requirements are reviewed with the partner team before any scope is confirmed.",
      primary: discuss,
      secondary: { label: "Partner program", href: "/partners" },
    };
  }

  const values = [
    ...SUMMARY_KEYS.map((k) => brief[k]).filter((v): v is string => v !== null),
    ...brief.capabilities,
  ];

  if (values.length === 0) {
    return {
      title: "No scope established",
      guidance:
        "Add a signal or a scope band for a routed next step. No plan is assigned, no price is shown, and nothing is decided automatically.",
      primary: discuss,
      secondary: compare,
    };
  }

  const complex = values.filter((v) => COMPLEX_SIGNALS.has(v)).length;
  if (complex > 0) {
    return {
      title: "Qualified review suggested",
      guidance: `${complex} signal${complex === 1 ? "" : "s"} may need architecture or commercial validation. A specialist reviews the brief — nothing is decided automatically.`,
      primary: discuss,
      secondary: compare,
    };
  }

  return {
    title: "A published plan may fit",
    guidance:
      "Your signals look standard so far. Compare the published plans first — you can still start a conversation at any time.",
    primary: compare,
    secondary: discuss,
  };
}

/** Normalized, band-only text summary used when the buyer opts to attach it to an inquiry. */
export function formatBriefSummary(brief: ScopeBrief): string {
  const field = (key: BriefFieldKey) => BRIEF_FIELDS.find((f) => f.key === key);
  const lines = [`Account: ${brief.account}`];
  for (const key of SUMMARY_KEYS) {
    lines.push(`${field(key)?.summaryLabel ?? key}: ${brief[key] ?? "Not set"}`);
  }
  lines.push(`Capabilities: ${brief.capabilities.length ? brief.capabilities.join(", ") : "Not set"}`);
  return lines.join("\n");
}

/* ------------------------------------------------------------------ */
/* Static content                                                     */
/* ------------------------------------------------------------------ */

export const BOUNDARY_DOES_NOT = [
  "Provision tenants or create accounts",
  "Connect systems or process logs",
  "Authorize remediation or take action",
  "Confirm pricing, residency or certification",
];

export const BOUNDARY_DOES = [
  "Evaluate entity boundaries & deployment against approved availability",
  "Review integration scope & data handling",
  "Map decision rights & evidence access",
  "Route to the accountable human owner",
];

export type RightValue = "yes" | "no" | "none" | "approval" | "audited";

export interface DecisionRightRow {
  action: string;
  read: RightValue;
  approve: RightValue;
  act: RightValue;
}

export const DECISION_RIGHTS: DecisionRightRow[] = [
  { action: "Analyst review & triage", read: "yes", approve: "none", act: "none" },
  { action: "AI recommendation", read: "yes", approve: "no", act: "no" },
  { action: "Operational response", read: "yes", approve: "approval", act: "audited" },
  { action: "Configuration change", read: "yes", approve: "approval", act: "audited" },
];

export interface JourneyStep {
  title: string;
  description: string;
}

export const JOURNEY_STEPS: JourneyStep[] = [
  { title: "Discovery", description: "Scope brief and fit review with a specialist." },
  { title: "Review", description: "Architecture, governance and evidence qualification." },
  { title: "Quote", description: "Approved commercial records produce a formal quote." },
  { title: "Contract", description: "Order form and agreement define authority and terms." },
  { title: "Activation", description: "Provisioning and validation once executed." },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: "Is Enterprise a fixed plan?",
    answer:
      "No. Enterprise is the path for complex requirements. Commercial scope is validated rather than assumed, and the word “Enterprise” never implies every feature is included — registered entitlements and signed agreements control what is actually in scope.",
  },
  {
    question: "Can I get a price online?",
    answer:
      "Pricing depends on confirmed scope, so there is no binding amount on this page. You can model indicative scope in the estimator, but a scope brief is not an order, an exact cost or an accepted contract. A formal quote comes only from approved commercial records.",
  },
  {
    question: "Can a specific deployment be guaranteed?",
    answer:
      "Requested deployments — single-tenant, hybrid or a specific region — are reviewed against approved availability and architecture. A requested region is a request for review, not an agreed processing location.",
  },
  {
    question: "Will Zoiko Shield make us compliant?",
    answer:
      "No. We help you evaluate controls and evidence against your requirements, but we never promise certification, legal compliance or an audit outcome. The compliance conclusion remains yours and your auditor’s.",
  },
  {
    question: "What happens after I submit?",
    answer:
      "Your inquiry is a request for review. A specialist looks at your requirements and routes them to the accountable owners across architecture, security, privacy and commercial. Any timeline requires an approved service policy — a receipt is an acknowledgment, not an accepted engagement.",
  },
  {
    question: "Already a customer?",
    answer:
      "Use the authenticated account path for expansion, reduction, renewal or transition. Contract details are never shown on a public page, and incidents go through Support rather than a sales form.",
  },
];

export const INQUIRY_INTENTS = [
  "Scoped enterprise discussion",
  "Architecture or deployment review",
  "Commercial / pricing discussion",
  "Partner or MSP scoping",
  "Procurement or evidence request",
];

export const INQUIRY_ROLES = [
  "Prefer not to say",
  "Security / IT leadership",
  "Security engineer or analyst",
  "Risk, compliance or audit",
  "Procurement",
  "Executive",
  "Partner / MSP",
  "Other",
];

export const INQUIRY_MARKETS = [
  "Not sure",
  "North America",
  "United Kingdom",
  "European Union",
  "APAC",
  "Middle East",
  "Multiple / global",
];
