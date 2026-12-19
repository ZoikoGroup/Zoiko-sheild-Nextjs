export type ReadinessState =
  | "Current"
  | "Preview"
  | "Under Review"
  | "Superseded"
  | "Unknown"
  | "Conditional"
  | "Restricted"
  | "Paused"
  | "Withdrawn"
  | "Unavailable";

/** Pill colours per canonical readiness state. */
export const STATE_STYLES: Record<ReadinessState, string> = {
  Current: "bg-[#E3F1E8] text-[#2E7D4F]",
  Preview: "bg-[#EDE5F5] text-[#6B4C9A]",
  "Under Review": "bg-[#E1ECF5] text-[#2F5F8A]",
  Superseded: "bg-[#E8E6E1] text-[#5F5D57]",
  Unknown: "bg-[#F5E3E1] text-[#B23A35]",
  Conditional: "bg-[#E4E7EA] text-[#4A5560]",
  Restricted: "bg-[#F5E9C8] text-[#9A6B12]",
  Paused: "bg-[#F2E6D3] text-[#8C6420]",
  Withdrawn: "bg-[#E8E6E1] text-[#77756F]",
  Unavailable: "bg-[#EEEAE0] text-[#77756F]",
};

export const TAXONOMY: { state: ReadinessState; text: string }[] = [
  { state: "Current", text: "Public capability record is approved and current — shown with normal emphasis." },
  { state: "Conditional", text: "Readiness gates are incomplete. Visible only when governance permits; no availability promise. Not \"Coming Soon.\"" },
  { state: "Preview", text: "Limited pre-GA availability — Preview badge plus eligibility." },
  { state: "Restricted", text: "Available only in defined authorized contexts — state plus access boundary." },
  { state: "Under Review", text: "Use or public state is being reassessed — no new entitlement assumption." },
  { state: "Paused", text: "Temporarily not available for new use — state plus approved explanation." },
  { state: "Superseded", text: "Replaced by a newer capability or version — links the successor." },
  { state: "Withdrawn", text: "No longer available or presented — historical only if appropriate." },
  { state: "Unknown", text: "Authoritative state cannot be resolved — published as unknown rather than inferred." },
  { state: "Unavailable", text: "Not available in the current product context — no roadmap implication." },
];

export type DomainKey = "evidence" | "compliance" | "dr" | "ai" | "integrations" | "admin" | "reporting";

export const DOMAINS: Record<DomainKey, { label: string; tag: string; href: string }> = {
  evidence: { label: "Evidence", tag: "Evidence", href: "/evidence-ledger-verification" },
  compliance: { label: "Compliance", tag: "Compliance", href: "/compliance-control-plane" },
  dr: { label: "Detection & Response", tag: "D&R", href: "/detection-and-response" },
  ai: { label: "AI", tag: "AI", href: "/ai-security-governance" },
  integrations: { label: "Integrations", tag: "Integrations", href: "/integration-catalog" },
  admin: { label: "Admin / Governance", tag: "Admin", href: "/platform-overview" },
  reporting: { label: "Reporting", tag: "Reporting", href: "/report-risk-to-the-board" },
};

export type JobKey =
  | "detect"
  | "investigate"
  | "respond"
  | "prove"
  | "audit"
  | "govern-ai"
  | "integrate"
  | "report"
  | "administer";

export const JOBS: { key: JobKey; label: string }[] = [
  { key: "detect", label: "Detect" },
  { key: "investigate", label: "Investigate" },
  { key: "respond", label: "Respond" },
  { key: "prove", label: "Prove Controls" },
  { key: "audit", label: "Prepare for Audits" },
  { key: "govern-ai", label: "Govern AI" },
  { key: "integrate", label: "Integrate" },
  { key: "report", label: "Report" },
  { key: "administer", label: "Administer" },
];

export const FILTER_STATES: ReadinessState[] = ["Current", "Conditional", "Preview", "Restricted"];

export interface Capability {
  id: string;
  name: string;
  state: ReadinessState;
  description: string;
  authority: string;
  prerequisite: string;
  domain: DomainKey;
  jobs: JobKey[];
  /** Dedicated page, when one exists; otherwise the domain page is used. */
  href?: string;
}

export const CAPABILITIES: Capability[] = [
  // Evidence
  { id: "FT-EV-01", name: "Evidence Identity & Scope", state: "Current", description: "Establishes a stable record identity, subject and scope for every piece of evidence.", authority: "Read-only", prerequisite: "Connected source of record", domain: "evidence", jobs: ["prove", "audit", "investigate"] },
  { id: "FT-EV-02", name: "Source Authority Classification", state: "Current", description: "Classifies the origin and authority of each source so downstream use is bounded.", authority: "Read-only", prerequisite: "Integration Registry record", domain: "evidence", jobs: ["prove", "integrate"] },
  { id: "FT-EV-03", name: "Lineage & Transformations", state: "Current", description: "Retains the transformations and relationships from source to current record.", authority: "Read-only", prerequisite: "Evidence identity", domain: "evidence", jobs: ["investigate", "audit"] },
  { id: "FT-EV-04", name: "Completeness State", state: "Current", description: "Declares complete, partial, missing or unknown completeness as defined.", authority: "Advisory", prerequisite: "Defined expectation set", domain: "evidence", jobs: ["prove", "audit"] },
  { id: "FT-EV-05", name: "Integrity Verification", state: "Current", description: "Runs approved integrity and method checks with their limitations stated.", authority: "Review-required", prerequisite: "Approved verification method", domain: "evidence", jobs: ["prove", "audit", "investigate"] },
  { id: "FT-EV-06", name: "Public Evidence Verifier", state: "Conditional", description: "A public-facing verifier for shared evidence artifacts.", authority: "Read-only", prerequisite: "Method, security, privacy, docs & ops gates", domain: "evidence", jobs: ["audit", "report"], href: "/verify-evidence" },
  // Compliance
  { id: "FT-CC-01", name: "Control Register", state: "Current", description: "Maintains controls with purpose, owner, state, scope and history.", authority: "Governed record", prerequisite: "None", domain: "compliance", jobs: ["prove"] },
  { id: "FT-CC-02", name: "Framework Mappings", state: "Current", description: "Maps controls to framework requirements with source, target, relationship and version.", authority: "Governed record", prerequisite: "Control register", domain: "compliance", jobs: ["prove", "audit"] },
  { id: "FT-CC-03", name: "Control Tests", state: "Current", description: "Records test method, control reference, evidence, result and limitations.", authority: "Governed record", prerequisite: "Control register, evidence", domain: "compliance", jobs: ["prove"] },
  { id: "FT-CC-04", name: "Assessments", state: "Current", description: "Captures subject, reviewer, state, open questions and review time.", authority: "Approval-required", prerequisite: "Tests & evidence", domain: "compliance", jobs: ["prove", "audit"] },
  { id: "FT-CC-05", name: "Exceptions & Waivers", state: "Current", description: "Records reason, scope, owner, approval and review or expiry.", authority: "Approval-required", prerequisite: "Named approver", domain: "compliance", jobs: ["prove", "administer"] },
  { id: "FT-CC-06", name: "Audit Workspace", state: "Current", description: "Assembles scope, requests, linked evidence, tests, assessments, exceptions and exports.", authority: "Governed record", prerequisite: "Linked compliance records", domain: "compliance", jobs: ["audit"] },
  { id: "FT-CC-07", name: "Framework Coverage", state: "Conditional", description: "A coverage view across framework versions and scope.", authority: "Governed record", prerequisite: "Version, scope, rights & review approval", domain: "compliance", jobs: ["prove", "report"], href: "/framework-coverage" },
  // Detection & Response
  { id: "FT-DR-01", name: "Signal Intake", state: "Current", description: "Ingests signals with source, event type, native and received time, schema and raw reference.", authority: "Read-only", prerequisite: "Connected source", domain: "dr", jobs: ["detect", "integrate"] },
  { id: "FT-DR-02", name: "Correlation & Clustering", state: "Current", description: "Relates entities, signals and clusters with confidence and uncertainty.", authority: "Advisory", prerequisite: "Signal intake", domain: "dr", jobs: ["detect", "investigate"] },
  { id: "FT-DR-03", name: "Investigation Workspace", state: "Current", description: "Holds hypotheses, observed facts, interpretation, unknowns and owner/reviewer.", authority: "Review-required", prerequisite: "Correlation", domain: "dr", jobs: ["investigate"], href: "/investigation-assistant" },
  { id: "FT-DR-04", name: "Decision Record", state: "Current", description: "Captures the question, options, approver, outcome, rationale and timestamp.", authority: "Approval-required", prerequisite: "Named authority", domain: "dr", jobs: ["investigate", "respond"] },
  { id: "FT-DR-05", name: "Governed Response", state: "Conditional", description: "Prepares, authorizes and records a bounded response action with rollback.", authority: "Approval-required", prerequisite: "Mapped action authority & readiness", domain: "dr", jobs: ["respond"], href: "/governed-response" },
  { id: "FT-DR-06", name: "Security Analytics", state: "Conditional", description: "Analytics over detection signals and investigation history.", authority: "Advisory", prerequisite: "Readiness gates", domain: "dr", jobs: ["detect", "investigate"], href: "/security-analytics" },
  // AI
  { id: "FT-AI-01", name: "AI Purpose & Grounding", state: "Current", description: "Declares intended use and grounds output in cited retrieval or approved sources.", authority: "Advisory", prerequisite: "Approved grounding sources", domain: "ai", jobs: ["govern-ai"] },
  { id: "FT-AI-02", name: "Tool Permissions", state: "Current", description: "Defines approved tool categories, permissions, prerequisites and state.", authority: "Review-required", prerequisite: "Governance approval", domain: "ai", jobs: ["govern-ai", "administer"] },
  { id: "FT-AI-03", name: "Decision Rights Map", state: "Current", description: "Maps each AI output/action to its authority class and named human authority.", authority: "Governed record", prerequisite: "AI Governance Registry", domain: "ai", jobs: ["govern-ai"], href: "/ai-decision-rights" },
  { id: "FT-AI-04", name: "Override & Fallback", state: "Current", description: "Provides reject, correct, stop and escalate plus a safe deterministic / manual path.", authority: "Review-required", prerequisite: "None", domain: "ai", jobs: ["govern-ai", "respond"] },
  // Integrations
  { id: "FT-IN-01", name: "Integration Registry", state: "Current", description: "Registry-driven view of connector availability, mode, direction and health semantics.", authority: "Read-only", prerequisite: "None", domain: "integrations", jobs: ["integrate"] },
  { id: "FT-IN-02", name: "Connector Health & Freshness", state: "Current", description: "Distinguishes authorized, healthy and data-current states for each connection.", authority: "Read-only", prerequisite: "Authorized connection", domain: "integrations", jobs: ["integrate"] },
  { id: "FT-IN-03", name: "API & Webhooks", state: "Current", description: "Programmatic access to approved records and event notifications.", authority: "Controlled", prerequisite: "Approved credentials & scope", domain: "integrations", jobs: ["integrate"], href: "/developers-webhooks" },
  // Admin
  { id: "FT-AD-01", name: "Role-Based Access", state: "Current", description: "Canonical roles and permissions where implemented, with segregation of duties.", authority: "Governed record", prerequisite: "None", domain: "admin", jobs: ["administer"] },
  { id: "FT-AD-02", name: "Approval Workflows", state: "Current", description: "Named decision checkpoints and dual control where approved.", authority: "Approval-required", prerequisite: "Named approvers", domain: "admin", jobs: ["administer", "respond"] },
  { id: "FT-AD-03", name: "Audit History", state: "Current", description: "Records actor, time, change, reason and version for governed changes.", authority: "Read-only", prerequisite: "None", domain: "admin", jobs: ["administer", "audit"] },
  // Reporting
  { id: "FT-RP-01", name: "Operational Reports", state: "Current", description: "Summarizes current operational and security context.", authority: "Read-only", prerequisite: "Source records", domain: "reporting", jobs: ["report"] },
  { id: "FT-RP-02", name: "Assurance Brief", state: "Current", description: "Presents evidence and control context as a governed summary.", authority: "Read-only", prerequisite: "Governed compliance records", domain: "reporting", jobs: ["report", "audit"] },
  { id: "FT-RP-03", name: "Executive / Board View", state: "Conditional", description: "A risk and evidence summary for executive audiences.", authority: "Read-only", prerequisite: "Current authoritative executive route", domain: "reporting", jobs: ["report"], href: "/executive-risk-intelligence" },
];

/** Link to a capability, carrying its feature ID forward so the destination never re-asks. */
export function capabilityHref(c: Capability) {
  return `${c.href ?? DOMAINS[c.domain].href}?feature=${c.id}`;
}

export function capabilityById(id: string) {
  return CAPABILITIES.find((c) => c.id === id);
}
