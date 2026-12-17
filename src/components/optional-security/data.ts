export type PlanOption =
  | "Core Starter"
  | "Platform Growth"
  | "Enterprise Assurance"
  | "Regulated Custom";

export type BuyerTypeOption =
  | "Growth / Startup"
  | "Mid-Market"
  | "Enterprise"
  | "Regulated Institution";

export type RegionOption =
  | "United States"
  | "United Kingdom"
  | "European Union"
  | "Global / Multi-region";

export type AccountStateOption =
  | "New evaluation"
  | "Active customer"
  | "Renewal review"
  | "POC / Pilot";

export type OperatingModelOption =
  | "Not sure"
  | "Self-managed"
  | "Co-managed"
  | "Zoiko-managed";

export type DeploymentOption =
  | "Shared SaaS"
  | "Dedicated / Single-Tenant"
  | "Isolated / Private Cloud";

export interface ResolverContext {
  plan: PlanOption;
  buyerType: BuyerTypeOption;
  region: RegionOption;
  accountState: AccountStateOption;
  operatingModel: OperatingModelOption;
  deployment: DeploymentOption;
}

export const DEFAULT_CONTEXT: ResolverContext = {
  plan: "Platform Growth",
  buyerType: "Mid-Market",
  region: "United States",
  accountState: "New evaluation",
  operatingModel: "Not sure",
  deployment: "Shared SaaS",
};

export const PLAN_OPTIONS: PlanOption[] = [
  "Core Starter",
  "Platform Growth",
  "Enterprise Assurance",
  "Regulated Custom",
];

export const BUYER_TYPE_OPTIONS: BuyerTypeOption[] = [
  "Growth / Startup",
  "Mid-Market",
  "Enterprise",
  "Regulated Institution",
];

export const REGION_OPTIONS: RegionOption[] = [
  "United States",
  "United Kingdom",
  "European Union",
  "Global / Multi-region",
];

export const ACCOUNT_STATE_OPTIONS: AccountStateOption[] = [
  "New evaluation",
  "Active customer",
  "Renewal review",
  "POC / Pilot",
];

export const OPERATING_MODEL_OPTIONS: OperatingModelOption[] = [
  "Not sure",
  "Self-managed",
  "Co-managed",
  "Zoiko-managed",
];

export const DEPLOYMENT_OPTIONS: DeploymentOption[] = [
  "Shared SaaS",
  "Dedicated / Single-Tenant",
  "Isolated / Private Cloud",
];

export interface ObjectTypeCard {
  title: string;
  description: string;
  boundaryNote: string;
  highlighted?: boolean;
  badgeText?: string;
}

export const OBJECT_TYPE_CARDS: ObjectTypeCard[] = [
  {
    title: "Base plan entitlement",
    description: "Capability or scope already included in an approved plan.",
    boundaryNote: "Not an add-on.",
  },
  {
    title: "Add-on",
    description: "An optional, separately packaged extension to an eligible base plan.",
    boundaryNote: "Not a core plan feature.",
    highlighted: true,
    badgeText: "THIS PAGE",
  },
  {
    title: "Usage expansion",
    description: "Additional quantity, retention or volume under a pricing unit.",
    boundaryNote: "Not a feature unlock.",
  },
  {
    title: "Professional service",
    description: "A one-time or scoped human service engagement.",
    boundaryNote: "Not a software add-on.",
  },
  {
    title: "Managed service",
    description: "An ongoing service operating model under customer authority.",
    boundaryNote: "Not a product feature.",
  },
  {
    title: "Deployment option",
    description: "An architecture, tenancy or isolation choice.",
    boundaryNote: "Not a feature/add-on unless explicitly packaged.",
  },
];

export type OutcomeFilter =
  | "Security ops"
  | "Assurance"
  | "Evidence"
  | "Integrations"
  | "Data / Retention"
  | "Deployment"
  | "Reporting"
  | "Service";

export type ObjectTypeFilter =
  | "Software add-on"
  | "Usage expansion"
  | "Service"
  | "Deployment option"
  | "Qualified custom";

export type EligibilityStatus =
  | "Eligible"
  | "Prerequisite required"
  | "Plan change required"
  | "Qualification required";

export type CommercialState =
  | "Usage-priced"
  | "Custom service / project"
  | "Quote required";

export interface CatalogExtension {
  id: string;
  title: string;
  categoryBadge: "Usage expansion" | "Service" | "Software add-on" | "Deployment option";
  objectTypeFilters: ObjectTypeFilter[];
  outcomes: OutcomeFilter[];
  description: string;
  defaultEligibility: EligibilityStatus;
  commercialState: CommercialState;
  prerequisiteNote: string;
  compatibility: {
    basePlanNote: (plan: PlanOption) => { ok: boolean; text: string };
    featurePrerequisite: { ok: boolean; text: string };
    integrationDeployment: { ok: boolean; text: string };
    conflicts: { ok: boolean; text: string };
    commercialAvailability: { ok: boolean; text: string };
    summaryBanner: (plan: PlanOption) => {
      tone: "green" | "amber" | "purple" | "blue";
      lead: string;
      body: string;
    };
  };
  dataImpactSummary: {
    permissions: string;
    dataCategories: string;
    retention: string;
    actionAuthority: string;
  };
}

export const OUTCOME_FILTERS: OutcomeFilter[] = [
  "Security ops",
  "Assurance",
  "Evidence",
  "Integrations",
  "Data / Retention",
  "Deployment",
  "Reporting",
  "Service",
];

export const OBJECT_TYPE_FILTERS: ObjectTypeFilter[] = [
  "Software add-on",
  "Usage expansion",
  "Service",
  "Deployment option",
  "Qualified custom",
];

export const ELIGIBILITY_FILTERS: EligibilityStatus[] = [
  "Eligible",
  "Prerequisite required",
  "Plan change required",
  "Qualification required",
];

export const CATALOG_EXTENSIONS: CatalogExtension[] = [
  {
    id: "EXT-RET-01",
    title: "Extended Evidence Retention",
    categoryBadge: "Usage expansion",
    objectTypeFilters: ["Usage expansion"],
    outcomes: ["Evidence", "Data / Retention"],
    description:
      "Extends the searchable and archive window for evidence and records beyond the included base.",
    defaultEligibility: "Prerequisite required",
    commercialState: "Usage-priced",
    prerequisiteNote: "Requires Evidence Ledger active",
    compatibility: {
      basePlanNote: (plan) =>
        plan === "Core Starter"
          ? {
              ok: false,
              text: "Core Starter does not include Evidence Ledger archival tier; upgrade to Platform Growth or higher.",
            }
          : {
              ok: true,
              text: `${plan} is an eligible base for this extension.`,
            },
      featurePrerequisite: {
        ok: true,
        text: "Requires Evidence Ledger — active in this context.",
      },
      integrationDeployment: {
        ok: false,
        text: "No integration or deployment prerequisite.",
      },
      conflicts: {
        ok: true,
        text: "No conflicting extension detected for this combination.",
      },
      commercialAvailability: {
        ok: false,
        text: "Usage-priced — metered unit applies.",
      },
      summaryBanner: (plan) =>
        plan === "Core Starter"
          ? {
              tone: "blue",
              lead: "Plan change required for Core Starter.",
              body: " Evidence Ledger must be active on Platform Growth or above before Extended Evidence Retention can be provisioned.",
            }
          : {
              tone: "green",
              lead: "Eligible for this context.",
              body: " You can proceed to the impact review and commercial step. Remember: an order is not the same as Active until provisioning and validation pass.",
            },
    },
    dataImpactSummary: {
      permissions: "Read-only archive policy configuration; no new source write access.",
      dataCategories: "Cryptographic evidence manifests, control logs, and immutable audit bundles.",
      retention: "Extends searchable hot and cold archive window per Order Form unit; not a regulatory-sufficiency claim.",
      actionAuthority: "Policy retention state only; no automated response or external action rights.",
    },
  },
  {
    id: "EXT-UNIT-02",
    title: "Additional Protected Units",
    categoryBadge: "Usage expansion",
    objectTypeFilters: ["Usage expansion"],
    outcomes: ["Security ops", "Data / Retention"],
    description:
      "Expands the number of protected units covered under your current pricing unit.",
    defaultEligibility: "Eligible",
    commercialState: "Usage-priced",
    prerequisiteNote: "Uses your current plan's unit definition",
    compatibility: {
      basePlanNote: (plan) => ({
        ok: true,
        text: `${plan} supports metered protected unit expansion under existing agreement terms.`,
      }),
      featurePrerequisite: {
        ok: true,
        text: "No additional feature prerequisite beyond active base entitlement.",
      },
      integrationDeployment: {
        ok: false,
        text: "Inherits your existing connector and tenancy boundary.",
      },
      conflicts: {
        ok: true,
        text: "Stacks cleanly with existing unit brackets; no duplicate billing.",
      },
      commercialAvailability: {
        ok: false,
        text: "Usage-priced — metered unit applies.",
      },
      summaryBanner: () => ({
        tone: "green",
        lead: "Eligible for this context.",
        body: " Additional Protected Units use your current plan's unit definition and activate upon entitlement update and capacity validation.",
      }),
    },
    dataImpactSummary: {
      permissions: "Maintains existing connector permission scopes across newly enrolled units.",
      dataCategories: "Endpoint telemetry, identity posture signals, and asset inventory.",
      retention: "Matches base plan retention schedule for enrolled units.",
      actionAuthority: "No change to decision-right class or response authority.",
    },
  },
  {
    id: "EXT-ENV-03",
    title: "Additional Environments / Business Units",
    categoryBadge: "Usage expansion",
    objectTypeFilters: ["Usage expansion"],
    outcomes: ["Security ops", "Assurance", "Deployment"],
    description:
      "Adds coverage for additional environments, tenants or business units.",
    defaultEligibility: "Eligible",
    commercialState: "Usage-priced",
    prerequisiteNote: "Scope defined against your agreement",
    compatibility: {
      basePlanNote: (plan) => ({
        ok: true,
        text: `${plan} supports multi-environment scoping under your commercial agreement.`,
      }),
      featurePrerequisite: {
        ok: true,
        text: "Requires active primary tenant workspace and named owner.",
      },
      integrationDeployment: {
        ok: false,
        text: "Each added environment completes separate connector health validation.",
      },
      conflicts: {
        ok: true,
        text: "No conflicting extension detected for this combination.",
      },
      commercialAvailability: {
        ok: false,
        text: "Usage-priced — metered unit applies.",
      },
      summaryBanner: () => ({
        tone: "green",
        lead: "Eligible for this context.",
        body: " Scope is defined against your agreement and requires tenant provisioning validation before moving to Active.",
      }),
    },
    dataImpactSummary: {
      permissions: "Per-environment read telemetry scopes; explicit authorization per new workspace.",
      dataCategories: "Workspace configuration, environment telemetry, and control state.",
      retention: "Follows parent agreement retention boundary unless extended separately.",
      actionAuthority: "Scoped to workspace owner approvals; no cross-tenant auto-actions.",
    },
  },
  {
    id: "EXT-INT-04",
    title: "Custom Integration Development",
    categoryBadge: "Service",
    objectTypeFilters: ["Service", "Qualified custom"],
    outcomes: ["Integrations", "Service"],
    description:
      "Builds a connector or data source integration not available in the Integration Registry.",
    defaultEligibility: "Qualification required",
    commercialState: "Custom service / project",
    prerequisiteNote: "Scoped as a qualified professional-services project",
    compatibility: {
      basePlanNote: (plan) => ({
        ok: true,
        text: `${plan} can consume qualified custom connectors once built and validated.`,
      }),
      featurePrerequisite: {
        ok: true,
        text: "Requires Integration Registry API schema review and technical qualification.",
      },
      integrationDeployment: {
        ok: false,
        text: "Custom connector security review and sandbox validation required.",
      },
      conflicts: {
        ok: true,
        text: "Distinct from native Integration Registry connectors; never double-sold.",
      },
      commercialAvailability: {
        ok: false,
        text: "Custom service / project — scoped separately by SOW.",
      },
      summaryBanner: () => ({
        tone: "purple",
        lead: "Qualification required.",
        body: " Scoped as a qualified professional-services project with explicit connector permission and maintenance boundary review.",
      }),
    },
    dataImpactSummary: {
      permissions: "Explicitly defined read/ingest scopes documented prior to SOW approval.",
      dataCategories: "Target source telemetry or system records mapped to Zoiko schema.",
      retention: "Ingested records follow base platform or extended retention rules.",
      actionAuthority: "Read-only by default; any write scope requires separate approval.",
    },
  },
  {
    id: "EXT-SUP-05",
    title: "Premium Support Coverage",
    categoryBadge: "Service",
    objectTypeFilters: ["Service"],
    outcomes: ["Service", "Security ops"],
    description:
      "Extends support coverage hours and response targets beyond the base entitlement.",
    defaultEligibility: "Plan change required",
    commercialState: "Quote required",
    prerequisiteNote: "Availability depends on base plan tier",
    compatibility: {
      basePlanNote: (plan) =>
        plan === "Enterprise Assurance" || plan === "Regulated Custom"
          ? {
              ok: true,
              text: `${plan} qualifies for extended SLA and response-target coverage.`,
            }
          : {
              ok: false,
              text: `Extended 24/7 SLA tiers require Enterprise Assurance or higher (current: ${plan}).`,
            },
      featurePrerequisite: {
        ok: true,
        text: "Named escalation contacts and primary support channel must be verified.",
      },
      integrationDeployment: {
        ok: false,
        text: "No technical connector prerequisite; support entitlement object only.",
      },
      conflicts: {
        ok: true,
        text: "Supersedes base support SLA tier rather than stacking fees.",
      },
      commercialAvailability: {
        ok: false,
        text: "Quote required — coverage and response targets per contract.",
      },
      summaryBanner: (plan) =>
        plan === "Enterprise Assurance" || plan === "Regulated Custom"
          ? {
              tone: "green",
              lead: "Eligible on this plan.",
              body: " Premium Support Coverage is packaged as a service object with response targets defined in your contract.",
            }
          : {
              tone: "blue",
              lead: "Plan change required.",
              body: ` Extended 24/7 SLA tiers depend on your base plan tier. Review Enterprise Assurance or talk to an architect for ${plan} options.`,
            },
    },
    dataImpactSummary: {
      permissions: "Support diagnostic access remains gated behind customer-approved session tokens.",
      dataCategories: "Support case metadata and diagnostic health bundles only.",
      retention: "Case records retained per support and privacy notice.",
      actionAuthority: "Advisory and troubleshooting only; no autonomous production actions.",
    },
  },
  {
    id: "EXT-MDR-06",
    title: "Managed Detection & Response",
    categoryBadge: "Service",
    objectTypeFilters: ["Service", "Qualified custom"],
    outcomes: ["Security ops", "Service"],
    description:
      "An independent service path where Zoiko operates agreed detection and response functions under your authority.",
    defaultEligibility: "Qualification required",
    commercialState: "Custom service / project",
    prerequisiteNote: "Independent service path — not silently bundled",
    compatibility: {
      basePlanNote: (plan) => ({
        ok: true,
        text: `${plan} telemetry can feed Managed Defense after scope qualification.`,
      }),
      featurePrerequisite: {
        ok: true,
        text: "Requires approved telemetry coverage and documented escalation runbooks.",
      },
      integrationDeployment: {
        ok: false,
        text: "Endpoint, identity, and SIEM telemetry health checks must pass.",
      },
      conflicts: {
        ok: true,
        text: "Operates as an independent service path; never silently bundled into software add-ons.",
      },
      commercialAvailability: {
        ok: false,
        text: "Custom service / project — service scope and cadence scoped separately.",
      },
      summaryBanner: () => ({
        tone: "purple",
        lead: "Qualification required.",
        body: " Managed Detection & Response is an independent service path operated under explicit customer decision-right authority.",
      }),
    },
    dataImpactSummary: {
      permissions: "Scoped analyst triage and customer-authorized containment runbooks.",
      dataCategories: "Security alerts, correlated telemetry, incident timelines, and case artifacts.",
      retention: "Incident and case evidence retained per contract.",
      actionAuthority: "Bounded by customer-signed decision rights; high-impact actions require human approval.",
    },
  },
  {
    id: "EXT-CAS-07",
    title: "Continuous Assurance Service",
    categoryBadge: "Service",
    objectTypeFilters: ["Service", "Qualified custom"],
    outcomes: ["Assurance", "Evidence", "Service"],
    description:
      "An assurance-led service path operating control and evidence workflows with human authority.",
    defaultEligibility: "Qualification required",
    commercialState: "Custom service / project",
    prerequisiteNote: "Independent service path; qualification required",
    compatibility: {
      basePlanNote: (plan) => ({
        ok: true,
        text: `${plan} control plane supports Continuous Assurance service workflows after scoping.`,
      }),
      featurePrerequisite: {
        ok: true,
        text: "Requires designated customer control owners and framework baseline selection.",
      },
      integrationDeployment: {
        ok: false,
        text: "Requires read-only evidence connector validation across in-scope systems.",
      },
      conflicts: {
        ok: true,
        text: "Independent service path — does not duplicate base software entitlements.",
      },
      commercialAvailability: {
        ok: false,
        text: "Custom service / project — scoped by control count and cadence.",
      },
      summaryBanner: () => ({
        tone: "purple",
        lead: "Qualification required.",
        body: " Continuous Assurance Service operates under customer ownership with human sign-off on all control attestations.",
      }),
    },
    dataImpactSummary: {
      permissions: "Assurance operator read and workflow coordination rights; customer retains final sign-off.",
      dataCategories: "Control test results, evidence artifacts, exception logs, and review history.",
      retention: "Aligned to Evidence Ledger and contract retention window.",
      actionAuthority: "Human-governed attestation only; no unilateral audit assertions.",
    },
  },
  {
    id: "EXT-GRA-08",
    title: "Governed Response Automation",
    categoryBadge: "Software add-on",
    objectTypeFilters: ["Software add-on"],
    outcomes: ["Security ops"],
    description:
      "Adds bounded, governed response actions with explicit decision-right controls.",
    defaultEligibility: "Qualification required",
    commercialState: "Quote required",
    prerequisiteNote: "Requires approved decision-right controls",
    compatibility: {
      basePlanNote: (plan) => ({
        ok: true,
        text: `${plan} supports governed response playbooks once decision-right controls are verified.`,
      }),
      featurePrerequisite: {
        ok: true,
        text: "Requires Decision Rights Policy Engine and multi-party approval thresholds configured.",
      },
      integrationDeployment: {
        ok: false,
        text: "Target identity/endpoint connectors must explicitly authorize scoped write actions.",
      },
      conflicts: {
        ok: true,
        text: "Escapes silent permission broadening — aggregate write scope disclosed prior to activation.",
      },
      commercialAvailability: {
        ok: false,
        text: "Quote required — priced as a software add-on.",
      },
      summaryBanner: () => ({
        tone: "purple",
        lead: "Qualification required.",
        body: " Governed Response Automation requires explicit decision-right controls and permission-escalation sign-off before activation.",
      }),
    },
    dataImpactSummary: {
      permissions: "Introduces scoped write / containment actions (e.g., token revoke, host isolate) gated by policy.",
      dataCategories: "Response execution logs, approval signatures, and rollback telemetry.",
      retention: "Action audit trail preserved immutably in case ledger.",
      actionAuthority: "Bounded by explicit decision-right class, human approval gates, and kill switches.",
    },
  },
  {
    id: "EXT-PRV-09",
    title: "Private Connectivity",
    categoryBadge: "Deployment option",
    objectTypeFilters: ["Deployment option"],
    outcomes: ["Deployment", "Integrations"],
    description:
      "Adds private connectivity (Private Link / VPN / isolated route) where architecture supports it.",
    defaultEligibility: "Qualification required",
    commercialState: "Quote required",
    prerequisiteNote: "Depends on deployment architecture",
    compatibility: {
      basePlanNote: (plan) => ({
        ok: true,
        text: `${plan} supports Private Connectivity subject to regional endpoint availability.`,
      }),
      featurePrerequisite: {
        ok: true,
        text: "Requires target cloud region and network peering architecture verification.",
      },
      integrationDeployment: {
        ok: false,
        text: "Requires VPC / Private Link / IPSec endpoint validation before cutover.",
      },
      conflicts: {
        ok: true,
        text: "Compatible with Shared SaaS (where supported) and Dedicated / Isolated Deployment.",
      },
      commercialAvailability: {
        ok: false,
        text: "Quote required — network architecture dependent.",
      },
      summaryBanner: () => ({
        tone: "purple",
        lead: "Qualification required.",
        body: " Private Connectivity depends on your deployment architecture and passes network peering validation before Active status.",
      }),
    },
    dataImpactSummary: {
      permissions: "Network routing configuration only; no change to application data permissions.",
      dataCategories: "Encrypted telemetry and API traffic routed over private transport.",
      retention: "No change to underlying data retention.",
      actionAuthority: "Infrastructure transport boundary only.",
    },
  },
  {
    id: "EXT-DED-10",
    title: "Dedicated / Isolated Deployment",
    categoryBadge: "Deployment option",
    objectTypeFilters: ["Deployment option", "Qualified custom"],
    outcomes: ["Deployment"],
    description:
      "A dedicated or isolated tenancy model for qualified requirements.",
    defaultEligibility: "Qualification required",
    commercialState: "Custom service / project",
    prerequisiteNote: "Enterprise / qualified architecture route",
    compatibility: {
      basePlanNote: (plan) =>
        plan === "Enterprise Assurance" || plan === "Regulated Custom"
          ? {
              ok: true,
              text: `${plan} is eligible for Dedicated / Isolated Deployment scoping.`,
            }
          : {
              ok: false,
              text: `Dedicated / Isolated Deployment requires an Enterprise or Regulated base agreement (current: ${plan}).`,
            },
      featurePrerequisite: {
        ok: true,
        text: "Requires architecture, residency, and key-management qualification.",
      },
      integrationDeployment: {
        ok: false,
        text: "Dedicated infrastructure provisioning and isolation tests required.",
      },
      conflicts: {
        ok: true,
        text: "Replaces Shared SaaS tenancy; not layered as a hidden surcharge.",
      },
      commercialAvailability: {
        ok: false,
        text: "Custom service / project — qualified architectural quote.",
      },
      summaryBanner: () => ({
        tone: "purple",
        lead: "Qualification required.",
        body: " Dedicated / Isolated Deployment follows a qualified architecture review and separate tenancy provisioning checklist.",
      }),
    },
    dataImpactSummary: {
      permissions: "Customer-isolated control plane keys and strict operational boundary.",
      dataCategories: "All platform telemetry and evidence isolated to dedicated environment.",
      retention: "Customer-configured residency and archival lifecycle.",
      actionAuthority: "Dedicated customer admin authority with audited support access.",
    },
  },
  {
    id: "EXT-REG-11",
    title: "Regulatory / Industry Pack",
    categoryBadge: "Software add-on",
    objectTypeFilters: ["Software add-on"],
    outcomes: ["Assurance", "Evidence", "Reporting"],
    description:
      "Adds framework-specific control and evidence mapping support.",
    defaultEligibility: "Qualification required",
    commercialState: "Quote required",
    prerequisiteNote: "Framework scope qualified; no certification implied",
    compatibility: {
      basePlanNote: (plan) => ({
        ok: true,
        text: `${plan} supports industry framework mapping packs once scope is qualified.`,
      }),
      featurePrerequisite: {
        ok: true,
        text: "Requires Control Registry & Evidence Ledger active.",
      },
      integrationDeployment: {
        ok: false,
        text: "No separate deployment change; maps onto existing telemetry sources.",
      },
      conflicts: {
        ok: true,
        text: "Reuses existing control evidence rather than duplicating collection.",
      },
      commercialAvailability: {
        ok: false,
        text: "Quote required — priced per qualified regulatory pack.",
      },
      summaryBanner: () => ({
        tone: "purple",
        lead: "Qualification required.",
        body: " Framework mapping supports your assurance workflow without claiming regulatory sufficiency or certification.",
      }),
    },
    dataImpactSummary: {
      permissions: "Read-only mapping over existing control and evidence records.",
      dataCategories: "Framework control mappings, gap annotations, and auditor package exports.",
      retention: "Follows Evidence Ledger retention schedule.",
      actionAuthority: "Mapping and reporting support only; human compliance sign-off required.",
    },
  },
  {
    id: "EXT-RPT-12",
    title: "Advanced Reporting & Executive Views",
    categoryBadge: "Software add-on",
    objectTypeFilters: ["Software add-on"],
    outcomes: ["Reporting", "Assurance"],
    description:
      "Adds executive and board-level reporting views over governed records.",
    defaultEligibility: "Plan change required",
    commercialState: "Quote required",
    prerequisiteNote: "Availability depends on base plan",
    compatibility: {
      basePlanNote: (plan) =>
        plan === "Enterprise Assurance" || plan === "Regulated Custom"
          ? {
              ok: true,
              text: `${plan} includes executive reporting eligibility.`,
            }
          : {
              ok: false,
              text: `Executive & Board reporting views require Enterprise Assurance or higher (current: ${plan}).`,
            },
      featurePrerequisite: {
        ok: true,
        text: "Requires Risk Intelligence & Control Posture aggregation active.",
      },
      integrationDeployment: {
        ok: false,
        text: "No new connector permissions required.",
      },
      conflicts: {
        ok: true,
        text: "Read-only presentation layer over existing governed records.",
      },
      commercialAvailability: {
        ok: false,
        text: "Quote required — packaged as an optional software add-on.",
      },
      summaryBanner: (plan) =>
        plan === "Enterprise Assurance" || plan === "Regulated Custom"
          ? {
              tone: "green",
              lead: "Eligible on this plan.",
              body: " Advanced Reporting & Executive Views render directly over governed evidence and risk records.",
            }
          : {
              tone: "blue",
              lead: "Plan change required.",
              body: ` Executive reporting views depend on your base plan tier. Compare plans or review ${plan} upgrade paths before requesting.`,
            },
    },
    dataImpactSummary: {
      permissions: "Read-only executive dashboard views and scheduled board PDF/CSV exports.",
      dataCategories: "Aggregated risk posture, control health, and remediation metrics.",
      retention: "Snapshot exports follow workspace export governance.",
      actionAuthority: "Read-only reporting; no operational mutation rights.",
    },
  },
];

export interface PermissionDisclosureItem {
  label: string;
  description: string;
}

export const PERMISSION_DISCLOSURE_ITEMS: PermissionDisclosureItem[] = [
  {
    label: "New source permissions",
    description: "Read / write / action scopes an extension requires.",
  },
  {
    label: "New data categories",
    description: "Telemetry, evidence, identity or configuration categories processed.",
  },
  {
    label: "Data location / residency",
    description: "Shown only if authoritative and materially changed.",
  },
  {
    label: "Retention / archive",
    description: "New retention or storage behavior — not a regulatory-sufficiency claim.",
  },
  {
    label: "Subprocessor / provider",
    description: "Only the approved public disclosure.",
  },
  {
    label: "Human access",
    description: "Any support or managed-service access change.",
  },
  {
    label: "AI processing",
    description: "Purpose, provider boundary and training / retention handling.",
  },
  {
    label: "Action authority",
    description: "Decision-right class and the approvals required.",
  },
];

export interface ActivationStep {
  stepNumber: number;
  title: string;
  subtitle: string;
  variant: "default" | "filled" | "complete";
}

export const ACTIVATION_STEPS: ActivationStep[] = [
  { stepNumber: 1, title: "Requested", subtitle: "Intent expressed", variant: "default" },
  {
    stepNumber: 2,
    title: "Qualification",
    subtitle: "Architecture / security review",
    variant: "default",
  },
  {
    stepNumber: 3,
    title: "Approved / Ordered",
    subtitle: "Commercial complete",
    variant: "filled",
  },
  {
    stepNumber: 4,
    title: "Provisioning",
    subtitle: "Configuration underway",
    variant: "default",
  },
  {
    stepNumber: 5,
    title: "Validation",
    subtitle: "Health & permission checks",
    variant: "default",
  },
  {
    stepNumber: 6,
    title: "Active",
    subtitle: "Entitlement + checks current",
    variant: "complete",
  },
];

export const COMBINATION_RULES_LIST: string[] = [
  "Two add-ons overlap → overlap explained, not double-sold",
  "Add-on duplicates plan capability → marked Included / not needed",
  "Retention extensions stack by an authoritative combination rule",
  "Multiple add-ons escalate permissions → aggregate impact shown before confirm",
  'A bundle appears only when every component, conflict and "Save X%" basis is approved',
];

export const SERVICE_BOUNDARY_LIST: string[] = [
  "Custom integration work → professional service / qualified project",
  "Dedicated architect / onboarding → service entitlement",
  "Premium support coverage → support / service object",
  "Dedicated / isolated tenancy → deployment option / custom",
  "Managed Defense / Continuous Assurance → independent service path, not silently bundled",
];

export interface BoundaryTableRow {
  interest: string;
  objectType: string;
  commercialTreatment: string;
}

export const BOUNDARY_TABLE_ROWS: BoundaryTableRow[] = [
  {
    interest: "Custom integration build",
    objectType: "Professional service / qualified project",
    commercialTreatment: "Quote — scoped separately",
  },
  {
    interest: "Dedicated architect / onboarding",
    objectType: "Service entitlement",
    commercialTreatment: "Service fee, not a software add-on",
  },
  {
    interest: "Premium support coverage",
    objectType: "Support / service object",
    commercialTreatment: "Coverage & response per contract",
  },
  {
    interest: "Dedicated / isolated tenancy",
    objectType: "Deployment option / custom",
    commercialTreatment: "Qualified quote",
  },
  {
    interest: "Extended retention / storage",
    objectType: "Usage / capacity expansion",
    commercialTreatment: "Usage-priced, if authoritative",
  },
  {
    interest: "Managed Defense / Continuous Assurance",
    objectType: "Independent service path",
    commercialTreatment: "Service scope & cadence — not bundled",
  },
];

export interface ExpansionColumn {
  title: "Add" | "Reduce" | "Remove";
  iconPath: string;
  steps: string[];
}

export const EXPANSION_COLUMNS: ExpansionColumn[] = [
  {
    title: "Add",
    iconPath: "/images/optional-security/icon-expand-add.svg",
    steps: [
      "Eligibility check",
      "Impact review",
      "Commercial step",
      "Authorization",
      "Provisioning & validation",
    ],
  },
  {
    title: "Reduce",
    iconPath: "/images/optional-security/icon-expand-reduce.svg",
    steps: [
      "Contract eligibility",
      "Dependency & impact review",
      "Effective-date confirmation",
      "Scope reduced under terms",
    ],
  },
  {
    title: "Remove",
    iconPath: "/images/optional-security/icon-expand-remove.svg",
    steps: [
      "Dependency check",
      "Data / export / retention impact",
      "Commercial effective date",
      "Deprovision",
    ],
  },
];

export interface PricingToolItem {
  title: string;
  description: string;
  linkLabel: string;
  href: string;
  iconPath: string;
}

export const PRICING_TOOLS: PricingToolItem[] = [
  {
    title: "Estimate Your Cost",
    description:
      "Carries your add-on IDs, quantities, target plan and assumptions into a live estimate.",
    linkLabel: "Estimate cost →",
    href: "/how-pricing-works",
    iconPath: "/images/optional-security/icon-pricing-estimate.svg",
  },
  {
    title: "ROI Calculator",
    description:
      "Carries scenario labels and cost only when authoritative; assumptions stay editable.",
    linkLabel: "Open calculator →",
    href: "/how-pricing-works",
    iconPath: "/images/optional-security/icon-pricing-roi.svg",
  },
  {
    title: "Total Cost of Ownership",
    description:
      "Carries recurring, usage, service and deployment impacts as separate lines.",
    linkLabel: "View TCO →",
    href: "/how-pricing-works",
    iconPath: "/images/optional-security/icon-pricing-tco.svg",
  },
];

export interface TrustRoutingCard {
  title: string;
  description: string;
  linkLabel: string;
  href: string;
}

export const TRUST_ROUTING_CARDS: TrustRoutingCard[] = [
  {
    title: "Permissions & Data",
    description: "Access and data-handling impact.",
    linkLabel: "Privacy & Data →",
    href: "/privacy-data-protection",
  },
  {
    title: "Responsible AI",
    description: "AI purpose, authority and data use.",
    linkLabel: "Responsible AI →",
    href: "/responsible-ai",
  },
  {
    title: "Security Practices",
    description: "Controls behind any extension.",
    linkLabel: "Trust Center →",
    href: "/security-trust-center",
  },
  {
    title: "Live Availability",
    description: "Provisioning and service health.",
    linkLabel: "System Status →",
    href: "/system-status",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const ADDON_FAQS: FaqItem[] = [
  {
    question: "What add-ons are available for Zoiko Shield?",
    answer:
      "Optional extensions follow the documented pricing-driver model — capabilities, integrations, retention and data, deployment and isolation, assurance, and services and support. Each renders only from an approved catalog record with its object type, eligibility, prerequisites, commercial state and activation model. Where no public record exists, we show a discovery route rather than invented merchandise.",
  },
  {
    question: "Which add-ons work with my plan?",
    answer:
      "Set your current or target plan in the context resolver and run the compatibility checker. Each extension resolves to Eligible, Prerequisite required, Plan change required, Qualification required, Restricted, Unavailable or Unknown — and the checker explains every missing prerequisite instead of returning an opaque \"not compatible.\" Eligibility is never inferred from org size or plan name.",
  },
  {
    question: "Do add-ons cost extra?",
    answer:
      "Most optional scope is incremental, but we show a price only where a public commercial record is authoritative — otherwise you'll see a quote, usage-priced, custom-service or included-by-contract state, never a bait anchor that excludes a required plan, usage, service or deployment prerequisite. Your executed Order Form controls the actual fees, billing and renewal.",
  },
  {
    question: "Can I remove an add-on?",
    answer:
      "Yes — the flow is symmetric. Reduction and removal are supported through an account-aware path with a dependency check, data / export / retention review and a commercial effective date. Expansion is never one-click while removal is hidden, and where a term blocks immediate removal we explain it rather than obstruct it.",
  },
  {
    question: "Do add-ons change permissions or data handling?",
    answer:
      "Any material change is disclosed before you request or activate — new source permissions, data categories, retention, subprocessors, human access, AI processing and action authority. No activation flow silently broadens from read-only to write or action permissions; a material change requires explicit explanation and authorization.",
  },
  {
    question: "Does an add-on make me compliant or certified?",
    answer:
      "No. An add-on can add tooling that supports a control, evidence or assurance workflow, but it never establishes a compliance outcome, regulatory sufficiency or certification. Those claims route to Trust / Legal — never answered from add-on packaging. A retention extension, for example, changes storage behavior but is not a statement of regulatory sufficiency.",
  },
];
