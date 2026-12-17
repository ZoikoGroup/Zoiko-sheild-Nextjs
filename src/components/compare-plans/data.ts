/**
 * Registry-style data for the Compare Plans page.
 * Every matrix cell carries an explicit state — never an implied checkmark.
 */

export type PlanId = "starter" | "growth" | "enterprise" | "managed";

export type CellState =
  | "included"
  | "limited"
  | "addon"
  | "custom"
  | "depends"
  | "preview"
  | "unavailable"
  | "unknown";

export interface Plan {
  id: PlanId;
  family: "Platform" | "Enterprise" | "Managed";
  name: string;
  shortMode: string;
  audience: string;
  purchaseMode: string;
  priceHeading: string;
  priceBasis: string;
  highlights: string[];
  caveat: string;
  cta: { label: string; href: string; tone: "red" | "navy" };
  matrixCta: string;
}

export const PLANS: Plan[] = [
  {
    id: "starter",
    family: "Platform",
    name: "Platform Starter",
    shortMode: "Self-service",
    audience:
      "For SMB & growth teams that want a simpler, self-directed starting point with a clear expansion route.",
    purchaseMode: "Self-service · published pricing",
    priceHeading: "Self-service purchase",
    priceBasis: "Price basis: per protected unit / month · see current pricing",
    highlights: [
      "Core detection & monitoring at approved scope",
      "Standard connector library",
      "Self-guided onboarding",
    ],
    caveat: "Response is governed/read-level; managed remediation requires a higher path.",
    cta: { label: "Start", href: "/sign-in?plan=starter", tone: "red" },
    matrixCta: "Start",
  },
  {
    id: "growth",
    family: "Platform",
    name: "Platform Growth",
    shortMode: "Controlled · request pricing",
    audience:
      "For mid-market teams scaling integrations, governance, and support as complexity increases.",
    purchaseMode: "Controlled · request pricing",
    priceHeading: "Request pricing",
    priceBasis: "Price basis: scope + integrations + assurance tier",
    highlights: [
      "Investigation & correlation depth",
      "Continuous control testing included",
      "API & webhooks access",
    ],
    caveat: "Dedicated / isolated deployment is a qualified Enterprise route.",
    cta: { label: "Request pricing", href: "/contact?topic=pricing&plan=growth", tone: "navy" },
    matrixCta: "Request",
  },
  {
    id: "enterprise",
    family: "Enterprise",
    name: "Enterprise",
    shortMode: "Sales-led · custom quote",
    audience:
      "For enterprise & regulated buyers needing qualified deployment, governance, and procurement-grade scope.",
    purchaseMode: "Sales-led · custom quote",
    priceHeading: "Custom quote",
    priceBasis: "Price basis: qualified scope, deployment & terms",
    highlights: [
      "Dedicated / isolated deployment options (qualified)",
      "Advanced governance, RBAC & dual control",
      "Custom integrations & private connectivity",
    ],
    caveat: "Data residency & key control are qualified per region/contract — not a blanket claim.",
    cta: { label: "Talk to Sales", href: "/book-a-demo?plan=enterprise", tone: "navy" },
    matrixCta: "Talk to Sales",
  },
  {
    id: "managed",
    family: "Managed",
    name: "Managed Service",
    shortMode: "Sales-led · custom quote",
    audience:
      "For teams that want Zoiko to operate contracted security functions under customer authority.",
    purchaseMode: "Sales-led · custom quote",
    priceHeading: "Custom quote",
    priceBasis: "Price basis: service scope, cadence & coverage",
    highlights: [
      "Managed detection & response deliverables",
      "Service team operates agreed functions",
      "Platform support included with service",
    ],
    caveat:
      "Customer retains ultimate business & legal accountability; provider operates contracted scope.",
    cta: { label: "Talk to Sales", href: "/book-a-demo?plan=managed", tone: "navy" },
    matrixCta: "Talk to Sales",
  },
];

export const PLAN_BY_ID = Object.fromEntries(PLANS.map((p) => [p.id, p])) as Record<PlanId, Plan>;

/* ------------------------------------------------------------------ */
/* Commercial context                                                  */
/* ------------------------------------------------------------------ */

export interface Option {
  value: string;
  label: string;
}

export const REGIONS: Option[] = [
  { value: "us", label: "United States" },
  { value: "ca", label: "Canada" },
  { value: "uk", label: "United Kingdom" },
  { value: "eu", label: "European Union" },
  { value: "au", label: "Australia" },
  { value: "in", label: "India" },
];

export const CURRENCIES: Option[] = [
  { value: "usd", label: "USD ($)" },
  { value: "cad", label: "CAD (C$)" },
  { value: "gbp", label: "GBP (£)" },
  { value: "eur", label: "EUR (€)" },
  { value: "aud", label: "AUD (A$)" },
  { value: "inr", label: "INR (₹)" },
];

export const BUYER_TYPES: Option[] = [
  { value: "smb", label: "SMB & Growth" },
  { value: "mid-market", label: "Mid-Market" },
  { value: "enterprise", label: "Enterprise" },
  { value: "msp", label: "Managed Service Provider" },
  { value: "government", label: "Government & Regulated" },
];

export const CUSTOMER_STATUS: Option[] = [
  { value: "no", label: "No — new evaluation" },
  { value: "yes", label: "Yes — existing customer" },
];

export const OPERATING_PREFERENCES: Option[] = [
  { value: "not-sure", label: "Not sure" },
  { value: "platform", label: "Platform / self-directed" },
  { value: "managed", label: "Managed service" },
  { value: "hybrid", label: "Hybrid / qualified" },
];

export const labelOf = (options: Option[], value: string) =>
  options.find((o) => o.value === value)?.label ?? value;

/* ------------------------------------------------------------------ */
/* Comparison matrix                                                   */
/* ------------------------------------------------------------------ */

export type Cell = [CellState, string];

export interface MatrixRow {
  id: string;
  label: string;
  sub: string;
  footnote?: number;
  detail: string;
  cells: Record<PlanId, Cell>;
}

export interface MatrixGroup {
  id: string;
  title?: string;
  link?: { label: string; href: string };
  rows: MatrixRow[];
}

export const MATRIX: MatrixGroup[] = [
  {
    id: "path",
    rows: [
      {
        id: "operating-model",
        label: "Operating model",
        sub: "Who operates the platform.",
        detail:
          "Operating model is a separate dimension, not a tier. Accountability for each model is set out in the Operating Model table below. Source: Product registry · effective current.",
        cells: {
          starter: ["included", "Platform / self-directed"],
          growth: ["included", "Platform / self-directed"],
          enterprise: ["depends", "Platform or hybrid (RACI)"],
          managed: ["included", "Managed under customer authority"],
        },
      },
      {
        id: "commercial-availability",
        label: "Commercial availability",
        sub: "How this path is bought.",
        detail:
          "Self-service is shown only where a live checkout exists for your market. Controlled and sales-led paths route to a qualified quote. Source: Pricing Registry.",
        cells: {
          starter: ["included", "Self-service"],
          growth: ["limited", "Controlled / request"],
          enterprise: ["custom", "Sales-led quote"],
          managed: ["custom", "Sales-led quote"],
        },
      },
    ],
  },
  {
    id: "coverage",
    title: "Coverage & scope",
    link: { label: "View in Features", href: "/pricing-features" },
    rows: [
      {
        id: "protected-units",
        label: "Protected units",
        sub: "Exact commercial unit definition.",
        footnote: 1,
        detail:
          "Counted per the commercial unit definition in your order form. Published tiers apply to Starter; other paths are scoped to agreement. Source: Entitlement Registry · effective current.",
        cells: {
          starter: ["limited", "Per published tier"],
          growth: ["included", "Scoped to agreement"],
          enterprise: ["custom", "Qualified scope"],
          managed: ["custom", "Service scope"],
        },
      },
      {
        id: "environments",
        label: "Environments",
        sub: "Cloud / hybrid / on-prem supported modes.",
        detail:
          "Only supported modes are listed. On-prem collection requires qualification on Enterprise. Source: Deployment registry.",
        cells: {
          starter: ["limited", "Standard SaaS"],
          growth: ["included", "SaaS + hybrid connectors"],
          enterprise: ["included", "Qualified modes"],
          managed: ["included", "Per service scope"],
        },
      },
      {
        id: "regions",
        label: "Regions / availability",
        sub: "Market and release-state availability.",
        footnote: 4,
        detail:
          "Availability depends on your market and the release state for your cohort. Nothing is generalized to all buyers. Source: Market Availability Registry.",
        cells: {
          starter: ["depends", "By market"],
          growth: ["depends", "By market"],
          enterprise: ["included", "Broad, qualified"],
          managed: ["depends", "By market & coverage"],
        },
      },
    ],
  },
  {
    id: "secops",
    title: "Security operations",
    link: { label: "View in Features", href: "/pricing-features" },
    rows: [
      {
        id: "detection",
        label: "Detection & monitoring",
        sub: "Availability and approved scope.",
        detail:
          "Detection content and monitoring scope by path. Managed monitoring coverage hours are defined in the service contract. Source: Product registry.",
        cells: {
          starter: ["included", "Core scope"],
          growth: ["included", "Expanded scope"],
          enterprise: ["included", "Full scope"],
          managed: ["included", "Managed per contract"],
        },
      },
      {
        id: "investigation",
        label: "Investigation & context",
        sub: "Correlation / investigation depth.",
        detail:
          "Correlation depth, entity context, and investigation tooling. Managed investigation is analyst-led under agreed playbooks. Source: Product registry.",
        cells: {
          starter: ["limited", "Basic correlation"],
          growth: ["included", "Deeper correlation"],
          enterprise: ["included", "Advanced"],
          managed: ["included", "Analyst-led"],
        },
      },
      {
        id: "response",
        label: "Response / remediation",
        sub: "Read-only, governed, or managed.",
        footnote: 2,
        detail:
          "Read-only means visibility without action; governed action requires approval; managed response is a contracted service deliverable, separate from product support. Source: Product + Support Registry.",
        cells: {
          starter: ["limited", "Governed / read-level"],
          growth: ["included", "Governed action"],
          enterprise: ["included", "Governed + dual control"],
          managed: ["custom", "Managed response (contracted)"],
        },
      },
    ],
  },
  {
    id: "assurance",
    title: "Continuous assurance",
    link: { label: "View in Features", href: "/pricing-features" },
    rows: [
      {
        id: "control-testing",
        label: "Continuous control testing",
        sub: "Included / limited / add-on / custom.",
        footnote: 3,
        detail:
          "Supports control assurance and audit readiness. It is not a compliance certification. Source: Product + Legal.",
        cells: {
          starter: ["addon", "Available as add-on"],
          growth: ["included", "Included"],
          enterprise: ["included", "Included"],
          managed: ["addon", "Eligible add-on"],
        },
      },
      {
        id: "evidence",
        label: "Evidence & lineage",
        sub: "Collection scope and source integrations.",
        detail: "Evidence sources and lineage retention by path. Source: Product registry.",
        cells: {
          starter: ["limited", "Standard sources"],
          growth: ["included", "Expanded sources"],
          enterprise: ["included", "Full + custom"],
          managed: ["depends", "Per service scope"],
        },
      },
      {
        id: "framework-mapping",
        label: "Framework mapping",
        sub: "Supported mapping capability.",
        detail:
          "Mapping supports your assurance work; specific frameworks may require qualification. No certification is implied. Source: Product + Legal.",
        cells: {
          starter: ["depends", "Core frameworks"],
          growth: ["included", "Standard set"],
          enterprise: ["custom", "Qualified packs"],
          managed: ["depends", "Per service scope"],
        },
      },
      {
        id: "audit-export",
        label: "Audit package / export",
        sub: "Included formats and limits.",
        detail: "Export formats and package limits by path. Source: Product registry.",
        cells: {
          starter: ["limited", "Standard export"],
          growth: ["included", "Included formats"],
          enterprise: ["included", "Full + custom"],
          managed: ["limited", "Service reports"],
        },
      },
    ],
  },
  {
    id: "integrations",
    title: "Integrations",
    link: { label: "View in Integrations", href: "/integrations" },
    rows: [
      {
        id: "standard-connectors",
        label: "Standard connectors",
        sub: "From the current Integration Registry.",
        detail:
          "A connector being supported does not mean it is commercially included in every plan. Counts come from the current Integration Registry.",
        cells: {
          starter: ["included", "Standard library"],
          growth: ["included", "Standard library"],
          enterprise: ["included", "Standard library"],
          managed: ["included", "Standard library"],
        },
      },
      {
        id: "custom-integration",
        label: "Custom integration",
        sub: "Eligibility / qualification.",
        detail: "Custom work carries qualification and is scoped separately. Source: Integration Registry.",
        cells: {
          starter: ["unavailable", "Not offered"],
          growth: ["addon", "Eligible"],
          enterprise: ["custom", "Qualified"],
          managed: ["custom", "Qualified"],
        },
      },
      {
        id: "api",
        label: "API & webhooks",
        sub: "Availability and limits if approved.",
        detail: "Rate limits and webhook quotas are listed in the developer documentation. Source: Product registry.",
        cells: {
          starter: ["limited", "Rate-limited"],
          growth: ["included", "Standard limits"],
          enterprise: ["included", "Higher limits"],
          managed: ["limited", "Read access"],
        },
      },
      {
        id: "sso",
        label: "SSO / SCIM",
        sub: "Availability and dependencies.",
        detail: "SSO requires a supported identity provider. SCIM provisioning depends on SSO. Source: Product registry.",
        cells: {
          starter: ["depends", "SSO add-on"],
          growth: ["included", "SSO + SCIM"],
          enterprise: ["included", "SSO + SCIM"],
          managed: ["included", "SSO + SCIM"],
        },
      },
      {
        id: "private-connectivity",
        label: "Private connectivity",
        sub: "Private Link / VPN / isolated route.",
        detail: "Private routes are qualified per cloud and region. Source: Deployment registry.",
        cells: {
          starter: ["unavailable", "Not offered"],
          growth: ["unavailable", "Not offered"],
          enterprise: ["custom", "Qualified"],
          managed: ["custom", "Qualified"],
        },
      },
    ],
  },
  {
    id: "deployment",
    title: "Deployment & data",
    link: { label: "View in Enterprise", href: "/pricing/enterprise" },
    rows: [
      {
        id: "tenant-model",
        label: "Tenant model",
        sub: "Shared / dedicated / isolated.",
        footnote: 4,
        detail: "Only modes that are actually supported are shown. Dedicated and isolated modes need approval. Source: Deployment registry.",
        cells: {
          starter: ["included", "Shared SaaS"],
          growth: ["included", "Shared SaaS"],
          enterprise: ["custom", "Dedicated / isolated"],
          managed: ["included", "Shared SaaS"],
        },
      },
      {
        id: "residency",
        label: "Data residency",
        sub: "Region / contract qualification.",
        footnote: 4,
        detail: "Residency is a region / contract qualification and is never a blanket claim. Options are confirmed per deal. Source: Deployment + Market Availability Registry.",
        cells: {
          starter: ["depends", "By market"],
          growth: ["depends", "By market"],
          enterprise: ["custom", "Qualified"],
          managed: ["depends", "By market"],
        },
      },
      {
        id: "encryption",
        label: "Encryption / key control",
        sub: "Verified options only.",
        detail: "Standard encryption at rest and in transit. Customer key-control options are qualified on Enterprise. Source: Security registry.",
        cells: {
          starter: ["included", "Standard"],
          growth: ["included", "Standard"],
          enterprise: ["custom", "Key-control options"],
          managed: ["included", "Standard"],
        },
      },
      {
        id: "retention",
        label: "Retention",
        sub: "Base vs add-on / custom.",
        detail: "Base retention window by path. Extended retention is listed only where it is commercially available. Source: Pricing Registry.",
        cells: {
          starter: ["limited", "Base window"],
          growth: ["addon", "Extendable"],
          enterprise: ["custom", "Custom"],
          managed: ["addon", "Extendable"],
        },
      },
    ],
  },
  {
    id: "support",
    title: "Support & services",
    link: { label: "View in Support", href: "/support-center" },
    rows: [
      {
        id: "channels",
        label: "Support channels",
        sub: "Only where entitlement supports.",
        footnote: 2,
        detail: "Channels are shown by actual entitlement, never as a generic \"Priority Support\" label. Source: Support Registry.",
        cells: {
          starter: ["limited", "Portal / email"],
          growth: ["included", "+ chat"],
          enterprise: ["included", "+ phone"],
          managed: ["included", "Service desk + phone"],
        },
      },
      {
        id: "coverage-hours",
        label: "Coverage hours",
        sub: "Exact approved coverage.",
        detail: "Coverage hours are the approved support hours. Managed coverage is defined by the service contract. Source: Support Registry.",
        cells: {
          starter: ["limited", "Business hours"],
          growth: ["included", "Extended"],
          enterprise: ["included", "24×7 qualified"],
          managed: ["custom", "Per service contract"],
        },
      },
      {
        id: "response-targets",
        label: "Response targets",
        sub: "Contract-authorized only.",
        detail: "Response targets link to severity definitions. Contract SLAs apply only where they are signed. Source: Support Registry.",
        cells: {
          starter: ["depends", "Standard targets"],
          growth: ["included", "Tiered targets"],
          enterprise: ["custom", "Contract SLA"],
          managed: ["custom", "Contract SLA"],
        },
      },
      {
        id: "onboarding",
        label: "Onboarding",
        sub: "Self / standard / assisted / custom.",
        detail: "Onboarding motion by path. Source: Services registry.",
        cells: {
          starter: ["limited", "Self-guided"],
          growth: ["included", "Standard assisted"],
          enterprise: ["custom", "Custom"],
          managed: ["included", "Service transition"],
        },
      },
      {
        id: "tam",
        label: "Customer success / TAM",
        sub: "Only if included.",
        detail: "Named roles appear only where they are included in the entitlement. Source: Support Registry.",
        cells: {
          starter: ["unavailable", "Not included"],
          growth: ["depends", "Pooled"],
          enterprise: ["included", "Named"],
          managed: ["included", "Named service lead"],
        },
      },
    ],
  },
  {
    id: "commercial",
    title: "Commercial terms",
    link: { label: "View in How Pricing Works", href: "/how-pricing-works" },
    rows: [
      {
        id: "price-basis",
        label: "Price basis",
        sub: "Required whenever price appears.",
        footnote: 5,
        detail: "A price renders only where a current public offer is authoritative for your context. Otherwise you see a qualification route. Source: Pricing Registry.",
        cells: {
          starter: ["included", "Per unit / month"],
          growth: ["limited", "Scope-based quote"],
          enterprise: ["custom", "Qualified quote"],
          managed: ["custom", "Service scope quote"],
        },
      },
      {
        id: "billing",
        label: "Billing interval",
        sub: "Approved intervals only.",
        detail: "Only approved billing intervals are listed. Source: Pricing Registry.",
        cells: {
          starter: ["included", "Monthly / annual"],
          growth: ["included", "Annual"],
          enterprise: ["custom", "Per order form"],
          managed: ["custom", "Per order form"],
        },
      },
      {
        id: "commitment",
        label: "Minimum commitment",
        sub: "Disclosed if public / approved.",
        detail: "Minimum commitments are shown where they are public or approved. Source: Pricing Registry.",
        cells: {
          starter: ["included", "None"],
          growth: ["depends", "Annual term"],
          enterprise: ["custom", "Per agreement"],
          managed: ["custom", "Per agreement"],
        },
      },
      {
        id: "self-service",
        label: "Self-service purchase",
        sub: "Only if genuinely live.",
        detail: "Shown as live only where checkout is live for your market. Source: Pricing Registry.",
        cells: {
          starter: ["included", "Live"],
          growth: ["unavailable", "Sales-led"],
          enterprise: ["unavailable", "Sales-led"],
          managed: ["unavailable", "Sales-led"],
        },
      },
      {
        id: "trial",
        label: "Trial",
        sub: "Only if available for your plan / market.",
        detail: "Trials depend on plan and market. Where the registry has no record, the cell shows Unknown and nothing is assumed.",
        cells: {
          starter: ["depends", "Where available"],
          growth: ["depends", "Where available"],
          enterprise: ["unknown", "Confirm with sales"],
          managed: ["unknown", "Confirm with sales"],
        },
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Footnotes (Procurement notes)                                       */
/* ------------------------------------------------------------------ */

export const FOOTNOTES: { n: number; title: string; body: string; source: string }[] = [
  {
    n: 1,
    title: "Protected units.",
    body: "Counted per the exact commercial unit definition — not a generic \"assets\" or \"endpoints\" shorthand where counting differs.",
    source: "Source: Entitlement Registry · effective current.",
  },
  {
    n: 2,
    title: "Response capability.",
    body: "Shown as read-only, governed action, or managed response. Managed response is a service deliverable, separate from product support.",
    source: "Source: Product + Support Registry.",
  },
  {
    n: 3,
    title: "Assurance tooling.",
    body: "Supports control assurance and audit readiness. Not a compliance certification; no \"compliant\" claim without Legal approval.",
    source: "Source: Product + Legal.",
  },
  {
    n: 4,
    title: "Data residency.",
    body: "A region / contract qualification. No blanket residency claim renders; options are confirmed per deal.",
    source: "Source: Deployment + Market Availability Registry.",
  },
  {
    n: 5,
    title: "Pricing state.",
    body: "A price renders only where a current public offer is authoritative for your context; otherwise a qualification route is shown — never a fabricated range.",
    source: "Source: Pricing Registry.",
  },
  {
    n: 6,
    title: "Preview / limited availability.",
    body: "Reflects actual commercial / release state for a cohort and is not generalized to all buyers.",
    source: "Source: Product release state.",
  },
];
