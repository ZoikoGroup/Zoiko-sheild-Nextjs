// Static content for the Government & Regulated evaluation page.

export const PERSONAS = [
  "Government body",
  "Regulated organization",
  "Supplier / contractor",
  "Existing organization",
  "Not sure",
] as const;
export type Persona = (typeof PERSONAS)[number];

/** Route hint shown under the persona chips — routing only, never an eligibility signal. */
export const PERSONA_ROUTE: Record<Persona, { label: string; href: string }> = {
  "Government body": { label: "Start with a requirements brief", href: "#requirements-brief" },
  "Regulated organization": { label: "Capture requested outcomes in a brief", href: "#requirements-brief" },
  "Supplier / contractor": { label: "Review procurement qualification", href: "#procurement" },
  "Existing organization": { label: "Use your authorized account or support path", href: "/sign-in" },
  "Not sure": { label: "Find a neutral next step", href: "#buyer-fit" },
};

export const BUYER_FIT = [
  ["Government mission owner", "Mission continuity and authorization may require review.", "Requirements brief — no public agency claim"],
  ["Regulated commercial organization", "Obligations vary with your activities and location.", "Capture requested outcomes — legal review is yours"],
  ["Government supplier / contractor", "Contract-specific requirements, not inherited status.", "Specialist & procurement qualification"],
  ["Security operations pressure", "Response authority and controlled change matter.", "Evaluate Managed Defense"],
  ["Audit / evidence pressure", "Proof scope, ownership and reviewer access matter.", "Evaluate Continuous Assurance"],
  ["Leadership & governance need", "Risk decisions and oversight cadence need clarity.", "Evaluate vCISO & Advisory"],
  ["Restricted deployment constraints", "Data handling, location and access need verification.", "Architecture & privacy review"],
  ["No special constraints", "A standard comparison or segment path may fit.", "Compare Plans — no forced redirect"],
] as const;

export const OPERATING_PATHS = [
  {
    key: "defense",
    title: "Managed Defense",
    body: "Review detection, investigation, escalation and governed response — validating permissions, service scope and continuity impact.",
    points: ["Action authority verified, never assumed", "No autonomous response claim", "No blanket SLA on this page"],
    href: "/managed-defense",
  },
  {
    key: "assurance",
    title: "Continuous Assurance",
    body: "Review monitoring, evidence and assessment workflows — not an assurance certification or a guaranteed audit result.",
    points: ["Evidence context, not a compliance verdict", "Control owner & reviewer access respected", "Mapping is not achieved status"],
    href: "/continuous-assurance",
  },
  {
    key: "advisory",
    title: "vCISO & Advisory",
    body: "Review leadership scope, cadence and responsibilities — with no delegation of legal or risk acceptance by default.",
    points: ["Advisory scope defined explicitly", "Risk acceptance stays with your authority", "Oversight cadence agreed, not assumed"],
    href: "/vciso-advisory",
  },
] as const;

/* ---------- Requirements brief ---------- */

export const NOT_SURE = "Not sure";

export const BRIEF_OPTIONS = {
  sector: [NOT_SURE, "Central / federal government", "State / regional / local government", "Defense-adjacent supplier", "Financial services", "Healthcare & life sciences", "Critical infrastructure / utilities", "Education & research", "Other regulated sector"],
  jurisdictions: [NOT_SURE, "United States", "United Kingdom", "European Union", "Canada", "Australia / New Zealand", "Multiple jurisdictions"],
  scope: ["Endpoint", "Identity", "Cloud", "SaaS", "On-prem", "Other"],
  deployment: [NOT_SURE, "Standard multi-tenant", "Region-restricted processing", "Isolated / dedicated environment", "Customer-managed keys"],
  stage: [NOT_SURE, "Early research", "Requirements definition", "Shortlist / validation", "Procurement", "Renewal / change"],
  outcomes: ["Managed Defense", "Continuous Assurance", "vCISO & Advisory"],
  evidence: [NOT_SURE, "Approved public description", "Independent attestation (access request)", "Framework mapping", "Official registry check"],
  authority: [NOT_SURE, "Internal risk owner", "Authorizing official / body", "Contracting officer / procurement", "Board / governance committee"],
  dataConstraints: ["Residency", "Sovereignty", "Isolation", "Key control", "Retention / exit"],
} as const;

export interface BriefState {
  sector: string;
  jurisdictions: string;
  scope: string[];
  deployment: string;
  stage: string;
  outcomes: string[];
  evidence: string;
  authority: string;
  dataConstraints: string[];
}

export const EMPTY_BRIEF: BriefState = {
  sector: NOT_SURE,
  jurisdictions: NOT_SURE,
  scope: [],
  deployment: NOT_SURE,
  stage: NOT_SURE,
  outcomes: [],
  evidence: NOT_SURE,
  authority: NOT_SURE,
  dataConstraints: [],
};

/* ---------- Requirements-to-evidence ---------- */

export const MODEL_STEPS = [
  { title: "Requested requirements", body: "Outcome, context & scope you identify." },
  { title: "Approved mapping", body: "Control / capability record and its limits." },
  { title: "Scoped evidence", body: "Source, issuer, subject, date, access, integrity." },
  { title: "Assessment review", body: "Independent result, limitations, residual risk." },
  { title: "Accountable decision", body: "You or your authorizing authority accept risk.", accent: true },
  { title: "Change / re-review", body: "Validate new scope; update evidence & decisions." },
] as const;

export const MODEL_DISTINCTIONS = [
  "Requested ≠ applicable law",
  "Mapped ≠ implemented",
  "Evidence ≠ assessment",
  "Assessment ≠ authorization",
  "Integrity ≠ control effectiveness",
];

/* ---------- Evidence ---------- */

export type EvidenceState = "Verified metadata" | "Restricted" | "Conditional" | "Confirm at source" | "Qualified review";

export const EVIDENCE_STATE_STYLES: Record<EvidenceState, string> = {
  "Verified metadata": "bg-[#E2F0E6] text-[#2E7D4F]",
  Restricted: "bg-[#EFE4CF] text-[#8A6A2E]",
  Conditional: "bg-[#F6E6C2] text-[#9A6B12]",
  "Confirm at source": "bg-[#F6DEDC] text-[#B3332E]",
  "Qualified review": "bg-[#F6E6C2] text-[#9A6B12]",
};

export const EVIDENCE_CARDS: {
  title: string;
  state: EvidenceState;
  body: string;
  limit: string;
  meta: string;
  link: { label: string; href: string };
}[] = [
  {
    title: "Security Practices",
    state: "Verified metadata",
    body: "Approved public description of controls and posture, with its exact scope.",
    limit: "No extrapolation to other products or deployments.",
    meta: "Issuer: Zoiko Security · Subject & period stated · Public",
    link: { label: "View description", href: "/security-trust-center" },
  },
  {
    title: "Independent Attestation",
    state: "Restricted",
    body: "Approved public metadata with an authorized access request — the subject and status are confirmed, never assumed.",
    limit: "No file locator or restricted metadata in public pages.",
    meta: "Issuer stated · Access verified each request",
    link: { label: "Request access", href: "/trust-center" },
  },
  {
    title: "Framework Mapping",
    state: "Conditional",
    body: "Requested reference topics mapped to approved control records, with the precise condition shown beside the claim.",
    limit: "No compliance, certified status or coverage %.",
    meta: "Mapped ≠ implemented · Review state shown",
    link: { label: "View mapping", href: "/framework-coverage" },
  },
  {
    title: "Evidence & Verification",
    state: "Verified metadata",
    body: "What integrity verification checks — and what it does not establish.",
    limit: "Integrity ≠ control effectiveness.",
    meta: "Owner: Trust · Method & limits stated",
    link: { label: "How verification works", href: "/verify-evidence" },
  },
  {
    title: "Official Registry Check",
    state: "Confirm at source",
    body: "Where a public catalog or registry applies, we link the authoritative source — never implying a listing without confirming subject and status.",
    limit: "No Zoiko status asserted from a third-party catalog.",
    meta: "Source: official issuer / registry",
    link: { label: "Check at source", href: "/trust-center" },
  },
  {
    title: "Customer Assessment",
    state: "Qualified review",
    body: "A qualified reviewer determines applicability and evidence sufficiency — recording gaps and exceptions.",
    limit: "Assessment is a scoped conclusion, not authorization.",
    meta: "Owner: your reviewer · Scope-specific",
    link: { label: "Discuss a review", href: "#discuss-requirements" },
  },
];

/* ---------- Deployment, data & residency ---------- */

export const RESIDENCY_ITEMS = [
  { icon: "globe", title: "Requested jurisdiction", q: "Which jurisdictions and rules need your review?", owner: "Customer / legal — no default from locale" },
  { icon: "server", title: "Hosting & processing", q: "Where do services, backups, logs and subprocessors process data?", owner: "Architecture + Privacy — verified scope & flow" },
  { icon: "shield", title: "Residency / sovereignty", q: "Which storage, processing, access and legal-exposure conditions matter?", owner: "Legal + Architecture — not equated terms" },
  { icon: "isolation", title: "Isolation", q: "Which boundaries, tenants, networks and workload constraints apply?", owner: "Security + Architecture — tested scope" },
  { icon: "user", title: "Identity & access", q: "Which operators and roles can access which data, and under what conditions?", owner: "Identity + approved policy" },
  { icon: "lock", title: "Encryption / keys", q: "What protection and key-control arrangement is required?", owner: "Architecture — verified service records" },
  { icon: "mail", title: "Retention / exit", q: "What retention, deletion, export, transfer or legal-hold requirements apply?", owner: "Privacy + contract — legal review" },
  { icon: "route", title: "Integration & change", q: "Which systems and approvals must be considered for compatibility?", owner: "Integration record — no connector promise" },
] as const;

export const SCOPE_PANEL = {
  customer: [
    { title: "Requested regions & environments", body: "Handling constraints you define" },
    { title: "Authorized data paths", body: "Storage, processing, transfer & backup — to review" },
  ],
  access: [
    { title: "Operators, roles & keys", body: "Who can access what, and when" },
    { title: "Subprocessors", body: "Verified scope, not assumed" },
  ],
};

/* ---------- Governance ---------- */

export const RESPONSIBILITIES = [
  ["Mission / business owner", "Define objectives, acceptable interruption and operating scope.", "Own organization decisions — not vendor marketing."],
  ["Security / system owner", "Validate integration, action scope and operational changes.", "No rights granted through a public form."],
  ["Privacy / data owner", "Review data handling, access, retention and transfer.", "Legal determination is outside this page."],
  ["Control owner / GRC", "Determine control applicability and evidence sufficiency.", "Mapping is not achieved status."],
  ["Assessor / auditor", "Evaluate within approved scope and method.", "Assessment ≠ authorization."],
  ["Risk / authorizing authority", "Accept or reject risk and authorize operation where applicable.", "Decision by the authorized party — not the vendor."],
  ["Zoiko service owner", "Perform approved contracted responsibilities within granted authority.", "No blanket response or SLA."],
  ["AI governance owner", "Verify approved purpose, action limits, human review and stop conditions.", "No unrestricted autonomy or legal decision."],
] as const;

export const GOVERNANCE_CARDS = [
  {
    eyebrow: "Continuity & Incident",
    title: "Requirements vs committed objectives",
    body: "Recovery objectives and dependencies are captured as requirements; service commitments are verified separately — never promised as an SLA here.",
    bullets: [
      "Governed response: allowed action, decision owner, approvals, escalation and stop conditions defined before operation",
      "Incidents use the approved support / status / disclosure route — never a public inquiry",
      "No incident details, logs or evidence through this page",
    ],
  },
  {
    eyebrow: "Change & Exit",
    title: "Scope never drifts from approval",
    body: "A change reviews affected scope, service, deployment, mappings, grants and records — and is authorized before it takes effect.",
    bullets: [
      "Export, handover, deletion / retention and access termination per agreed terms",
      "Effective dates and re-review handled by account authority",
      "No deletion or export initiated from this public page",
    ],
  },
];

/* ---------- Procurement ---------- */

export const PROCUREMENT_CHECKLIST = [
  "Supplier eligibility & route — confirmed in official buyer / issuer records, not claimed",
  "Service scope — which plan, capability and service records apply to the intended deployment",
  "Deployment dependencies — architecture, region, integration and assurance that change scope",
  "Pricing basis — coverage units, usage, services and onboarding, from pricing authority",
  "Contract review — terms, responsibilities and approvals by authorized legal parties",
  "Approved materials — public or authorized evidence only; no tender upload",
];

export const PRICING_ROUTES = [
  { title: "Compare Plans", body: "Actual scope & add-ons.", href: "/compare-plans" },
  { title: "Estimate Cost", body: "Approved fields only.", href: "/pricing#tools-title" },
  { title: "ROI / TCO", body: "Explicit assumptions.", href: "/pricing#value-title" },
  { title: "Pricing FAQ", body: "Definitions & limits.", href: "/pricing#pricing-faq-title" },
];

/* ---------- Lifecycle ---------- */

export const LIFECYCLE = [
  { title: "Evaluate", body: "Anonymous education" },
  { title: "Validate", body: "Service, deployment, proof" },
  { title: "Procure / agree", body: "Eligibility & terms" },
  { title: "Assess / authorize", body: "Your authority decides", gate: true },
  { title: "Implement", body: "Agreed readiness" },
  { title: "Operate / review", body: "Monitor & escalate" },
  { title: "Change / exit", body: "Reassess & re-review", gate: true },
] as const;

export const LIFECYCLE_ROUTES = [
  {
    key: "existing",
    title: "Existing organization",
    points: [
      "Sign in to an authorized account or support path",
      "Assess a change to approved scope",
      "Re-review evidence, authority and terms",
      "No data exposure on this public page",
    ],
  },
  {
    key: "incident",
    title: "Urgent incident or security report",
    points: [
      "Use Support, Status or the disclosure channel",
      "Not the sales inquiry form",
      "No incident details, logs or evidence here",
      "Operational routes stay distinct from procurement",
    ],
  },
] as const;

/* ---------- Inquiry ---------- */

export const INQUIRY_OPTIONS = {
  intent: [
    "Regulated requirements evaluation",
    "Deployment, data & residency review",
    "Evidence & Trust Center access request",
    "Procurement & commercial qualification",
    "Existing organization change / expansion",
  ],
  role: [
    "Prefer not to say",
    "Mission / business owner",
    "Security / system owner",
    "Privacy / data owner",
    "Control owner / GRC",
    "Procurement / contracting",
    "Legal / counsel",
  ],
  market: [NOT_SURE, "United States", "United Kingdom", "European Union", "Canada", "Australia / New Zealand", "Multiple markets"],
};

/* ---------- FAQ ---------- */

export const FAQS = [
  {
    q: 'Are you "government approved"?',
    a: 'This evaluation page does not establish any status. Where a specific designation, listing or authorization applies, you verify its exact current scope in the authoritative records — we link the official issuer or registry rather than asserting a status. "Government & Regulated" describes buyer requirements, not an endorsement or qualification.',
  },
  {
    q: "Does this guarantee compliance?",
    a: "No. Evidence, framework mappings and assessments inform your decision, but compliance and authorization are determined by your control owners, assessors and authorizing authority for a specific scope. Mapped is not implemented, and an assessment is not an authorization.",
  },
  {
    q: "Is local or isolated hosting available?",
    a: "Hosting, residency and isolation are discussed as requested conditions and verified separately against current service and architecture records for the exact deployment. Nothing on this page promises a region, a sovereign environment or a dedicated tenant — and none is inferred from your location.",
  },
  {
    q: "Can I submit sensitive or classified documents?",
    a: "No. This page has no attachments by design and never asks for classified, controlled, restricted or personal information, system identifiers or tender documents. Where restricted evidence is genuinely required, it is exchanged only through an authorized route agreed with the right specialist.",
  },
  {
    q: "Can I obtain a government quote or procurement vehicle?",
    a: "There is no government-only tier and no invented rate or discount. Pricing comes from the approved pricing tools and pricing authority; supplier eligibility and any procurement route are confirmed in official buyer or issuer records. An inquiry is never a bid, quote acceptance or award.",
  },
  {
    q: "Where do incidents or urgent security reports go?",
    a: "Use Support, System Status or the vulnerability disclosure channel — not the sales inquiry form. Operational routes stay distinct from procurement, and no incident details, logs or evidence should be shared through this page.",
  },
];
