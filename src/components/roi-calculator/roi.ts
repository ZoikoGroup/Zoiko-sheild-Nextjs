// Pure ROI model for the ROI Calculator page.
//
// Every figure is derived from user-entered assumptions with an explicit formula.
// Incomplete or invalid inputs produce no result (never a fabricated zero), and
// the optional avoided-loss scenario is reported separately — never folded into
// the base ROI.

export type Currency = "USD" | "GBP" | "EUR" | "CAD" | "AUD";

export const CURRENCIES: { id: Currency; label: string; symbol: string }[] = [
  { id: "USD", label: "USD ($)", symbol: "$" },
  { id: "GBP", label: "GBP (£)", symbol: "£" },
  { id: "EUR", label: "EUR (€)", symbol: "€" },
  { id: "CAD", label: "CAD ($)", symbol: "$" },
  { id: "AUD", label: "AUD ($)", symbol: "$" },
];

export const HORIZONS = [12, 24, 36] as const;
export const SCENARIO_TYPES = ["New evaluation", "Existing customer change"] as const;

/** Numeric inputs are kept as strings so an empty field stays empty (unknown), not 0. */
export interface RoiInput {
  currency: Currency;
  horizon: number;
  scenario: (typeof SCENARIO_TYPES)[number];
  eventsPerMonth: string;
  hoursPerEvent: string;
  hourlyCost: string;
  timeSavedPct: string;
  adoptionPct: string;
  rampMonths: string;
  recurringCost: string;
  oneTimeCost: string;
  internalCost: string;
  riskEnabled: boolean;
  annualLossExposure: string;
  assumedReductionPct: string;
}

/** Clearly-labeled illustrative starting values — the user is expected to replace them. */
export const ILLUSTRATIVE_INPUT: RoiInput = {
  currency: "USD",
  horizon: 12,
  scenario: "New evaluation",
  eventsPerMonth: "100",
  hoursPerEvent: "2",
  hourlyCost: "50",
  timeSavedPct: "20",
  adoptionPct: "80",
  rampMonths: "0",
  recurringCost: "1000",
  oneTimeCost: "2000",
  internalCost: "0",
  riskEnabled: false,
  annualLossExposure: "",
  assumedReductionPct: "",
};

export type NumericKey = Exclude<keyof RoiInput, "currency" | "horizon" | "scenario" | "riskEnabled">;

const FIELD_LABELS: Record<NumericKey, string> = {
  eventsPerMonth: "Events / month",
  hoursPerEvent: "Hours / event",
  hourlyCost: "Hourly cost",
  timeSavedPct: "Time saved",
  adoptionPct: "Adoption",
  rampMonths: "Ramp",
  recurringCost: "Recurring / mo",
  oneTimeCost: "One-time",
  internalCost: "Internal / mo",
  annualLossExposure: "Annual loss exposure",
  assumedReductionPct: "Assumed reduction",
};

const PERCENT_KEYS: NumericKey[] = ["timeSavedPct", "adoptionPct", "assumedReductionPct"];
const BASE_KEYS: NumericKey[] = [
  "eventsPerMonth",
  "hoursPerEvent",
  "hourlyCost",
  "timeSavedPct",
  "adoptionPct",
  "rampMonths",
  "recurringCost",
  "oneTimeCost",
  "internalCost",
];

/** Parse a user-entered number. Returns null for blank or invalid input. */
export function parseNum(raw: string): number | null {
  const s = raw.trim().replace(/,/g, "");
  if (s === "") return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

export interface FieldIssue {
  key: NumericKey;
  message: string;
}

export function validate(input: RoiInput): FieldIssue[] {
  const keys = input.riskEnabled ? [...BASE_KEYS, "annualLossExposure", "assumedReductionPct"] as NumericKey[] : BASE_KEYS;
  const issues: FieldIssue[] = [];
  for (const key of keys) {
    const n = parseNum(input[key]);
    const label = FIELD_LABELS[key];
    if (n === null) issues.push({ key, message: `${label} is required — enter a number (0 is allowed).` });
    else if (n < 0) issues.push({ key, message: `${label} cannot be negative.` });
    else if (PERCENT_KEYS.includes(key) && n > 100) issues.push({ key, message: `${label} must be between 0 and 100%.` });
    else if (key === "rampMonths" && (!Number.isInteger(n) || n > 36)) issues.push({ key, message: `${label} must be a whole number of months (0–36).` });
  }
  return issues;
}

export interface RoiResult {
  horizon: number;
  baselineLaborMonthly: number;
  /** Steady-state monthly benefit (full adoption, after ramp). */
  monthlyBenefit: number;
  totalBenefit: number;
  recurringMonthly: number;
  oneTime: number;
  totalCost: number;
  netValue: number;
  /** null when total cost is zero (ROI undefined). */
  roiPct: number | null;
  /** 1-based month when cumulative net first reaches ≥ 0; null if never within horizon. */
  paybackMonth: number | null;
  /** Cumulative net value at the end of each month. */
  cumulative: number[];
  /** Separate, user-assumed avoided-loss value over the horizon; null when disabled. Never in ROI. */
  avoidedLoss: number | null;
}

/** Ramp factor for month m (1-based): linear to full adoption over `ramp` months. */
export const rampFactor = (m: number, ramp: number) => (ramp <= 0 ? 1 : Math.min(1, m / ramp));

/** Returns null when any required input is missing or invalid. */
export function computeRoi(input: RoiInput): RoiResult | null {
  if (validate(input).length > 0) return null;
  const n = (k: NumericKey) => parseNum(input[k]) as number;

  const horizon = input.horizon;
  const baselineLaborMonthly = n("eventsPerMonth") * n("hoursPerEvent") * n("hourlyCost");
  const monthlyBenefit = baselineLaborMonthly * (n("timeSavedPct") / 100) * (n("adoptionPct") / 100);
  const ramp = n("rampMonths");
  const recurringMonthly = n("recurringCost") + n("internalCost");
  const oneTime = n("oneTimeCost");

  const cumulative: number[] = [];
  let running = 0;
  let totalBenefit = 0;
  let paybackMonth: number | null = null;
  for (let m = 1; m <= horizon; m++) {
    const benefit = monthlyBenefit * rampFactor(m, ramp);
    totalBenefit += benefit;
    running += benefit - recurringMonthly - (m === 1 ? oneTime : 0);
    cumulative.push(running);
    if (paybackMonth === null && running >= 0) paybackMonth = m;
  }

  const totalCost = recurringMonthly * horizon + oneTime;
  const netValue = totalBenefit - totalCost;

  const avoidedLoss = input.riskEnabled
    ? n("annualLossExposure") * (n("assumedReductionPct") / 100) * (horizon / 12)
    : null;

  return {
    horizon,
    baselineLaborMonthly,
    monthlyBenefit,
    totalBenefit,
    recurringMonthly,
    oneTime,
    totalCost,
    netValue,
    roiPct: totalCost > 0 ? (netValue / totalCost) * 100 : null,
    paybackMonth,
    cumulative,
    avoidedLoss,
  };
}

export function formatMoney(amount: number, currency: Currency): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(Math.round(amount));
}

export function formatPct(pct: number, digits = 1): string {
  const fixed = pct.toFixed(digits);
  return `${pct > 0 ? "+" : ""}${fixed}%`;
}

/** Plain-text assumption ledger for "Copy summary" and the inquiry attachment. Figures only. */
export function summarize(input: RoiInput, r: RoiResult | null): string {
  const lines = [
    "Zoiko Shield ROI scenario — illustrative, not a quote or guarantee",
    `Currency: ${input.currency} · Horizon: ${input.horizon} months · Scenario: ${input.scenario}`,
    `Events/month: ${input.eventsPerMonth || "—"} · Hours/event: ${input.hoursPerEvent || "—"} · Hourly cost: ${input.hourlyCost || "—"}`,
    `Time saved: ${input.timeSavedPct || "—"}% · Adoption: ${input.adoptionPct || "—"}% · Ramp: ${input.rampMonths || "—"} months`,
    `Recurring/mo: ${input.recurringCost || "—"} · One-time: ${input.oneTimeCost || "—"} · Internal/mo: ${input.internalCost || "—"}`,
  ];
  if (!r) {
    lines.push("Result: not calculated — inputs incomplete or invalid.");
  } else {
    const m = (x: number) => formatMoney(x, input.currency);
    lines.push(
      `Total benefit: ${m(r.totalBenefit)} · Total cost: ${m(r.totalCost)} · Net value: ${m(r.netValue)}`,
      `ROI: ${r.roiPct === null ? "undefined (zero cost)" : formatPct(r.roiPct, 2)} · Payback: ${r.paybackMonth ? `month ${r.paybackMonth}` : "not reached within horizon"}`,
    );
    if (r.avoidedLoss !== null) lines.push(`Separate avoided-loss scenario (user-assumed, excluded from ROI): ${m(r.avoidedLoss)}`);
  }
  return lines.join("\n");
}
