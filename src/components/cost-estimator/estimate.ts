// Pure estimate model for the Cost Estimator page.
//
// No approved public rate card is wired in. By default the estimate shows cost
// drivers only (allowances, billable overage, quote-only items) and never a
// monetary amount. SAMPLE_RATES exist solely to demonstrate the mechanics when
// the user explicitly opts in; they are illustrative, USD-only, and never
// converted into another currency.

export type PlanId = "starter" | "growth" | "enterprise";
export type Currency = "USD" | "GBP" | "EUR" | "CAD" | "AUD";
export type Interval = "monthly" | "annual";

export interface Plan {
  id: PlanId;
  name: string;
  includedEndpoints: number | null;
  includedIdentities: number | null;
  quoteOnly: boolean;
}

export const PLANS: Plan[] = [
  { id: "starter", name: "Starter", includedEndpoints: 50, includedIdentities: 25, quoteOnly: false },
  { id: "growth", name: "Growth", includedEndpoints: 250, includedIdentities: 100, quoteOnly: false },
  { id: "enterprise", name: "Enterprise", includedEndpoints: null, includedIdentities: null, quoteOnly: true },
];

export type ItemKind = "driver" | "quote";

export interface OptionItem {
  id: string;
  name: string;
  description: string;
  kind: ItemKind;
  billing: "recurring" | "one-time";
}

export const ADD_ONS: OptionItem[] = [
  { id: "retention", name: "Extended retention", description: "Longer evidence / log retention window", kind: "driver", billing: "recurring" },
  { id: "premium-support", name: "Premium support", description: "Extended coverage & response targets", kind: "driver", billing: "recurring" },
  { id: "managed-response", name: "Managed response", description: "Operated detection & response service", kind: "quote", billing: "recurring" },
];

export const SERVICES: OptionItem[] = [
  { id: "onboarding", name: "Guided onboarding", description: "One-time setup & enablement", kind: "driver", billing: "one-time" },
  { id: "custom-integration", name: "Custom integration", description: "Connector not in the registry", kind: "quote", billing: "one-time" },
];

export const MARKETS = ["United States", "United Kingdom", "European Union", "Canada", "Australia"] as const;
export const CURRENCIES: { id: Currency; label: string; symbol: string }[] = [
  { id: "USD", label: "USD ($)", symbol: "$" },
  { id: "GBP", label: "GBP (£)", symbol: "£" },
  { id: "EUR", label: "EUR (€)", symbol: "€" },
  { id: "CAD", label: "CAD ($)", symbol: "$" },
  { id: "AUD", label: "AUD ($)", symbol: "$" },
];

/** Illustrative only — never an actual Zoiko Shield price. Monthly amounts, USD. */
export const SAMPLE_RATES = {
  version: "Sample v0 (illustrative)",
  currency: "USD" as Currency,
  base: { starter: 400, growth: 1500 } as Record<Exclude<PlanId, "enterprise">, number>,
  endpointOverage: { starter: 6, growth: 5 } as Record<Exclude<PlanId, "enterprise">, number>,
  identityOverage: { starter: 3, growth: 2.5 } as Record<Exclude<PlanId, "enterprise">, number>,
  options: { retention: 150, "premium-support": 300, onboarding: 1200 } as Record<string, number>,
};

export interface EstimateInput {
  market: string;
  currency: Currency;
  plan: PlanId;
  endpoints: number;
  identities: number;
  addOns: string[];
  services: string[];
  interval: Interval;
  sampleRates: boolean;
}

export const DEFAULT_INPUT: EstimateInput = {
  market: "United States",
  currency: "USD",
  plan: "starter",
  endpoints: 80,
  identities: 40,
  addOns: [],
  services: [],
  interval: "monthly",
  sampleRates: false,
};

export interface EstimateLine {
  label: string;
  detail: string;
  billing: "recurring" | "one-time";
  /** Amount in the estimate currency, or null when unpriced. */
  amount: number | null;
  /** Why the amount is missing (rendered instead of a number). */
  status: "priced" | "rate-pending" | "quote-required" | "included";
}

export interface Estimate {
  lines: EstimateLine[];
  /** True only when sample rates are on and apply to the chosen currency. */
  priced: boolean;
  /** Recurring subtotal for the chosen interval; null when not priceable. */
  recurringTotal: number | null;
  oneTimeTotal: number | null;
  /** Items that need commercial review and are excluded from totals. */
  quoteItems: string[];
  rateVersion: string;
  notice: string | null;
}

/** Normalize a quantity input: whole, non-negative, bounded. */
export function clampQty(n: number): number {
  if (!Number.isFinite(n)) return 0;
  return Math.min(1_000_000, Math.max(0, Math.floor(n)));
}

const billable = (qty: number, included: number | null) => (included === null ? 0 : Math.max(0, qty - included));

export function computeEstimate(input: EstimateInput): Estimate {
  const plan = PLANS.find((p) => p.id === input.plan) ?? PLANS[0]!;
  const endpoints = clampQty(input.endpoints);
  const identities = clampQty(input.identities);
  const months = input.interval === "annual" ? 12 : 1;

  const ratesApply = input.sampleRates && input.currency === SAMPLE_RATES.currency;
  let notice: string | null = null;
  if (input.sampleRates && !ratesApply) {
    notice = `Sample rates exist in ${SAMPLE_RATES.currency} only — no currency is converted, so amounts stay pending.`;
  }
  if (plan.quoteOnly) {
    notice = `${plan.name} is quote-only: its scope and pricing come from commercial review, so no amount is shown.`;
  }

  const priceable = ratesApply && !plan.quoteOnly;
  const rate = (value: number | undefined): Pick<EstimateLine, "amount" | "status"> =>
    priceable && value !== undefined ? { amount: value, status: "priced" } : { amount: null, status: "rate-pending" };

  const lines: EstimateLine[] = [];
  const quoteItems: string[] = [];

  if (plan.quoteOnly) {
    lines.push({ label: `${plan.name} scope`, detail: "qualified scope", billing: "recurring", amount: null, status: "quote-required" });
    quoteItems.push(`${plan.name} plan`);
  } else {
    const id = plan.id as Exclude<PlanId, "enterprise">;
    const epBillable = billable(endpoints, plan.includedEndpoints);
    const idBillable = billable(identities, plan.includedIdentities);

    lines.push({ label: `${plan.name} base`, detail: "recurring driver", billing: "recurring", ...rate(SAMPLE_RATES.base[id] * months) });
    lines.push(
      epBillable > 0
        ? {
            label: "Endpoint overage",
            detail: `${epBillable} billable (allow ${plan.includedEndpoints})`,
            billing: "recurring",
            ...rate(epBillable * SAMPLE_RATES.endpointOverage[id] * months),
          }
        : { label: "Endpoints", detail: `${endpoints} within the ${plan.includedEndpoints} included`, billing: "recurring", amount: 0, status: "included" },
    );
    lines.push(
      idBillable > 0
        ? {
            label: "Identity overage",
            detail: `${idBillable} billable (allow ${plan.includedIdentities})`,
            billing: "recurring",
            ...rate(idBillable * SAMPLE_RATES.identityOverage[id] * months),
          }
        : { label: "Identities", detail: `${identities} within the ${plan.includedIdentities} included`, billing: "recurring", amount: 0, status: "included" },
    );
  }

  for (const item of [...ADD_ONS, ...SERVICES]) {
    if (!input.addOns.includes(item.id) && !input.services.includes(item.id)) continue;
    const detail = item.billing === "one-time" ? "one-time" : "recurring";
    if (item.kind === "quote") {
      lines.push({ label: item.name, detail: `${detail} · service`, billing: item.billing, amount: null, status: "quote-required" });
      quoteItems.push(item.name);
    } else {
      const base = SAMPLE_RATES.options[item.id];
      const amount = base === undefined ? undefined : item.billing === "recurring" ? base * months : base;
      lines.push({ label: item.name, detail, billing: item.billing, ...rate(amount) });
    }
  }

  // Quote-required lines are listed separately and never counted as zero.
  const sum = (billing: EstimateLine["billing"]) =>
    priceable
      ? lines
          .filter((l) => l.billing === billing && l.status !== "quote-required")
          .reduce((acc, l) => acc + (l.amount ?? 0), 0)
      : null;

  return {
    lines,
    priced: priceable,
    recurringTotal: sum("recurring"),
    oneTimeTotal: sum("one-time"),
    quoteItems,
    rateVersion: ratesApply ? SAMPLE_RATES.version : "None wired",
    notice,
  };
}

export function formatMoney(amount: number, currency: Currency): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 2 }).format(amount);
}

/** Plain-text summary for "Copy summary" and the inquiry attachment. Quantities & options only. */
export function summarize(input: EstimateInput, est: Estimate): string {
  const plan = PLANS.find((p) => p.id === input.plan)!;
  const opts = [...ADD_ONS, ...SERVICES].filter((o) => input.addOns.includes(o.id) || input.services.includes(o.id)).map((o) => o.name);
  const lines = [
    `Zoiko Shield indicative estimate — not a quote`,
    `Market: ${input.market} · Currency: ${input.currency} · Interval: ${input.interval}`,
    `Plan: ${plan.name}${plan.quoteOnly ? " (quote only)" : ""}`,
    `Endpoints: ${clampQty(input.endpoints)} · Identities: ${clampQty(input.identities)}`,
    `Options: ${opts.length ? opts.join(", ") : "none"}`,
    `Rate version: ${est.rateVersion}`,
  ];
  if (est.priced && est.recurringTotal !== null) {
    lines.push(`Recurring (${input.interval}, sample): ${formatMoney(est.recurringTotal, input.currency)}`);
  }
  if (est.quoteItems.length) lines.push(`Quote required: ${est.quoteItems.join(", ")}`);
  lines.push("Taxes excluded / unknown.");
  return lines.join("\n");
}
