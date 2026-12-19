// Pure total-cost-of-ownership model for the TCO page.
//
// Blank cost fields are *unknown*, never zero: the total covers known lines only
// and is flagged as partial. Nominal and present-value totals are kept separate,
// and a baseline difference is descriptive — never presented as a saving.

export type Currency = "USD" | "GBP" | "EUR" | "CAD" | "AUD";

export const CURRENCIES: { id: Currency; label: string; symbol: string }[] = [
  { id: "USD", label: "USD ($)", symbol: "$" },
  { id: "GBP", label: "GBP (£)", symbol: "£" },
  { id: "EUR", label: "EUR (€)", symbol: "€" },
  { id: "CAD", label: "CAD ($)", symbol: "$" },
  { id: "AUD", label: "AUD ($)", symbol: "$" },
];

export const HORIZONS = [1, 2, 3, 4, 5] as const;
export const TAX_MODES = ["Excluded", "Enter a rate"] as const;
export type TaxMode = (typeof TAX_MODES)[number];

export const RECURRING_FIELDS = [
  { key: "subscription", label: "Subscription" },
  { key: "usage", label: "Usage" },
  { key: "staffing", label: "Internal staffing" },
  { key: "support", label: "Support services" },
  { key: "upkeep", label: "Integration upkeep" },
] as const;

export const ONE_TIME_FIELDS = [
  { key: "implementation", label: "Implementation" },
  { key: "migration", label: "Migration" },
  { key: "training", label: "Training" },
  { key: "integrationSetup", label: "Integration setup" },
] as const;

export type RecurringKey = (typeof RECURRING_FIELDS)[number]["key"];
export type OneTimeKey = (typeof ONE_TIME_FIELDS)[number]["key"];
export type CostKey = RecurringKey | OneTimeKey;

export interface TcoInput extends Record<CostKey, string> {
  horizon: number;
  currency: Currency;
  taxMode: TaxMode;
  taxRatePct: string;
  escalationEnabled: boolean;
  escalationPct: string;
  pvEnabled: boolean;
  discountPct: string;
  baselineEnabled: boolean;
  baselineAnnual: string;
  baselineOneTime: string;
}

/** Clearly-labeled illustrative starting values — the user is expected to replace them. */
export const ILLUSTRATIVE_INPUT: TcoInput = {
  horizon: 3,
  currency: "USD",
  taxMode: "Excluded",
  taxRatePct: "",
  escalationEnabled: false,
  escalationPct: "3",
  pvEnabled: false,
  discountPct: "8",
  baselineEnabled: false,
  baselineAnnual: "",
  baselineOneTime: "",
  subscription: "12000",
  usage: "0",
  staffing: "40000",
  support: "3000",
  upkeep: "2000",
  implementation: "8000",
  migration: "4000",
  training: "2000",
  integrationSetup: "3000",
};

export type OptionKey = "taxRatePct" | "escalationPct" | "discountPct" | "baselineAnnual" | "baselineOneTime";
export type FieldKey = CostKey | OptionKey;

const OPTION_LABELS: Record<OptionKey, string> = {
  taxRatePct: "Tax rate",
  escalationPct: "Annual escalation",
  discountPct: "Discount rate",
  baselineAnnual: "Baseline annual cost",
  baselineOneTime: "Baseline one-time cost",
};

const LABELS: Record<FieldKey, string> = {
  ...OPTION_LABELS,
  ...Object.fromEntries([...RECURRING_FIELDS, ...ONE_TIME_FIELDS].map((f) => [f.key, f.label])),
} as Record<FieldKey, string>;

/** Parse a user-entered number. Returns null for blank or invalid input. */
export function parseNum(raw: string): number | null {
  const s = raw.trim().replace(/,/g, "");
  if (s === "") return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

const isBlank = (raw: string) => raw.trim() === "";

export interface FieldIssue {
  key: FieldKey;
  message: string;
}

/** Options that are switched on and must be filled in. */
function requiredOptions(input: TcoInput): OptionKey[] {
  const keys: OptionKey[] = [];
  if (input.taxMode === "Enter a rate") keys.push("taxRatePct");
  if (input.escalationEnabled) keys.push("escalationPct");
  if (input.pvEnabled) keys.push("discountPct");
  if (input.baselineEnabled) keys.push("baselineAnnual");
  return keys;
}

const PERCENT_KEYS: FieldKey[] = ["taxRatePct", "escalationPct", "discountPct"];

export function validate(input: TcoInput): FieldIssue[] {
  const issues: FieldIssue[] = [];
  const check = (key: FieldKey, required: boolean) => {
    const raw = input[key];
    if (isBlank(raw)) {
      if (required) issues.push({ key, message: `${LABELS[key]} is required while this option is on.` });
      return;
    }
    const n = parseNum(raw);
    if (n === null) issues.push({ key, message: `${LABELS[key]} must be a number.` });
    else if (n < 0) issues.push({ key, message: `${LABELS[key]} cannot be negative.` });
    else if (PERCENT_KEYS.includes(key) && n > 100) issues.push({ key, message: `${LABELS[key]} must be between 0 and 100%.` });
  };
  // Cost lines may be blank (unknown); when filled they must be valid.
  for (const f of [...RECURRING_FIELDS, ...ONE_TIME_FIELDS]) check(f.key, false);
  const req = requiredOptions(input);
  for (const k of req) check(k, true);
  if (input.baselineEnabled) check("baselineOneTime", false);
  return issues;
}

export interface YearRow {
  year: number;
  recurring: number;
  oneTime: number;
  total: number;
}

export interface TcoResult {
  horizon: number;
  years: YearRow[];
  oneTimeTotal: number;
  recurringTotal: number;
  nominal: number;
  avgAnnual: number;
  /** Present value of the same cash flows; null unless the PV view is on. Never mixed with nominal. */
  presentValue: number | null;
  /** Cost lines left blank — the total excludes them and is partial. */
  unknown: CostKey[];
  baseline: { nominal: number; delta: number; deltaPct: number | null } | null;
}

/**
 * Returns null when inputs are invalid or every cost line is unknown.
 * `recurringAdjPct` applies a user-chosen sensitivity adjustment to recurring costs only.
 */
export function computeTco(input: TcoInput, recurringAdjPct = 0): TcoResult | null {
  if (validate(input).length > 0) return null;
  const allCost = [...RECURRING_FIELDS, ...ONE_TIME_FIELDS];
  const unknown = allCost.filter((f) => isBlank(input[f.key])).map((f) => f.key);
  if (unknown.length === allCost.length) return null;

  const val = (k: FieldKey) => parseNum(input[k]) ?? 0; // only used for known/required values
  const recurringBase = RECURRING_FIELDS.reduce((s, f) => s + (isBlank(input[f.key]) ? 0 : val(f.key)), 0);
  const oneTimeTotal = ONE_TIME_FIELDS.reduce((s, f) => s + (isBlank(input[f.key]) ? 0 : val(f.key)), 0);

  const tax = input.taxMode === "Enter a rate" ? val("taxRatePct") / 100 : 0;
  const esc = input.escalationEnabled ? val("escalationPct") / 100 : 0;
  const recurringYear1 = recurringBase * (1 + recurringAdjPct / 100) * (1 + tax);

  const years: YearRow[] = [];
  for (let y = 1; y <= input.horizon; y++) {
    const recurring = recurringYear1 * (1 + esc) ** (y - 1);
    const oneTime = y === 1 ? oneTimeTotal : 0;
    years.push({ year: y, recurring, oneTime, total: recurring + oneTime });
  }

  const recurringTotal = years.reduce((s, r) => s + r.recurring, 0);
  const nominal = recurringTotal + oneTimeTotal;

  const presentValue = input.pvEnabled
    ? years.reduce((s, r) => s + r.total / (1 + val("discountPct") / 100) ** r.year, 0)
    : null;

  let baseline: TcoResult["baseline"] = null;
  if (input.baselineEnabled) {
    let bNominal = isBlank(input.baselineOneTime) ? 0 : val("baselineOneTime");
    for (let y = 1; y <= input.horizon; y++) bNominal += val("baselineAnnual") * (1 + esc) ** (y - 1);
    const delta = bNominal - nominal;
    baseline = { nominal: bNominal, delta, deltaPct: bNominal > 0 ? (delta / bNominal) * 100 : null };
  }

  return {
    horizon: input.horizon,
    years,
    oneTimeTotal,
    recurringTotal,
    nominal,
    avgAnnual: nominal / input.horizon,
    presentValue,
    unknown,
    baseline,
  };
}

export const labelFor = (k: FieldKey) => LABELS[k];

export function formatMoney(amount: number, currency: Currency): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(Math.round(amount));
}

/** Signed money, e.g. "+$25,650" / "−$25,650". */
export function formatSigned(amount: number, currency: Currency): string {
  const r = Math.round(amount);
  if (r === 0) return formatMoney(0, currency);
  return `${r > 0 ? "+" : "−"}${formatMoney(Math.abs(r), currency)}`;
}

/** Plain-text assumption ledger for "Copy summary" and the inquiry attachment. Figures only. */
export function summarize(input: TcoInput, r: TcoResult | null): string {
  const show = (k: FieldKey) => (isBlank(input[k]) ? "unknown" : input[k]);
  const lines = [
    "Zoiko Shield TCO model — illustrative, not a quote or guarantee",
    `Currency: ${input.currency} · Horizon: ${input.horizon} yr · Taxes: ${input.taxMode === "Excluded" ? "excluded" : `${show("taxRatePct")}%`}`,
    `Escalation: ${input.escalationEnabled ? `${show("escalationPct")}%/yr` : "none"} · View: ${input.pvEnabled ? `nominal + PV @ ${show("discountPct")}%` : "nominal"}`,
    `Recurring /yr — ${RECURRING_FIELDS.map((f) => `${f.label}: ${show(f.key)}`).join(" · ")}`,
    `One-time (year 1) — ${ONE_TIME_FIELDS.map((f) => `${f.label}: ${show(f.key)}`).join(" · ")}`,
  ];
  if (!r) {
    lines.push("Result: not calculated — inputs invalid or no known costs.");
  } else {
    const m = (x: number) => formatMoney(x, input.currency);
    lines.push(
      `Nominal TCO${r.unknown.length ? " (partial)" : ""}: ${m(r.nominal)} · Avg/yr: ${m(r.avgAnnual)} · One-time: ${m(r.oneTimeTotal)} · Recurring: ${m(r.recurringTotal)}`,
    );
    if (r.presentValue !== null) lines.push(`Present value (separate from nominal): ${m(r.presentValue)}`);
    if (r.baseline) lines.push(`Baseline TCO: ${m(r.baseline.nominal)} · Difference (descriptive, not a saving): ${formatSigned(r.baseline.delta, input.currency)}`);
    if (r.unknown.length) lines.push(`Unknown (excluded, not zero): ${r.unknown.map(labelFor).join(", ")}`);
  }
  return lines.join("\n");
}
