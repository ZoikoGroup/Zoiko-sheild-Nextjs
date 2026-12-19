// Static content for the ROI Calculator page.

export const PERSONAS = ["New buyer", "Existing customer", "Not sure"] as const;
export type Persona = (typeof PERSONAS)[number];

/** Route hint under the persona chips — routing only; modeling never implies a contract amendment. */
export const PERSONA_ROUTE: Record<Persona, { label: string; href: string }> = {
  "New buyer": { label: "Build your scenario", href: "#calculator" },
  "Existing customer": { label: "Model a change, then review it through your account", href: "#calculator" },
  "Not sure": { label: "See how ROI, estimate and quote differ", href: "#limitations" },
};

export const STEPS = [
  {
    title: "Enter your assumptions",
    body: "Use your own operational numbers. Leave a field blank if you don't know it — an unknown is allowed and never manufactures a result.",
  },
  {
    title: "See the calculation",
    body: "Monthly benefit, cost and net are computed from explicit formulas, with a line-item ledger you can trace, print and copy.",
  },
  {
    title: "Review & stress-test",
    body: "Compare low, base and high assumptions and a break-even timeline — alternative scenarios, never a certainty claim — then decide your next step.",
  },
];

export const LIMITATIONS = [
  {
    eyebrow: "How to read a result",
    title: "Transparent & traceable",
    body: "Each number carries its formula, horizon, input origin and a non-binding caveat. You can print or copy the full assumption ledger for review.",
    bullets: [
      "Labor savings are a time value — not guaranteed headcount reduction or cash release",
      "Only one category owns each benefit line; overlaps are flagged, not summed",
      "Incomplete or invalid inputs show no number, never a fabricated zero",
    ],
  },
  {
    eyebrow: "What's excluded by default",
    title: "No speculative risk value",
    body: "Security-event avoidance is an optional, separately labeled scenario that stays out of the base ROI, and we never assert a prevented fraction of incidents without approved substantiation.",
    bullets: [
      "No guaranteed savings, payback, breach prevention or compliance outcome",
      "No invented currency conversion or default labor rate",
      "Existing-customer modeling never implies a contract amendment",
    ],
  },
];

export const JOURNEYS = [
  {
    eyebrow: "This page",
    title: "ROI Calculator",
    body: "Hypothetical operational value and payback from your own assumptions — illustrative, editable and non-binding.",
    link: { label: "Build a scenario", href: "#calculator" },
  },
  {
    eyebrow: "Separate tool",
    title: "Estimate Your Cost",
    body: "An indicative commercial estimate from authorized price inputs — not treated as ROI evidence or a saving.",
    link: { label: "Open Estimate", href: "/cost-estimator" },
  },
  {
    eyebrow: "Commercial review",
    title: "Formal quote",
    body: "A scoped inquiry with human review is the only route to actual pricing and terms. No turnaround is promised.",
    link: { label: "Discuss requirements", href: "#discuss-scenario" },
  },
];

export const JOURNEY_LINKS = [
  { title: "Compare Plans", body: "Entitlement & eligibility truth.", label: "Open", href: "/compare-plans" },
  { title: "How Pricing Works", body: "Cost-driver taxonomy.", label: "Open", href: "/how-pricing-works" },
  { title: "Trust Center", body: "Approved evidence & claims.", label: "Open", href: "/trust-center" },
  { title: "Existing customer", body: "Authorized account review.", label: "Sign in", href: "/sign-in" },
];

export const INQUIRY_CATEGORIES = [
  "Review my ROI scenario",
  "Validate assumptions with a specialist",
  "Pricing for the modeled scope",
  "Existing customer change",
  "Other question",
];

export const FAQS = [
  {
    q: "Is this a quote?",
    a: "No. This is an illustrative decision-support model built from your own assumptions. A formal quote comes only from commercial review, and your executed agreement or order form is the authority for actual pricing and terms.",
  },
  {
    q: "Are savings guaranteed?",
    a: "No. Results are hypothetical and depend entirely on the assumptions you enter. Labor savings are a time value, not a guaranteed headcount reduction or cash release, and actual outcomes may differ.",
  },
  {
    q: "Can I change the assumptions?",
    a: "Yes — every input is editable, and the starting values are clearly labeled as illustrative. Replace them with your own figures, compare low, base and high alternatives, and leave a field blank if you don't know it; no result is shown until inputs are complete.",
  },
  {
    q: "Does this include every feature?",
    a: "No. The model values the operational time you describe against the program costs you enter. It doesn't enumerate features or plan entitlements — use Compare Plans for what's included and Estimate Your Cost for indicative pricing.",
  },
  {
    q: "Does it count avoided security losses?",
    a: "Not by default. An avoided-loss scenario is optional, uses only your own exposure and reduction assumptions, and is shown as its own line — never folded into the base ROI. We never claim Zoiko Shield prevents a set fraction of incidents.",
  },
  {
    q: "Can I calculate without contact details?",
    a: "Yes. The calculator runs entirely in your browser session with no email required, and nothing is saved. Contact details are requested only if you choose to discuss your scenario, and your assumptions are attached only with explicit consent.",
  },
];
