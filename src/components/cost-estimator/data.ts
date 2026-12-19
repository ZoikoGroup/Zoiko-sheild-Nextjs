// Static content for the Cost Estimator page.

export const PERSONAS = ["New buyer", "Existing customer", "Partner", "Not sure"] as const;
export type Persona = (typeof PERSONAS)[number];

/** Route hint under the persona chips — routing only; nothing is personalized beyond what you enter. */
export const PERSONA_ROUTE: Record<Persona, { label: string; href: string }> = {
  "New buyer": { label: "Build a cost scope", href: "#estimator" },
  "Existing customer": { label: "Review your plan through your authorized account", href: "/sign-in" },
  Partner: { label: "Use the approved Partners route", href: "/partners" },
  "Not sure": { label: "See how estimate, ROI and quote differ", href: "#journeys" },
};

export const EXCLUSIONS = [
  {
    eyebrow: "Included in the view",
    title: "Drivers & subtotals",
    body: "Recurring and one-time subtotals, line items with allowance and rate, and the exact scope you entered.",
    bullets: [
      "Each line traces to a plan, meter or add-on",
      "Included allowances deducted once before overage",
      "Rate version & as-of date shown with any amount",
    ],
  },
  {
    eyebrow: "Excluded / unknown",
    title: "Taxes & unpriced items",
    body: "Taxes are excluded or unknown unless an approved tax engine applies, and services needing review stay as unpriced items — never shown as $0.",
    bullets: ["No speculative tax or currency conversion", "Unavailable is not zero", "Unpriced items list a reviewer and next action"],
  },
  {
    eyebrow: "Not on this page",
    title: "Quote, checkout & ROI",
    body: "A formal quote comes from commercial review; there is no payment or provisioning here, and economic value belongs to the ROI Calculator.",
    bullets: ["An estimate is indicative and non-binding", "No savings or benefit math on this page", "Executed agreement / order form prevails"],
  },
];

export const COST_DRIVERS = [
  { tag: "Core", title: "Platform baseline", body: "The approved plan baseline and included allowances for your context." },
  { tag: "Coverage", title: "Usage meters", body: "Endpoints, identities and other metered units beyond the included allowance." },
  { tag: "Options", title: "Add-ons", body: "Optional functionality with its own prerequisites and billing basis." },
  { tag: "Service", title: "Services & onboarding", body: "One-time or recurring human-delivered work, separate from product charges." },
];

export const JOURNEYS = [
  {
    eyebrow: "This page",
    title: "Indicative estimate",
    body: "What charges and cost drivers may apply for a scope you define — versioned, non-binding, and tax-excluded unless approved.",
    link: { label: "Build a cost scope", href: "#estimator" },
  },
  {
    eyebrow: "Separate tool",
    title: "ROI Calculator",
    body: "Hypothetical economic value and payback from your own assumptions — never treated as price evidence or a saving on this page.",
    link: { label: "Open ROI Calculator", href: "/pricing#value-title" },
  },
  {
    eyebrow: "Commercial review",
    title: "Formal quote",
    body: "A scoped inquiry with permissioned context and human review — the only route to actual pricing and terms. No promised turnaround.",
    link: { label: "Request a scoped quote", href: "#request-quote" },
  },
];

export const JOURNEY_LINKS = [
  { title: "Compare Plans", body: "Entitlement & eligibility truth.", label: "Open", href: "/compare-plans" },
  { title: "How Pricing Works", body: "Cost-driver taxonomy.", label: "Open", href: "/how-pricing-works" },
  { title: "Total Cost (TCO)", body: "Horizons & assumptions.", label: "Open", href: "/pricing#value-title" },
  { title: "Existing customer", body: "Authorized account review.", label: "Sign in", href: "/sign-in" },
];

export const INQUIRY_INTENTS = [
  "Request a scoped quote",
  "Enterprise / quote-only scope",
  "Managed response or custom integration pricing",
  "Questions about cost drivers",
  "Existing customer plan change",
];

export const FAQS = [
  {
    q: "Is this a quote?",
    a: "No. An estimate is indicative and non-binding — a planning view of charges and cost drivers for a scope you define. A formal quote comes only from commercial review through a scoped inquiry, and your executed agreement or order form is the authority for actual pricing and terms.",
  },
  {
    q: "Does it include taxes?",
    a: "No. Taxes are excluded or unknown unless an approved tax engine applies to your market. The estimator never adds speculative tax, and it never converts between currencies — each estimate uses a single currency.",
  },
  {
    q: "Why is a price unavailable?",
    a: "Because no approved public rate record is wired in for that line. Rather than invent a number, the estimator shows the cost driver — allowance, billable quantity or quote-only service — and marks it pending. Unavailable is never shown as zero.",
  },
  {
    q: "Can I compare scenarios?",
    a: "Yes. Configuration A is your estimator selections; set a configuration B to see how plan and quantities differ. Amounts compare only with sample rates on and the same currency and rate version, and a change in cost is a cost change — never a saving or benefit claim.",
  },
  {
    q: "Does this show savings?",
    a: "No. There is no savings, benefit or payback math on this page. Economic value from your own assumptions belongs to the separate ROI Calculator and is never treated as price evidence here.",
  },
  {
    q: "How do I change my plan as an existing customer?",
    a: "Sign in and review changes through your authorized account. Your current contract and entitlements are authoritative, and nothing on this public page changes your plan, billing or provisioning.",
  },
];
