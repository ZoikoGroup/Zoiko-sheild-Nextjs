import type { LucideIcon } from "lucide-react";
import {
  ChartLine,
  FileText,
  Hexagon,
  List,
  PanelLeft,
  Plus,
  Receipt,
  ShieldHalf,
  UserRound,
} from "lucide-react";

export type ContentState = "current" | "conditional" | "restricted" | "under-review";
export type Audience = "prospective" | "existing" | "regulated";

export type CategoryId =
  | "basics"
  | "plans"
  | "addons"
  | "billing"
  | "contracts"
  | "security"
  | "customers"
  | "tools";

export interface FaqItem {
  id: string;
  category: CategoryId;
  question: string;
  answer: string;
  state: ContentState;
  audiences: Audience[];
  /** Extra search terms so buyers find an answer by the words they use. */
  synonyms: string[];
  owner: string;
  authority: string;
  scope: string;
  lastReviewed: string;
  link?: { label: string; href: string };
}

export interface Category {
  id: CategoryId;
  label: string;
  icon: LucideIcon;
  /** Icon colour on the category card and group heading. */
  color: string;
}

export const ALL_ICON = List;

export const CATEGORIES: Category[] = [
  { id: "basics", label: "Pricing Basics", icon: ShieldHalf, color: "text-[#2F6FA8]" },
  { id: "plans", label: "Plans & Features", icon: PanelLeft, color: "text-[#2E7D4F]" },
  { id: "addons", label: "Add-ons & Services", icon: Plus, color: "text-[#6B4FA8]" },
  { id: "billing", label: "Billing & Taxes", icon: Receipt, color: "text-[#B7791F]" },
  { id: "contracts", label: "Contracts & Procurement", icon: FileText, color: "text-[#2F6FA8]" },
  { id: "security", label: "Security & Regulated", icon: Hexagon, color: "text-[#C53B3B]" },
  { id: "customers", label: "Existing Customers", icon: UserRound, color: "text-[#2F6FA8]" },
  { id: "tools", label: "Pricing Tools", icon: ChartLine, color: "text-[#5F6B73]" },
];

export const STATE_LABEL: Record<ContentState, string> = {
  current: "Current",
  conditional: "Conditional",
  restricted: "Restricted",
  "under-review": "Under review",
};

export const AUDIENCE_LABEL: Record<Audience, string> = {
  prospective: "Prospective",
  existing: "Existing",
  regulated: "Regulated",
};

const ALL: Audience[] = ["prospective", "existing", "regulated"];

export const FAQ_ITEMS: FaqItem[] = [
  // ── Pricing Basics ────────────────────────────────────────────
  {
    id: "BAS-01",
    category: "basics",
    question: "How does Zoiko Shield pricing work?",
    answer:
      "Pricing depends on your approved scope — the capabilities you choose, your operating model, the volume of assets and data you bring, any add-ons or services, and the market and contract terms that apply to you. The pricing tools help you model that scope; a binding figure comes only from a reviewed quote.",
    state: "current",
    audiences: ALL,
    synonyms: ["cost model", "how much", "pricing model", "price structure"],
    owner: "Commercial Operations",
    authority: "Approved product / entitlement registry",
    scope: "All markets",
    lastReviewed: "2026-11-18",
    link: { label: "See how pricing works", href: "/how-pricing-works" },
  },
  {
    id: "BAS-02",
    category: "basics",
    question: "Does Zoiko Shield publish a fixed price?",
    answer:
      "Public pricing is shown only where it is currently authorized for your selected market. Where it is not, we don't display a number we can't stand behind — use the estimator for an indicative figure, or request a quote for an authoritative one.",
    state: "conditional",
    audiences: ["prospective", "regulated"],
    synonyms: ["list price", "price list", "public price", "rate card"],
    owner: "Commercial Operations",
    authority: "Approved market-effective commercial registry",
    scope: "Varies by market",
    lastReviewed: "2026-11-18",
    link: { label: "View plans & pricing", href: "/pricing" },
  },
  {
    id: "BAS-03",
    category: "basics",
    question: "What factors affect my total cost?",
    answer:
      "The main drivers are the plan and capabilities you select, the number of protected assets, identities or workloads, data ingestion and retention, add-ons and professional services, deployment model, contract term, and any market-specific taxes or currency terms.",
    state: "current",
    audiences: ALL,
    synonyms: ["cost drivers", "what changes price", "variables"],
    owner: "Commercial Operations",
    authority: "Approved product / entitlement registry",
    scope: "All markets",
    lastReviewed: "2026-11-12",
    link: { label: "Explore cost drivers", href: "/cybersecurity-costs" },
  },
  {
    id: "BAS-04",
    category: "basics",
    question: "Can I get an estimate before talking to sales?",
    answer:
      "Yes. The Estimate Your Cost tool produces an indicative figure from inputs you control. It has no lead gate, and the result is not a quote — it's a starting point for scoping, not a commitment from either side.",
    state: "current",
    audiences: ALL,
    synonyms: ["self-serve estimate", "without sales", "calculator", "ballpark"],
    owner: "Commercial Operations",
    authority: "Approved published policy",
    scope: "All markets",
    lastReviewed: "2026-11-12",
    link: { label: "Estimate your cost", href: "/cost-estimator" },
  },
  {
    id: "BAS-05",
    category: "basics",
    question: "Is the ROI calculator a savings guarantee?",
    answer:
      "No. The ROI calculator models benefits against costs using assumptions you can edit. Its output reflects those assumptions — it is not a promise of savings, outcomes or performance.",
    state: "current",
    audiences: ALL,
    synonyms: ["roi guarantee", "savings promise", "return on investment"],
    owner: "Product Marketing",
    authority: "Approved published policy",
    scope: "All markets",
    lastReviewed: "2026-10-30",
    link: { label: "Open the ROI calculator", href: "/roi-calculator" },
  },
  {
    id: "GEN-01",
    category: "basics",
    question: "How do I get a precise answer?",
    answer:
      "Use the question form on this page or request a quote. Questions are routed to the team that owns the authoritative record, and you receive a documented response through an approved channel.",
    state: "current",
    audiences: ALL,
    synonyms: ["contact", "ask sales", "talk to someone", "support"],
    owner: "Commercial Operations",
    authority: "Approved published policy",
    scope: "All markets",
    lastReviewed: "2026-11-18",
    link: { label: "Ask a question", href: "#ask-a-question" },
  },

  // ── Plans & Features ──────────────────────────────────────────
  {
    id: "PLN-01",
    category: "plans",
    question: "How do I compare plans?",
    answer:
      "The Compare Plans page sets plans side by side by capability, operating model and included services. Inclusions shown there come from the approved entitlement registry.",
    state: "current",
    audiences: ALL,
    synonyms: ["plan comparison", "tiers", "which plan", "editions"],
    owner: "Product Management",
    authority: "Approved product / entitlement registry",
    scope: "All markets",
    lastReviewed: "2026-11-05",
    link: { label: "Compare plans", href: "/compare-plans" },
  },
  {
    id: "PLN-02",
    category: "plans",
    question: "Are all features included in every plan?",
    answer:
      "No. Each plan includes a defined set of capabilities; some capabilities are available only in higher plans or as add-ons. The entitlement registry — not marketing copy — determines what a plan includes.",
    state: "current",
    audiences: ALL,
    synonyms: ["feature availability", "what's included", "entitlements"],
    owner: "Product Management",
    authority: "Approved product / entitlement registry",
    scope: "All markets",
    lastReviewed: "2026-11-05",
    link: { label: "See all features", href: "/features" },
  },
  {
    id: "PLN-03",
    category: "plans",
    question: "Can I switch plans later?",
    answer:
      "Plan changes are generally possible, but timing, proration and any minimum term depend on your agreement and market. Your signed agreement governs how and when a change takes effect.",
    state: "conditional",
    audiences: ["prospective", "existing"],
    synonyms: ["upgrade", "change plan", "move tiers", "downgrade plan"],
    owner: "Commercial Operations",
    authority: "Approved published policy",
    scope: "Varies by agreement",
    lastReviewed: "2026-10-22",
  },
  {
    id: "PLN-04",
    category: "plans",
    question: "Is a free trial available?",
    answer:
      "Trial availability and terms depend on market-effective approval. Rather than promise one, we confirm eligibility for your market and scope when you request it. A guided demo is always available.",
    state: "conditional",
    audiences: ["prospective"],
    synonyms: ["trial", "free", "proof of concept", "poc", "pilot"],
    owner: "Commercial Operations",
    authority: "Approved market-effective commercial registry",
    scope: "Varies by market",
    lastReviewed: "2026-11-18",
    link: { label: "Book a demo", href: "/book-a-demo" },
  },

  // ── Add-ons & Services ────────────────────────────────────────
  {
    id: "ADD-01",
    category: "addons",
    question: "What are add-ons?",
    answer:
      "Add-ons extend a plan with additional capabilities or services — for example managed defense, extended retention or specialist assessments. Each is defined in the entitlement registry with its own scope.",
    state: "current",
    audiences: ALL,
    synonyms: ["extensions", "extras", "optional modules"],
    owner: "Product Management",
    authority: "Approved product / entitlement registry",
    scope: "All markets",
    lastReviewed: "2026-11-05",
    link: { label: "Browse add-ons", href: "/add-ons" },
  },
  {
    id: "ADD-02",
    category: "addons",
    question: "Are add-ons charged separately?",
    answer:
      "Most add-ons are priced separately from the base plan, though some may be bundled in a quote. How an add-on is billed depends on its type and your market's commercial terms.",
    state: "conditional",
    audiences: ["prospective", "existing"],
    synonyms: ["extra cost", "add-on pricing", "bundle"],
    owner: "Commercial Operations",
    authority: "Approved market-effective commercial registry",
    scope: "Varies by market",
    lastReviewed: "2026-10-28",
  },
  {
    id: "ADD-03",
    category: "addons",
    question: "Do integrations affect pricing?",
    answer:
      "Standard catalog integrations don't carry a separate charge. Custom integrations, or services to build or maintain them, may be scoped as professional services.",
    state: "current",
    audiences: ALL,
    synonyms: ["connectors", "integration cost", "api"],
    owner: "Product Management",
    authority: "Approved product / entitlement registry",
    scope: "All markets",
    lastReviewed: "2026-10-28",
    link: { label: "View the integration catalog", href: "/integration-catalog" },
  },

  // ── Billing & Taxes ───────────────────────────────────────────
  {
    id: "BIL-01",
    category: "billing",
    question: "What currencies are supported?",
    answer:
      "Supported contract currencies depend on your market and billing entity. The display currency on this site is for reading only — your contract currency is confirmed on your quote.",
    state: "conditional",
    audiences: ALL,
    synonyms: ["usd", "eur", "gbp", "currency", "fx", "exchange rate"],
    owner: "Finance Operations",
    authority: "Approved market-effective commercial registry",
    scope: "Varies by market",
    lastReviewed: "2026-11-02",
  },
  {
    id: "BIL-02",
    category: "billing",
    question: "Are taxes included in the displayed price?",
    answer:
      "Tax treatment varies by market and buyer type. Indicative figures generally exclude taxes; your issued quote states the applicable taxes explicitly.",
    state: "conditional",
    audiences: ALL,
    synonyms: ["vat", "gst", "sales tax", "tax inclusive"],
    owner: "Finance Operations",
    authority: "Approved market-effective commercial registry",
    scope: "Varies by market",
    lastReviewed: "2026-11-02",
  },
  {
    id: "BIL-03",
    category: "billing",
    question: "Can we pay monthly or annually?",
    answer:
      "Billing frequency options depend on plan, contract term and market. Annual billing is the most common; other schedules can be requested and are confirmed during commercial review.",
    state: "conditional",
    audiences: ["prospective", "existing"],
    synonyms: ["billing frequency", "monthly billing", "annual billing", "payment schedule"],
    owner: "Finance Operations",
    authority: "Approved published policy",
    scope: "Varies by market",
    lastReviewed: "2026-10-25",
  },
  {
    id: "BIL-04",
    category: "billing",
    question: "How are invoices and payment terms handled?",
    answer:
      "Invoice format, payment terms and methods are set in your agreement. Customer-specific terms aren't published here — your account team or the quote is the authoritative source.",
    state: "restricted",
    audiences: ["existing", "regulated"],
    synonyms: ["invoice", "net 30", "payment terms", "purchase order", "po"],
    owner: "Finance Operations",
    authority: "Your signed agreement & issued quote",
    scope: "Customer-specific",
    lastReviewed: "2026-10-25",
  },

  // ── Contracts & Procurement ───────────────────────────────────
  {
    id: "CON-01",
    category: "contracts",
    question: "Is a quote binding?",
    answer:
      "It depends which document you mean. An illustrative estimate is not binding; a sales proposal is an offer subject to its stated validity; only an issued quote accepted under a signed agreement commits both parties.",
    state: "current",
    audiences: ALL,
    synonyms: ["binding", "proposal", "offer", "commitment", "estimate vs quote"],
    owner: "Legal & Commercial",
    authority: "Approved published policy",
    scope: "All markets",
    lastReviewed: "2026-11-18",
  },
  {
    id: "CON-02",
    category: "contracts",
    question: "Are minimum commitments required?",
    answer:
      "Some plans and markets carry a minimum term or volume; others don't. Any minimum that applies to you is stated in your quote before you sign.",
    state: "conditional",
    audiences: ["prospective", "regulated"],
    synonyms: ["minimum term", "commitment", "contract length", "lock-in"],
    owner: "Legal & Commercial",
    authority: "Approved market-effective commercial registry",
    scope: "Varies by market",
    lastReviewed: "2026-10-30",
  },
  {
    id: "CON-03",
    category: "contracts",
    question: "What happens at renewal?",
    answer:
      "Renewal terms — including notice periods and any price adjustment — are set in your signed agreement. We don't publish customer-specific renewal terms; your account team can confirm yours.",
    state: "restricted",
    audiences: ["existing"],
    synonyms: ["renew", "auto-renew", "price increase", "notice period"],
    owner: "Legal & Commercial",
    authority: "Your signed agreement & issued quote",
    scope: "Customer-specific",
    lastReviewed: "2026-10-30",
  },
  {
    id: "CON-04",
    category: "contracts",
    question: "Can I cancel or downgrade?",
    answer:
      "Cancellation and downgrade rights depend on your agreement and term. Contact your account team to review what applies before making a change.",
    state: "restricted",
    audiences: ["existing"],
    synonyms: ["cancel", "terminate", "reduce", "downgrade"],
    owner: "Legal & Commercial",
    authority: "Your signed agreement & issued quote",
    scope: "Customer-specific",
    lastReviewed: "2026-10-30",
  },

  // ── Security & Regulated ──────────────────────────────────────
  {
    id: "SEC-01",
    category: "security",
    question: "Are government or regulated deployments available?",
    answer:
      "Regulated and public-sector deployment options exist in some markets, subject to eligibility and approval. Availability, data residency and pricing are confirmed through commercial review for your context.",
    state: "conditional",
    audiences: ["regulated"],
    synonyms: ["government", "public sector", "fedramp", "data residency", "sovereign"],
    owner: "Public Sector Commercial",
    authority: "Approved market-effective commercial registry",
    scope: "Varies by market",
    lastReviewed: "2026-11-08",
    link: { label: "Government & regulated", href: "/government-regulated" },
  },
  {
    id: "SEC-02",
    category: "security",
    question: "Does the price include compliance certification?",
    answer:
      "No. Zoiko Shield supports your compliance programme with controls and evidence, but your own certification or audit is separate and isn't included in the subscription price.",
    state: "current",
    audiences: ALL,
    synonyms: ["soc 2", "iso 27001", "certification", "audit", "compliance"],
    owner: "Trust & Compliance",
    authority: "Approved published policy",
    scope: "All markets",
    lastReviewed: "2026-11-08",
    link: { label: "Visit the Trust Center", href: "/trust-center" },
  },

  // ── Existing Customers ────────────────────────────────────────
  {
    id: "CUS-01",
    category: "customers",
    question: "How can an existing customer expand?",
    answer:
      "Expansion — more assets, capabilities or add-ons — is handled through your account team so changes align with your existing agreement, term and pricing.",
    state: "restricted",
    audiences: ["existing"],
    synonyms: ["expand", "add seats", "grow", "upsell", "add capacity"],
    owner: "Account Management",
    authority: "Your signed agreement & issued quote",
    scope: "Customer-specific",
    lastReviewed: "2026-11-01",
  },
  {
    id: "CUS-02",
    category: "customers",
    question: "Can I estimate incremental cost?",
    answer:
      "Public tools model new scope, not changes to an existing agreement. For incremental cost against your contract, your account team provides an authoritative figure.",
    state: "restricted",
    audiences: ["existing"],
    synonyms: ["incremental", "additional cost", "true-up", "co-term"],
    owner: "Account Management",
    authority: "Your signed agreement & issued quote",
    scope: "Customer-specific",
    lastReviewed: "2026-11-01",
  },

  // ── Pricing Tools ─────────────────────────────────────────────
  {
    id: "TOOL-01",
    category: "tools",
    question: "What is the difference between ROI, estimate and TCO?",
    answer:
      "ROI models value — benefits versus costs from editable assumptions. Estimate scopes an indicative cost from your inputs. TCO models multiyear full cost, including recurring, usage, service and deployment. None of them is a binding quote.",
    state: "current",
    audiences: ALL,
    synonyms: ["roi vs tco", "total cost of ownership", "calculators", "tools"],
    owner: "Product Marketing",
    authority: "Approved published policy",
    scope: "All markets",
    lastReviewed: "2026-11-12",
    link: { label: "Jump to pricing tools", href: "#pricing-tools" },
  },
  {
    id: "TOOL-02",
    category: "tools",
    question: "Why does my estimate differ from a quote?",
    answer:
      "An estimate uses your assumptions and may omit scope, taxes, currency specifics, the effective commercial terms for your market and any services identified in review. A quote reflects all of those, which is why it is the authoritative figure.",
    state: "current",
    audiences: ALL,
    synonyms: ["estimate vs quote", "difference", "mismatch", "higher than estimate"],
    owner: "Commercial Operations",
    authority: "Approved published policy",
    scope: "All markets",
    lastReviewed: "2026-11-12",
  },
];

/** Questions surfaced in the Quick Answers grid, in display order. */
export const TOP_QUESTION_IDS = ["BAS-01", "BAS-04", "BAS-02", "TOOL-02", "CON-01", "PLN-04"];

export const TOPICS = [
  "Pricing basics",
  "Plans & features",
  "Add-ons & services",
  "Billing & taxes",
  "Contracts & procurement",
  "Security & regulated",
  "Existing customer",
  "Something else",
];
