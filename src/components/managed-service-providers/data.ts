// Static content for the Managed Service Providers evaluation page.

export const NOT_SURE = "Not sure";

export const PERSONAS = ["MSP", "MSSP", "Adviser", "Existing provider", "Direct buyer", NOT_SURE] as const;
export type Persona = (typeof PERSONAS)[number];

/** Route hint under the persona chips — routing only, never enrollment or inferred status. */
export const PERSONA_ROUTE: Record<Persona, { label: string; href: string }> = {
  MSP: { label: "Build an MSP scope brief", href: "#scope-brief" },
  MSSP: { label: "Inspect client separation & delegation", href: "#client-separation" },
  Adviser: { label: "Review advisory or assurance scope", href: "#provider-fit" },
  "Existing provider": { label: "Use your authenticated provider / account route", href: "/sign-in" },
  "Direct buyer": { label: "Compare plans as a direct customer", href: "/compare-plans" },
  [NOT_SURE]: { label: "Find a neutral next step", href: "#provider-fit" },
};

export const PROVIDER_FIT = [
  ["Provides managed IT", "May need a security or assurance scope.", "Evaluate independent starting paths"],
  ["Offers outsourced security", "Clarify service coverage and escalation.", "Review service responsibility & integration"],
  ["Manages multiple clients", "Separation, delegation and reporting matter.", "Inspect client separation & qualification"],
  ["Advises without admin access", "May need advisory / evidence scope, not operations.", "Advisory or assurance evaluation"],
  ["One client only / unsure", "No minimum client count is imposed.", "Explore — direct-buyer alternatives allowed"],
  ["Resale / referral interest", "Relationship type needs commercial verification.", "Company Partners / approved relationship contact"],
  ["Existing provider", "Scope changes are account-specific.", "Authenticated provider / account route"],
  ["Direct end customer", "Own-organization buyer, not an MSP qualification.", "Compare Plans, SMB & Growth or Mid-Market"],
] as const;

/* ---------- Service models ---------- */

export const SERVICE_MODELS = [
  {
    key: "defense",
    title: "Managed Defense",
    body: "Discuss detection, investigation and governed response — verifying scope, escalation, role and actions for each client.",
    points: ["Per-client action authority, never bulk", "Escalation ownership named per client", "No action executed from a public page"],
    href: "/managed-defense",
  },
  {
    key: "assurance",
    title: "Continuous Assurance",
    body: "Discuss control and evidence operations and assessment workflows — with no certification or client audit outcome guaranteed.",
    points: ["Evidence scoped to one client context", "No audit result promised", "Aggregates gated by client authorization"],
    href: "/continuous-assurance",
  },
  {
    key: "advisory",
    title: "vCISO & Advisory",
    body: "Discuss leadership support, cadence and client governance — with no assumed service bundle.",
    points: ["Advisory scope defined explicitly", "No admin access assumed", "Cadence agreed per client"],
    href: "/vciso-advisory",
  },
] as const;

/* ---------- Scope brief ---------- */

export const BRIEF_OPTIONS = {
  relationship: [NOT_SURE, "Deliver security to clients", "Add assurance to managed services", "Advisory engagements", "Resale / referral (separate process)"],
  clientCount: [NOT_SURE, "1 client", "2–10 clients", "11–50 clients", "51–200 clients", "200+ clients"],
  serviceModels: ["Manage IT", "Security operations", "Assurance", "Advisory"],
  markets: [NOT_SURE, "United States", "United Kingdom", "European Union", "Canada", "Australia / New Zealand", "Multiple markets"],
  separation: [NOT_SURE, "Per-client scoped grants", "Strict per-client isolation review", "Provider summary across authorized clients"],
  services: ["Managed Defense", "Continuous Assurance", "vCISO & Advisory"],
  delegation: [NOT_SURE, "Advisory only — no actions", "Review-required actions", "Approval-required actions"],
  performer: [NOT_SURE, "Provider staff", "Zoiko service team", "Shared — split by task"],
  integrations: ["RMM / PSA", "Identity & SSO", "Endpoint & cloud", "SIEM / telemetry", "Ticket / alert flow"],
  reporting: [NOT_SURE, "Per-client reports", "Provider summary (authorized clients)", "White-label request (contract review)"],
} as const;

export interface BriefState {
  relationship: string;
  clientCount: string;
  serviceModels: string[];
  markets: string;
  separation: string;
  services: string[];
  delegation: string;
  performer: string;
  integrations: string[];
  reporting: string;
}

export const EMPTY_BRIEF: BriefState = {
  relationship: NOT_SURE,
  clientCount: NOT_SURE,
  serviceModels: [],
  markets: NOT_SURE,
  separation: NOT_SURE,
  services: [],
  delegation: NOT_SURE,
  performer: NOT_SURE,
  integrations: [],
  reporting: NOT_SURE,
};

/* ---------- Client separation ---------- */

export const CLIENTS = [
  { key: "A", dot: "bg-[#2F6690]" },
  { key: "B", dot: "bg-[#6B4C9A]" },
] as const;

/* ---------- Delegated decision rights ---------- */

export const DECISION_RIGHTS = [
  ["Client owner", "Approve scope, grants, material actions and revocation.", "A provider relationship alone grants no authority."],
  ["MSP administrator", "Manage own provider roles and request permitted client access.", "No cross-client or implicit owner access."],
  ["Provider operator", "Work inside the authorized client / action scope.", "Cannot self-approve a prohibited action."],
  ["MSP incident lead", "Coordinate client notification and agreed escalation.", "No incident action outside contract / delegation."],
  ["Zoiko service operator", "Perform agreed actions within approved service scope.", "Not all tasks are assumed handled by Zoiko."],
  ["Zoiko commercial", "Qualify relationship, commercial roles and terms.", "No security access or grant assignment."],
  ["Client auditor / reviewer", "View only approved evidence within the client context.", "No unrelated tenant data."],
  ["AI-assisted action", "Describe approved purpose, review, human authority and stop conditions.", "No unrestricted autonomous cross-client action."],
] as const;

export const GRANT_LIFECYCLE = [
  { title: "Request", body: "Client, principal, role, scope, expiry" },
  { title: "Client approval", body: "Independent authorization", gate: true },
  { title: "Access check", body: "Resolved per request · fail closed" },
  { title: "Operate", body: "Within scope · audited" },
  { title: "Expiry / revoke", body: "Block new · review outstanding", gate: true },
];

/* ---------- Integration readiness ---------- */

export const INTEGRATION_ITEMS = [
  { icon: "monitor", title: "RMM / PSA", q: "Deployment, ticketing or billing handoff? Required permissions?", owner: "Integration Registry — functions vary" },
  { icon: "user", title: "Identity & SSO", q: "Provider vs client identity source; role membership and revocation?", owner: "Identity + Security — separate clients" },
  { icon: "server", title: "Endpoint & cloud", q: "Scope, existing tooling coexistence and required access?", owner: "Architecture + Connector record" },
  { icon: "chart", title: "SIEM / telemetry", q: "Source types, ingestion and routing boundary, retention?", owner: "Service + Privacy — no raw logs in inquiry" },
  { icon: "message", title: "Ticket / alert flow", q: "Which client and priority route? Who acknowledges and follows up?", owner: "Client + MSP + Zoiko service agreement" },
  { icon: "file", title: "Report export", q: "Customer-specific output and permitted audience / branding?", owner: "Evidence + commercial terms" },
] as const;

export const INTEGRATION_CARDS = [
  {
    eyebrow: "Client-specific reporting",
    title: "One-client context by default",
    body: "A report carries explicit client context, scope, date, owner and limitations — and authorizes on every view and export.",
    bullets: [
      "Provider summary shows only clients with valid grants and approved fields",
      "Aggregates validate permission and minimum disclosures; denied rows cannot leak metadata",
      "White-label and logo rights checked against contract — default to no claim",
    ],
  },
  {
    eyebrow: "Coexistence",
    title: "No compatibility inferred",
    body: "Reauthorize, roll back or disconnect an integration for one client without affecting another — reviewed with the affected client's approval.",
    bullets: [
      "Connector state and prerequisites come from the registry",
      "Existing tooling coexistence is validated, not assumed",
      "Change requires affected-client approval",
    ],
  },
];

/* ---------- Commercial scope ---------- */

export const COMMERCIAL_DRIVERS = [
  "Platform / plan — approved base scope relevant to each client",
  "Client coverage — units and per-client usage, from the pricing unit registry",
  "Service model — who performs which tasks, in what approved scope",
  "Integration / onboarding — setup, maintenance and change responsibilities",
  "Bill-to / end client — who contracts, pays and requests changes",
  "Expansion / reduction — client additions and removals with effective dates",
];

export const PRICING_ROUTES = [
  { title: "Compare Plans", body: "Actual scope & add-ons.", href: "/compare-plans" },
  { title: "Estimate Cost", body: "Approved fields only.", href: "/pricing#tools-title" },
  { title: "ROI / TCO", body: "Explicit assumptions.", href: "/pricing#value-title" },
  { title: "Pricing FAQ", body: "Definitions & limits.", href: "/pricing#pricing-faq-title" },
];

/* ---------- Lifecycle ---------- */

export const LIFECYCLE = [
  { title: "Evaluate", body: "Public education" },
  { title: "Validate", body: "Topology & integrations" },
  { title: "Contract", body: "Scope, billing, terms" },
  { title: "Onboard", body: "Client delegation accepted", gate: true },
  { title: "Operate", body: "Tenant-scoped work" },
  { title: "Change", body: "Per-client review" },
  { title: "Offboard", body: "Revoke & handover", gate: true },
];

export const LIFECYCLE_ROUTES = [
  {
    key: "existing",
    title: "Existing provider",
    points: [
      "Sign in to an authorized provider / account route",
      "Add a client, change scope or revoke access — with client authority review",
      "Reductions are symmetrical to expansion",
      "No public lookup, delete or disconnect",
    ],
    links: [
      { label: "Sign in", href: "/sign-in" },
      { label: "Contact support", href: "/contact-support" },
    ],
  },
  {
    key: "support",
    title: "Support, incident & direct buyer",
    points: [
      "Active incidents go to Support / Status — never lead intake",
      "No sensitive attachments or client event data",
      "Partner-status issues use the approved Partners route",
      "A direct end customer uses direct account / support routes",
    ],
    links: [
      { label: "Support", href: "/contact-support" },
      { label: "System status", href: "/system-status" },
      { label: "Partners", href: "/partners" },
    ],
  },
] as const;

/* ---------- Inquiry ---------- */

export const INQUIRY_OPTIONS = {
  intent: [
    "Evaluate security services for my clients",
    "Client separation & delegated access review",
    "Integration readiness (RMM / PSA / identity / SIEM)",
    "Commercial scope & pricing qualification",
    "Existing provider change / expansion",
  ],
  role: ["Prefer not to say", "Owner / executive", "Service delivery lead", "Security operations lead", "Technical / architecture", "Commercial / procurement"],
  market: [NOT_SURE, "United States", "United Kingdom", "European Union", "Canada", "Australia / New Zealand", "Multiple markets"],
};

/* ---------- FAQ ---------- */

export const FAQS = [
  {
    q: "Is this a reseller program?",
    a: "No. This is an evaluation destination for providers delivering security and assurance to clients. Any partnership, resale, referral or white-label relationship requires a separate, approved process through Company Partners — and this page can't create an agreement, commission or program status.",
  },
  {
    q: "Can we manage several clients?",
    a: "Multi-client delivery is evaluated as a requirement: each client is a separate scoped grant with its own authorization, and by default no data or permission flows between clients. Actual tenant topology and isolation are verified in a service and architecture review — never assumed from this page.",
  },
  {
    q: "Do we get discounted pricing?",
    a: "There is no MSP-specific tier, margin, commission, minimum or discount assumed. Cost is modeled from approved pricing drivers — plan, client coverage, service model and onboarding — using the governed pricing tools, and any relationship terms are agreed separately.",
  },
  {
    q: "Can we take action for a client?",
    a: "Only within a delegated grant the client owner has approved — scoped by role, action and expiry, resolved per request and failing closed. A provider relationship alone grants no authority, operators cannot self-approve prohibited actions, and AI-assisted actions never act autonomously across clients.",
  },
  {
    q: "Can we use our current tools?",
    a: "Connector state and prerequisites come from the Integration Registry, and coexistence with your existing RMM, PSA, identity, endpoint or SIEM tooling is validated — never inferred. Changes to an integration are reviewed with the affected client's approval.",
  },
  {
    q: "Where do incidents or urgent issues go?",
    a: "Active incidents go to Support or System Status — never to the inquiry form. Don't share client event data, logs or sensitive attachments here; partner-status issues use the approved Partners route, and direct customers use their own account and support routes.",
  },
];
