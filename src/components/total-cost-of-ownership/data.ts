// Static content for the Total Cost of Ownership page.

export const PERSONAS = ["New buyer", "Existing customer", "Not sure"] as const;
export type Persona = (typeof PERSONAS)[number];

/** Route hint under the persona chips — routing only; modeling never implies a contract amendment. */
export const PERSONA_ROUTE: Record<Persona, { label: string; href: string }> = {
  "New buyer": { label: "Build a TCO comparison", href: "#calculator" },
  "Existing customer": { label: "Model a change, then review it through your account", href: "#calculator" },
  "Not sure": { label: "See how cost, value and pricing differ", href: "#related-tools" },
};

export const COVERS = {
  included: {
    eyebrow: "Included cost categories",
    title: "The full lifecycle",
    items: [
      { lead: "One-time:", text: "implementation, migration, training, integration setup" },
      { lead: "Recurring:", text: "subscription, usage, internal staffing, support" },
      { lead: "", text: "Integration maintenance, separate from setup — no double-count" },
      { lead: "", text: "Optional escalation and a separate present-value view" },
    ],
  },
  excluded: {
    eyebrow: "Excluded by default",
    title: "Not assumed for you",
    items: [
      "Taxes — excluded unless you enter them",
      "Currency conversion — one currency per model, no FX",
      "Guaranteed savings — a baseline delta is descriptive only",
      "Benefits & ROI — those belong to the ROI Calculator",
    ],
  },
};

export const METHODOLOGY: readonly (readonly [string, string])[] = [
  ["Recurring (year y)", "subscription + usage + staffing + support + integration upkeep (+ tax if entered), escalated if enabled"],
  ["One-time", "implementation + migration + training + integration setup, placed in year 1 only"],
  ["Nominal TCO", "Σ over years of (recurring + one-time)"],
  ["Average annualized", "nominal TCO ÷ horizon (descriptive only)"],
  ["Baseline delta", "baseline TCO − proposed TCO; % only when baseline > 0 — a descriptive difference, not a saving"],
  ["Present value", "Σ cost_y ÷ (1 + discount)^y — shown separately, never mixed with nominal"],
];

export const RELATED_TOOLS = [
  { title: "Estimate Your Cost", body: "Indicative Zoiko pricing from approved inputs.", label: "Open", href: "/cost-estimator" },
  { title: "ROI Calculator", body: "Hypothetical value & payback — not cost.", label: "Open", href: "/roi-calculator" },
  { title: "Compare Plans", body: "Entitlement & eligibility truth.", label: "Open", href: "/compare-plans" },
  { title: "Existing customer", body: "Authorized renewal / change review.", label: "Sign in", href: "/sign-in" },
];

export const INQUIRY_CATEGORIES = [
  "Review my TCO model",
  "Validate cost assumptions with a specialist",
  "Pricing for the modeled scope",
  "Existing customer renewal or change",
  "Other question",
];

export const FAQS = [
  {
    q: "Is this a quote?",
    a: "No. A TCO model is transparent decision support built from your own assumptions. A formal quote comes only from commercial review, and your executed agreement or order form is the authority for actual costs and terms.",
  },
  {
    q: "Does a lower total mean guaranteed savings?",
    a: "No. A difference against a baseline is a descriptive comparison of the figures you entered, not a promised saving. Actual costs depend on your scope, usage and contract, and may differ.",
  },
  {
    q: "What if I don't know a cost?",
    a: "Leave it blank. An unknown stays unknown — it is listed separately and the total is labeled partial, never filled in with a fabricated zero or an assumed default.",
  },
  {
    q: "How are one-time and recurring costs handled?",
    a: "One-time costs (implementation, migration, training, integration setup) are placed in year 1 only. Recurring costs repeat each year and are escalated only if you switch escalation on. Integration setup and upkeep are separate lines so nothing is double-counted.",
  },
  {
    q: "Does it include taxes or convert currencies?",
    a: "Taxes are excluded unless you enter a rate, which then applies to recurring costs. Each model uses one currency and no exchange rate is ever invented — model a different currency separately.",
  },
  {
    q: "Can I model costs without contact details?",
    a: "Yes. The model runs entirely in your browser session with no email required, and nothing is saved. Contact details are requested only if you choose to discuss your scope, and your assumptions are attached only with explicit consent.",
  },
];
