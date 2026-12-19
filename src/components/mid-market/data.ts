// Static content for the Mid-Market evaluation page.

export const NOT_SURE = "Not sure";

export const PERSONAS = ["New buyer", "Existing customer", NOT_SURE] as const;
export type Persona = (typeof PERSONAS)[number];

/** Route hint under the persona chips — routing only; no size or market is inferred. */
export const PERSONA_ROUTE: Record<Persona, { label: string; href: string }> = {
  "New buyer": { label: "Compare suitable plans", href: "/compare-plans?source=mid-market" },
  "Existing customer": { label: "Expand, reduce or renew through your account", href: "#existing-customers" },
  [NOT_SURE]: { label: "Find a neutral next step", href: "#growth-fit" },
};

export const GROWTH_FIT = [
  ["One team and few dependencies", "Lean-team needs may still be appropriate.", "SMB & Growth or Compare Plans"],
  ["Several functional teams", "Ownership, handoff and governance may matter.", "Explore roles & workflow needs"],
  ["New endpoint, identity or cloud scope", "Review integration and coverage categories.", "Check prerequisites & compare plans"],
  ["Evidence requests becoming recurring", "Evaluate repeatable evidence operations.", "Continuous Assurance information"],
  ["More complex response decisions", "Authority and accountability need review.", "Managed Defense / governed response"],
  ["Need leadership alignment", "Clarify cadence, responsibility and output.", "Advisory route if suitable"],
  ["New jurisdiction or isolation need", "A requested constraint, not confirmed support.", "Enterprise / architecture review"],
  ["Existing account scope changing", "Your current contract is authoritative.", "Authenticated account team"],
  ["Uncertain or mixed signals", "No forced selection.", "Review comparison or discuss"],
] as const;

export const PRIORITIES = [
  {
    key: "defense",
    title: "Coordinate security operations",
    pill: "Managed Defense — scope by agreement",
    body: "Review detection, investigation and governed response as environments multiply — with authority and supported integrations verified.",
    points: ["Observe, approve and act kept separate", "No default action authority or plan inclusion", "No automated response implied"],
    href: "/managed-defense",
  },
  {
    key: "assurance",
    title: "Establish evidence & assurance",
    pill: "Continuous Assurance — scope by agreement",
    body: "Evaluate repeatable monitoring, control and evidence operations and assessment workflows — with no guaranteed certification.",
    points: ["Evidence scope & limitations shown", "Evidence is not certification", "Independent assurance route"],
    href: "/continuous-assurance",
  },
  {
    key: "advisory",
    title: "Align leadership & oversight",
    pill: "vCISO & Advisory — scope by agreement",
    body: "Clarify leadership scope, cadence and decision output as teams grow — with no assumed service bundle.",
    points: ["Responsibility & cadence defined", "Advisory scope, not operations", "No bundle assumed"],
    href: "/vciso-advisory",
  },
] as const;

/* ---------- Growth readiness brief ---------- */

export const BRIEF_OPTIONS = {
  team: [NOT_SURE, "Single security / IT team", "Several functional teams", "Central team + business-unit owners", "Outsourced operations + internal owner"],
  markets: [NOT_SURE, "United States", "United Kingdom", "European Union", "Canada", "Australia / New Zealand", "Multiple markets"],
  triggers: ["New teams", "New environments", "New control needs", "Service change"],
  environments: ["Endpoint", "Identity", "Cloud", "SaaS", "Other"],
  tooling: [NOT_SURE, "Keep existing tools — coexist", "Consolidate over time", "Replace specific tools", "No current tooling"],
  footprint: [NOT_SURE, "Small", "Moderate", "Large", "Varies by environment"],
  priorities: ["Coordinate security operations", "Establish evidence & assurance", "Align leadership & oversight"],
  transition: [NOT_SURE, "Coexist first, decide later", "Staged rollout by environment", "Pilot one team first"],
  evidence: [NOT_SURE, "Occasional requests", "Recurring requests", "Formal audit cycle"],
  timing: [NOT_SURE, "Exploring", "This quarter", "Next two quarters", "Later"],
} as const;

export interface BriefState {
  team: string;
  markets: string;
  triggers: string[];
  environments: string[];
  tooling: string;
  footprint: string;
  priorities: string[];
  transition: string;
  evidence: string;
  timing: string;
}

export const EMPTY_BRIEF: BriefState = {
  team: NOT_SURE,
  markets: NOT_SURE,
  triggers: [],
  environments: [],
  tooling: NOT_SURE,
  footprint: NOT_SURE,
  priorities: [],
  transition: NOT_SURE,
  evidence: NOT_SURE,
  timing: NOT_SURE,
};

/* ---------- Integration & transition ---------- */

export const READINESS_ITEMS = [
  { icon: "server", title: "Estate categories", q: "Which environments are in initial scope, and which are future needs?", owner: "Customer + Architecture" },
  { icon: "route", title: "Existing tooling", q: "Which integration types require read or write access?", owner: "Integration Registry + Security" },
  { icon: "user", title: "Identity / role ownership", q: "Who will administer, review and approve actions?", owner: "Customer + Identity" },
  { icon: "shield", title: "Data access & residency", q: "What data would be collected, where and for how long?", owner: "Privacy + Architecture" },
  { icon: "file", title: "Evidence lifecycle", q: "Which evidence is needed, who reviews it and what may be shared?", owner: "GRC / Trust" },
  { icon: "clock", title: "Change management", q: "Which team accepts impact, outage windows and rollback criteria?", owner: "Customer + Operations" },
] as const;

export const TRANSITION_STEPS = [
  { title: "Existing estate", body: "Current ownership & categories." },
  { title: "Inventory & review", body: "Dependency, authority & data review." },
  { title: "Validated scope", body: "Compatibility + signed scope — only after qualified evaluation.", accent: true },
  { title: "Readiness", body: "Acceptance criteria & approvals." },
  { title: "Staged rollout", body: "Only after authorization · pause / rollback.", accent: true },
  { title: "Review & grow", body: "Scope change → account / commercial." },
];

export const TRANSITION_DISTINCTIONS = [
  "Emerging need ≠ capability exists",
  "Coexistence before replacement",
  "No fixed duration promised",
  "No migration from this page",
];

/* ---------- Governance ---------- */

export const RESPONSIBILITIES = [
  ["Anonymous buyer", "Explore capabilities and prepare high-level needs.", "Cannot access accounts or evidence."],
  ["Customer security owner", "Approve intended policy and authority via an agreed workflow.", "Not granted by an inquiry."],
  ["Customer IT owner", "Review connector, integration, rollout and rollback conditions.", "No connection from a public page."],
  ["Customer GRC", "Confirm control objectives and evidence review.", "No certification guarantee."],
  ["Zoiko architecture", "Evaluate compatibility, deployment and requirements.", "Only verified scope may be offered."],
  ["Zoiko commercial", "Discuss scope, services and pricing records.", "No security authorization or unsanctioned quote."],
  ["Zoiko operations / service", "Perform contracted tasks under explicit authority.", "SLA and permissions require valid records."],
  ["AI-related capability", "Disclose approved purpose and decision rights.", "No unrestricted autonomy, data use or approval implied."],
] as const;

export type ProofState = "Public" | "Request access";

export const PROOF_CARDS: {
  title: string;
  state: ProofState;
  body: string;
  meta: string;
  link: { label: string; href: string };
}[] = [
  {
    title: "Security Practices",
    state: "Public",
    body: "Approved description of controls and posture, with its scope and current state.",
    meta: "Owner: Security · Current version",
    link: { label: "View description", href: "/security-trust-center" },
  },
  {
    title: "Evidence & Assurance",
    state: "Request access",
    body: "Approved evidence with scope, owner and date — proof scope and limitations stated, no certification inferred.",
    meta: "Owner: Trust / GRC · Access verified each request",
    link: { label: "Request access", href: "/trust-center" },
  },
  {
    title: "Privacy & Data Handling",
    state: "Public",
    body: "How brief categories, bands and contact fields are used — no logs, audit artifacts or personal data collected here.",
    meta: "Owner: Privacy / Legal · Current",
    link: { label: "View information", href: "/privacy-data-protection" },
  },
];

/* ---------- Commercial drivers ---------- */

export const DRIVER_TAG_STYLES = {
  green: "bg-[#E2F0E6] text-[#2E7D4F]",
  blue: "bg-[#E1ECF5] text-[#2F5D7F]",
  amber: "bg-[#F6E6C2] text-[#9A6B12]",
  purple: "bg-[#ECE6F5] text-[#5E4A8A]",
} as const;

export const COST_DRIVERS: { tag: string; tone: keyof typeof DRIVER_TAG_STYLES; title: string; body: string; source: string }[] = [
  { tag: "Core", tone: "green", title: "Core platform", body: "Which approved baseline is included for your context.", source: "Plan + entitlement" },
  { tag: "Coverage", tone: "blue", title: "Coverage units", body: "What changes as protected coverage expands or contracts.", source: "Pricing unit registry" },
  { tag: "Capability", tone: "blue", title: "Capabilities", body: "Included, conditional or optional — with current state.", source: "Features / Add-ons" },
  { tag: "Usage", tone: "amber", title: "Evidence & usage", body: "How retention or data volumes may affect scope.", source: "Pricing / retention" },
  { tag: "Setup", tone: "blue", title: "Integrations", body: "Approved setup and support that affect scope.", source: "Architecture + commercial" },
  { tag: "Deploy", tone: "blue", title: "Deployment", body: "Change constraints validated before commitment.", source: "Architecture / market" },
  { tag: "Service", tone: "purple", title: "Services & support", body: "Recurring vs one-time, and who owns the work.", source: "Services / SLA contract" },
  { tag: "Terms", tone: "green", title: "Contract changes", body: "Subject to executed terms and effective dates.", source: "Commercial / legal" },
];

export const PRICING_TOOLS = [
  { title: "Estimate Cost", body: "Approved inputs.", href: "/pricing#tools-title" },
  { title: "ROI Calculator", body: "Indicative only.", href: "/pricing#value-title" },
  { title: "Total Cost (TCO)", body: "Horizons & assumptions.", href: "/pricing#value-title" },
  { title: "Pricing FAQ", body: "Definitions.", href: "/pricing#pricing-faq-title" },
];

export const PROCUREMENT_MATERIALS = [
  "Capability & integration review against approved records and prerequisites",
  "Shared-responsibility, security, privacy and AI guidance (public vs restricted)",
  "Requirements, roles, review owner and evidence-request channels",
  "Security incidents route to Support / disclosure — never a sales inquiry",
];

/* ---------- Roadmap ---------- */

export const ROADMAP = [
  { title: "Explore", body: "No sales gate" },
  { title: "Prepare brief", body: "Buyer chooses to send" },
  { title: "Validate", body: "Compatibility & authority", gate: true },
  { title: "Agree scope", body: "Authorized terms" },
  { title: "Readiness", body: "Pilot / rollout sign-off" },
  { title: "Review & grow", body: "Validate changed scope", gate: true },
];

/* ---------- Existing customers ---------- */

export const ACCOUNT_ACTIONS = [
  {
    key: "expand",
    title: "Expand",
    points: ["Sign in → authorized account", "Baseline vs delta review", "Add-ons eligibility & dependencies", "No automatic activation"],
  },
  {
    key: "reduce",
    title: "Reduce",
    points: ["Downstream impact review", "Retention & effective date", "Authorized change process", "Symmetric — no retention dark pattern"],
  },
  {
    key: "renew",
    title: "Renew / end",
    points: ["Account + contract route", "Privacy / legal channel", "Clear terms & dates", "No public renewal or deletion"],
  },
] as const;

/* ---------- Inquiry ---------- */

export const INQUIRY_OPTIONS = {
  intent: [
    "Compare plans for a growing organization",
    "Integration & coexistence review",
    "Operating path evaluation (defense / assurance / advisory)",
    "Pricing & commercial scope",
    "Existing customer expansion / change",
  ],
  role: ["Prefer not to say", "Security leadership", "IT / platform owner", "GRC / compliance", "Finance / procurement", "Executive sponsor"],
  market: [NOT_SURE, "United States", "United Kingdom", "European Union", "Canada", "Australia / New Zealand", "Multiple markets"],
};

/* ---------- FAQ ---------- */

export const FAQS = [
  {
    q: "Is Mid-Market a separate plan?",
    a: "No. It's a buyer-guidance destination for expanding organizations — not a commercial tier, entitlement or offer, and it defines no employee threshold. Compare only the plan records approved for your context, and a smaller or unchanged scope is always a valid choice.",
  },
  {
    q: "Must we replace our existing tools?",
    a: "No. Coexistence is evaluated before any replacement. Integration types, required access and prerequisites come from the Integration Registry, and any staged rollout happens only after authorization — with pause and rollback criteria agreed by your owners.",
  },
  {
    q: "Can we choose different services as we grow?",
    a: "Yes. Managed Defense, Continuous Assurance and vCISO & Advisory are independent paths, each evaluated on its own scope and terms. None is a prerequisite for another, there's no forced bundle, and no path is ranked as \"more mature.\"",
  },
  {
    q: "Can we calculate our price here?",
    a: "No amount is invented on this page. It shows what moves cost as scope changes; actual amounts, basis, limits, taxes and terms come from the pricing registry and the approved calculators, where unknowns stay as unknowns rather than assumed zero.",
  },
  {
    q: "Does this prove compliance?",
    a: "No. Evidence and assurance information is shown with its scope, owner and limitations, and evidence is not certification. Control objectives and evidence sufficiency are confirmed by your GRC owners and, where applicable, an independent assessor.",
  },
  {
    q: "Can an existing customer change scope?",
    a: "Yes — through your authorized account, not this page. Expansion, reduction and renewal follow a contract-aware process where your current contract and entitlements are authoritative, reductions are as easy as expansions, and nothing activates automatically.",
  },
];
