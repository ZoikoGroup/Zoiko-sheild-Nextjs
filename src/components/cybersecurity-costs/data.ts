export interface TrustCardItem {
  title: string;
  description: string;
  iconPath: string;
}

export const TRUST_STRIP_CARDS: TrustCardItem[] = [
  {
    title: "Source-Controlled Pricing",
    description:
      "Any rate shown is a figure you supplied — never an unverified Zoiko number.",
    iconPath: "/images/cybersecurity-costs/icon-trust-source.svg",
  },
  {
    title: "Clear Cost Drivers",
    description:
      "See exactly which scope choices move cost, and by how much, before any figure.",
    iconPath: "/images/cybersecurity-costs/icon-trust-drivers.svg",
  },
  {
    title: "Visible Unknowns",
    description:
      "Items without an approved rate read “Requires quote” — they are never counted as zero.",
    iconPath: "/images/cybersecurity-costs/icon-trust-unknowns.svg",
  },
  {
    title: "No Binding Quote",
    description:
      "This tool prepares a conversation. Binding price, taxes and terms come from a quote.",
    iconPath: "/images/cybersecurity-costs/icon-trust-nobind.svg",
  },
];

export type CurrencyCode = "USD — $" | "GBP — £" | "EUR — €" | "CAD — C$" | "AUD — A$";

export const CURRENCY_SYMBOLS: Record<CurrencyCode, string> = {
  "USD — $": "$",
  "GBP — £": "£",
  "EUR — €": "€",
  "CAD — C$": "C$",
  "AUD — A$": "A$",
};

export interface CalculatorState {
  illustrativeRatesEnabled: boolean;
  market: string;
  currency: CurrencyCode;
  buyerCategory: string;
  customerStatus: string;
  operatingModel: string;
  procurementType: string;
  orgSizeBand: string;
  seats: number;
  endpoints: number;
  dataSources: number;
  sites: number;
  annualGrowthPct: number;
  plannedStart: string;
  capabilities: {
    evidenceLedger: boolean;
    complianceControlPlane: boolean;
    detectionResponse: boolean;
    aiSecurityGovernance: boolean;
    managedSoc: boolean;
  };
  standardConnectors: number;
  deploymentPattern: string;
  customIntegrations: boolean;
  dataResidency: boolean;
  formalSecurityReview: boolean;
  services: {
    implementation: boolean;
    training: boolean;
    dataMigration: boolean;
    advisory: boolean;
  };
  supportTier: string;
  billingCadence: "Annual" | "Quarterly" | "Monthly";
  term: "12 months" | "24 months" | "36 months";
  taxTreatment: string;
  assumedRates: Record<string, string>;
}

export const DEFAULT_CALCULATOR_STATE: CalculatorState = {
  illustrativeRatesEnabled: false,
  market: "Select a market…",
  currency: "USD — $",
  buyerCategory: "Mid-Market",
  customerStatus: "New customer",
  operatingModel: "Platform (self-run)",
  procurementType: "Standard / direct",
  orgSizeBand: "250–2,500 staff",
  seats: 25,
  endpoints: 1200,
  dataSources: 12,
  sites: 3,
  annualGrowthPct: 15,
  plannedStart: "1–3 months",
  capabilities: {
    evidenceLedger: true,
    complianceControlPlane: true,
    detectionResponse: true,
    aiSecurityGovernance: false,
    managedSoc: false,
  },
  standardConnectors: 6,
  deploymentPattern: "SaaS (multi-tenant)",
  customIntegrations: false,
  dataResidency: false,
  formalSecurityReview: false,
  services: {
    implementation: true,
    training: true,
    dataMigration: false,
    advisory: false,
  },
  supportTier: "Standard support (included)",
  billingCadence: "Annual",
  term: "12 months",
  taxTreatment: "Excluded",
  assumedRates: {},
};

export interface CapabilityDefinition {
  key: keyof CalculatorState["capabilities"];
  title: string;
  badge: "Core" | "Add-on" | "Preview" | "Quote required";
  description: string;
  prerequisite: string;
  billing: string;
  iconPath: string;
  iconBg: string;
  locked?: boolean;
}

export const CAPABILITY_DEFINITIONS: CapabilityDefinition[] = [
  {
    key: "evidenceLedger",
    title: "Evidence Ledger & Verification",
    badge: "Core",
    description:
      "Tamper-evident evidence capture and verification. Included in every plan.",
    prerequisite: "Prerequisite: none",
    billing: "Billing: per seat",
    iconPath: "/images/cybersecurity-costs/icon-cap-ledger.svg",
    iconBg: "bg-[#EAF3EE]",
    locked: true,
  },
  {
    key: "complianceControlPlane",
    title: "Compliance Control Plane",
    badge: "Add-on",
    description:
      "Framework mapping, control monitoring and audit workspace.",
    prerequisite: "Prerequisite: Evidence Ledger",
    billing: "Billing: per seat",
    iconPath: "/images/cybersecurity-costs/icon-cap-compliance.svg",
    iconBg: "bg-[#E9F0F6]",
  },
  {
    key: "detectionResponse",
    title: "Detection & Response",
    badge: "Add-on",
    description:
      "Continuous detection across your connected assets and data sources.",
    prerequisite: "Prerequisite: ≥1 data source",
    billing: "Billing: per endpoint",
    iconPath: "/images/cybersecurity-costs/icon-cap-detection.svg",
    iconBg: "bg-[#F8EBEA]",
  },
  {
    key: "aiSecurityGovernance",
    title: "AI Security & Governance",
    badge: "Preview",
    description:
      "Governance for AI systems and model-risk controls. In limited preview — not generally available and not billable until released.",
    prerequisite: "Prerequisite: approval",
    billing: "Billing: quote required",
    iconPath: "/images/cybersecurity-costs/icon-cap-ai.svg",
    iconBg: "bg-[#F0EBF5]",
  },
  {
    key: "managedSoc",
    title: "Managed SOC (optional)",
    badge: "Quote required",
    description:
      "Zoiko-run monitoring and response. Scoped and priced per engagement.",
    prerequisite: "Prerequisite: Detection & Response",
    billing: "Billing: quote required",
    iconPath: "/images/cybersecurity-costs/icon-cap-soc.svg",
    iconBg: "bg-[#F8F1DF]",
  },
];

export interface ServiceDefinition {
  key: keyof CalculatorState["services"];
  title: string;
  badge: "One-time" | "Quote required";
  description: string;
  iconPath: string;
  iconBg: string;
}

export const SERVICE_DEFINITIONS: ServiceDefinition[] = [
  {
    key: "implementation",
    title: "Implementation",
    badge: "One-time",
    description: "Guided setup and configuration to your scope.",
    iconPath: "/images/cybersecurity-costs/icon-svc-implementation.svg",
    iconBg: "bg-[#EDEAE4]",
  },
  {
    key: "training",
    title: "Training & onboarding",
    badge: "One-time",
    description: "Role-based enablement for your team.",
    iconPath: "/images/cybersecurity-costs/icon-svc-training.svg",
    iconBg: "bg-[#EDEAE4]",
  },
  {
    key: "dataMigration",
    title: "Data migration",
    badge: "One-time",
    description: "Move existing evidence and configuration across.",
    iconPath: "/images/cybersecurity-costs/icon-svc-migration.svg",
    iconBg: "bg-[#EDEAE4]",
  },
  {
    key: "advisory",
    title: "Advisory services",
    badge: "Quote required",
    description:
      "Program design and specialist engagements, scoped per need.",
    iconPath: "/images/cybersecurity-costs/icon-svc-advisory.svg",
    iconBg: "bg-[#F8F1DF]",
  },
];

export interface EstimateLineItem {
  id: string;
  group: "Recurring" | "One-time" | "Tax";
  item: string;
  scope: string;
  qty: string;
  numericQty: number;
  unit: string;
  impactLevel: "high" | "medium" | "low" | "none";
  cadence: string;
  state: "Known" | "Quote" | "Excluded" | "Preview";
  rateEditable: boolean;
}

export function buildEstimateLineItems(
  state: CalculatorState
): EstimateLineItem[] {
  const lines: EstimateLineItem[] = [];

  lines.push({
    id: "core-platform",
    group: "Recurring",
    item: "Core platform (Evidence Ledger)",
    scope: "All seats",
    qty: state.seats.toLocaleString(),
    numericQty: state.seats,
    unit: "per seat/yr",
    impactLevel: "high",
    cadence: state.billingCadence,
    state: "Known",
    rateEditable: true,
  });

  if (state.capabilities.complianceControlPlane) {
    lines.push({
      id: "compliance-plane",
      group: "Recurring",
      item: "Compliance Control Plane",
      scope: "All seats",
      qty: state.seats.toLocaleString(),
      numericQty: state.seats,
      unit: "per seat/yr",
      impactLevel: "medium",
      cadence: state.billingCadence,
      state: "Known",
      rateEditable: true,
    });
  }

  if (state.capabilities.detectionResponse) {
    lines.push({
      id: "detection-response",
      group: "Recurring",
      item: "Detection & Response",
      scope: "Endpoints",
      qty: state.endpoints.toLocaleString(),
      numericQty: state.endpoints,
      unit: "per endpoint/yr",
      impactLevel: "high",
      cadence: state.billingCadence,
      state: "Known",
      rateEditable: true,
    });
  }

  if (state.capabilities.aiSecurityGovernance) {
    lines.push({
      id: "ai-governance",
      group: "Recurring",
      item: "AI Security & Governance",
      scope: "Preview scope",
      qty: "1",
      numericQty: 1,
      unit: "approval",
      impactLevel: "medium",
      cadence: state.billingCadence,
      state: "Preview",
      rateEditable: false,
    });
  }

  if (state.capabilities.managedSoc) {
    lines.push({
      id: "managed-soc",
      group: "Recurring",
      item: "Managed SOC (optional)",
      scope: "Managed ops",
      qty: "1",
      numericQty: 1,
      unit: "engagement",
      impactLevel: "high",
      cadence: state.billingCadence,
      state: "Quote",
      rateEditable: false,
    });
  }

  if (state.standardConnectors > 0) {
    lines.push({
      id: "standard-connectors",
      group: "Recurring",
      item: "Standard connectors",
      scope: "Catalog",
      qty: state.standardConnectors.toLocaleString(),
      numericQty: state.standardConnectors,
      unit: "per connector/yr",
      impactLevel: "medium",
      cadence: state.billingCadence,
      state: "Known",
      rateEditable: true,
    });
  }

  if (state.deploymentPattern !== "SaaS (multi-tenant)") {
    lines.push({
      id: "deployment-pattern",
      group: "Recurring",
      item: `Deployment: ${state.deploymentPattern}`,
      scope: "Architecture",
      qty: String(state.sites),
      numericQty: state.sites,
      unit: "sites",
      impactLevel: "high",
      cadence: state.billingCadence,
      state: "Quote",
      rateEditable: false,
    });
  }

  if (state.customIntegrations) {
    lines.push({
      id: "custom-integrations",
      group: "One-time",
      item: "Custom / non-standard integrations",
      scope: "Scoped build",
      qty: "1",
      numericQty: 1,
      unit: "project",
      impactLevel: "high",
      cadence: "One-time",
      state: "Quote",
      rateEditable: false,
    });
  }

  if (state.dataResidency) {
    lines.push({
      id: "data-residency",
      group: "Recurring",
      item: "Data residency / sovereignty",
      scope: "Region",
      qty: String(state.sites),
      numericQty: state.sites,
      unit: "regions",
      impactLevel: "medium",
      cadence: state.billingCadence,
      state: "Quote",
      rateEditable: false,
    });
  }

  if (state.formalSecurityReview) {
    lines.push({
      id: "security-review",
      group: "One-time",
      item: "Formal security / regulatory review",
      scope: "Assurance",
      qty: "1",
      numericQty: 1,
      unit: "review",
      impactLevel: "low",
      cadence: "One-time",
      state: "Quote",
      rateEditable: false,
    });
  }

  if (state.services.implementation) {
    lines.push({
      id: "implementation",
      group: "One-time",
      item: "Implementation",
      scope: "Project",
      qty: "1",
      numericQty: 1,
      unit: "one-time",
      impactLevel: "medium",
      cadence: "One-time",
      state: "Known",
      rateEditable: true,
    });
  }

  if (state.services.training) {
    lines.push({
      id: "training",
      group: "One-time",
      item: "Training & onboarding",
      scope: "Team",
      qty: "1",
      numericQty: 1,
      unit: "one-time",
      impactLevel: "low",
      cadence: "One-time",
      state: "Known",
      rateEditable: true,
    });
  }

  if (state.services.dataMigration) {
    lines.push({
      id: "data-migration",
      group: "One-time",
      item: "Data migration",
      scope: "Archive",
      qty: String(state.dataSources),
      numericQty: state.dataSources,
      unit: "sources",
      impactLevel: "medium",
      cadence: "One-time",
      state: "Known",
      rateEditable: true,
    });
  }

  if (state.services.advisory) {
    lines.push({
      id: "advisory-services",
      group: "One-time",
      item: "Advisory services",
      scope: "Engagement",
      qty: "1",
      numericQty: 1,
      unit: "SOW",
      impactLevel: "medium",
      cadence: "One-time",
      state: "Quote",
      rateEditable: false,
    });
  }

  if (state.supportTier !== "Standard support (included)") {
    lines.push({
      id: "support-tier",
      group: "Recurring",
      item: state.supportTier,
      scope: "Support SLA",
      qty: "1",
      numericQty: 1,
      unit: "contract",
      impactLevel: "medium",
      cadence: state.billingCadence,
      state: "Quote",
      rateEditable: false,
    });
  }

  lines.push({
    id: "taxes",
    group: "Tax",
    item: "Taxes",
    scope: "Jurisdiction",
    qty: "—",
    numericQty: 0,
    unit: "—",
    impactLevel: "none",
    cadence: "—",
    state: "Excluded",
    rateEditable: false,
  });

  return lines;
}

export interface SavedScenario {
  name: string;
  seats: number;
  endpoints: number;
  connectors: number;
  quoteItemsCount: number;
  knownRecurringDisplay: string;
  oneTimeDisplay: string;
}

export interface StatusRegisterRow {
  label: string;
  status: string;
  badge?: string;
}

export const SOURCE_STATUS_REGISTER: StatusRegisterRow[] = [
  {
    label: "Unit rates",
    status: "User assumption",
    badge: "no Zoiko default",
  },
  { label: "Pricing registry", status: "Not connected" },
  { label: "Currency conversion (FX)", status: "Not applied" },
  { label: "Tax", status: "Excluded / unknown" },
  { label: "Discounts", status: "Not inferred" },
  { label: "AI Security & Governance", status: "Preview · not GA" },
  { label: "Model version", status: "0.9 draft" },
  { label: "Effective / review date", status: "Pending approval" },
];

export interface CostFaqItem {
  question: string;
  answer: string;
}

export const COST_FAQS: CostFaqItem[] = [
  {
    question: "What affects Zoiko Shield cost?",
    answer:
      "Cost is driven by your active seat count, protected endpoints/assets, connected catalog data sources, chosen optional capabilities (such as Compliance Control Plane or Detection & Response), deployment pattern, and any one-time implementation, migration, or support services.",
  },
  {
    question: "Is this a quote?",
    answer:
      "No. This builder prepares a structured scope summary and optional user-assumed subtotals for planning conversations. Binding pricing, applicable discounts, taxes, and contract terms are issued only through an authoritative quote.",
  },
  {
    question: "Why is a price missing?",
    answer:
      "The public pricing registry is not connected to unapproved placeholder rates. Items without an approved rate or items requiring custom scoping (such as Managed SOC, Advisory, or dedicated deployment) stay labeled “Requires quote” and are never treated as zero.",
  },
  {
    question: "What counts as an integration?",
    answer:
      "Pre-built connectors from the approved catalog are counted as standard connectors in your recurring scope. Custom or non-standard sources not in the catalog require a separate technical scoping and one-time build review.",
  },
  {
    question: "Are taxes included?",
    answer:
      "No. Taxes are excluded and not calculated here because tax treatment depends on your confirmed contracting market, legal entity, and applicable exemptions on a formal quote.",
  },
  {
    question: "How do add-ons affect cost?",
    answer:
      "Optional add-ons such as Compliance Control Plane or Detection & Response add their own scoped unit lines (per seat or per endpoint) alongside Core platform, while Preview or service items remain separated so optional scope is never hidden.",
  },
  {
    question: "Can I estimate an expansion?",
    answer:
      "Yes. Set Customer status to Existing customer in the Context resolver and use Scenario comparison to save a baseline and compare incremental seats, endpoints, or connectors against your contract baseline.",
  },
];
