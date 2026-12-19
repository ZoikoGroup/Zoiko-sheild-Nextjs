"use client";

import React, { useEffect, useState } from "react";
import { Check, Clock, Copy, Info, Printer, TriangleAlert } from "lucide-react";
import {
  ADD_ONS,
  CURRENCIES,
  MARKETS,
  PLANS,
  SERVICES,
  clampQty,
  formatMoney,
  summarize,
  type Estimate,
  type EstimateInput,
  type EstimateLine,
  type OptionItem,
} from "./estimate";
import { Container, SectionHeading, SelectField, buttonStyles, fieldHint, fieldLabel, focusRing } from "./shared";

interface EstimatorSectionProps {
  input: EstimateInput;
  estimate: Estimate;
  onChange: (next: EstimateInput) => void;
}

function StepLabel({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <h3 className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#56554F]">
      <span aria-hidden="true" className="flex h-6 w-6 items-center justify-center rounded-full bg-[#143A4A] text-[11px] text-white">
        {n}
      </span>
      {children}
    </h3>
  );
}

function KindTag({ kind }: { kind: OptionItem["kind"] }) {
  return kind === "quote" ? (
    <span className="shrink-0 text-xs font-semibold text-[#B7791F]">Service · quote</span>
  ) : (
    <span className="shrink-0 text-xs font-semibold text-[#2F5D7F]">Driver</span>
  );
}

function LineValue({ line, currency, priced }: { line: EstimateLine; currency: EstimateInput["currency"]; priced: boolean }) {
  if (line.status === "quote-required") return <span className="text-[13px] font-semibold text-[#B7791F]">Quote required</span>;
  if (line.status === "included") return <span className="text-[13px] text-[#2E7D4F]">Included</span>;
  if (line.status === "priced" && line.amount !== null && priced) {
    return (
      <span className="text-sm font-semibold text-[#1B1B19]">
        {formatMoney(line.amount, currency)} <span className="text-[10px] font-bold uppercase text-[#9A6B12]">sample</span>
      </span>
    );
  }
  return <span className="text-[13px] italic text-[#75726A]">Rate pending</span>;
}

export function EstimatorSection({ input, estimate, onChange }: EstimatorSectionProps) {
  const [asOf, setAsOf] = useState("");
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");
  const set = <K extends keyof EstimateInput>(key: K, value: EstimateInput[K]) => onChange({ ...input, [key]: value });
  const toggleIn = (key: "addOns" | "services", id: string) =>
    set(key, input[key].includes(id) ? input[key].filter((x) => x !== id) : [...input[key], id]);

  // Date is rendered client-side only so server and client markup always match.
  useEffect(() => setAsOf(new Date().toLocaleDateString("en-GB")), []);

  const plan = PLANS.find((p) => p.id === input.plan)!;
  const currency = CURRENCIES.find((c) => c.id === input.currency)!;
  const endpoints = clampQty(input.endpoints);
  const identities = clampQty(input.identities);
  const intervalLabel = input.interval === "annual" ? "per year (12× monthly projection)" : "per month";

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summarize(input, estimate));
      setCopied("done");
    } catch {
      setCopied("failed");
    }
    setTimeout(() => setCopied("idle"), 2500);
  };

  const qtyField = (key: "endpoints" | "identities", label: string, included: number | null) => {
    const qty = key === "endpoints" ? endpoints : identities;
    const over = included === null ? 0 : Math.max(0, qty - included);
    return (
      <div>
        <div className="flex items-end justify-between gap-4">
          <label htmlFor={`ce-${key}`} className="text-[15px] font-semibold text-[#1B1B19]">
            {label}
          </label>
          <span className="text-xs text-[#75726A]">{included === null ? "Scoped in review" : `${included} included`}</span>
        </div>
        <div className="mt-2 flex justify-end">
          <input
            id={`ce-${key}`}
            type="number"
            inputMode="numeric"
            min={0}
            max={1000000}
            step={1}
            value={input[key]}
            onChange={(e) => set(key, clampQty(e.target.valueAsNumber))}
            aria-describedby={`ce-${key}-note`}
            className="h-10 w-[92px] rounded-md border-2 border-[#3A3935]/70 bg-white px-3 text-sm text-[#1B1B19] focus:border-[#143A4A] focus:outline-none focus:ring-2 focus:ring-[#143A4A]/20"
          />
        </div>
        <p id={`ce-${key}-note`} className={`mt-2 text-[13px] font-semibold ${over > 0 ? "text-[#B7791F]" : "text-[#2E7D4F]"}`}>
          {included === null
            ? "Quantities inform the review — no allowance is assumed."
            : over > 0
              ? `${over} over the ${included} included → billable`
              : `Within the ${included} included`}
        </p>
      </div>
    );
  };

  const optionRow = (item: OptionItem, key: "addOns" | "services") => (
    <li key={item.id} className="border-b border-[#ECE7DA] py-3 last:border-b-0">
      <label className="flex cursor-pointer items-center gap-3">
        <input
          type="checkbox"
          checked={input[key].includes(item.id)}
          onChange={() => toggleIn(key, item.id)}
          className="h-[18px] w-[18px] shrink-0 accent-[#143A4A]"
        />
        <span className="min-w-0 flex-1 text-[15px] font-semibold text-[#1B1B19]">
          {item.name} <span className="block text-xs font-normal text-[#75726A] sm:ml-1 sm:inline">{item.description}</span>
        </span>
        <KindTag kind={item.kind} />
      </label>
    </li>
  );

  return (
    <section id="estimator" aria-labelledby="ce-estimator-title" className="scroll-mt-24 bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="ce-estimator-title"
          eyebrow="Estimator"
          title="Build a cost scope"
          intro="Enter categories and quantities only — never hostnames, IPs, tenant IDs, credentials or logs. This defaults to a scope & cost-driver view; turn on sample rates to see how the calculation mechanics work."
        />

        <div className="mt-8 flex flex-col gap-4 rounded-xl border border-[#E3DCC9] bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13.5px] leading-relaxed text-[#3A3935]">
            <strong className="text-[#1B1B19]">Rate mode.</strong> No approved public rate card is wired in, so amounts
            stay as cost drivers by default. Toggle on clearly-labeled sample rates to demonstrate the math — these are
            illustrative only and never represent an actual Zoiko Shield price.
          </p>
          <button
            type="button"
            role="switch"
            aria-checked={input.sampleRates}
            onClick={() => set("sampleRates", !input.sampleRates)}
            className={`flex shrink-0 items-center gap-3 rounded-full text-sm font-semibold text-[#1B1B19] ${focusRing}`}
          >
            <span
              aria-hidden="true"
              className={`relative h-6 w-11 rounded-full transition-colors ${input.sampleRates ? "bg-[#143A4A]" : "bg-[#D6D1C4]"}`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                  input.sampleRates ? "translate-x-[22px]" : "translate-x-0.5"
                }`}
              />
            </span>
            Preview with sample rates
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_420px]">
          {/* ---------- Inputs ---------- */}
          <div className="divide-y divide-[#E3DCC9] overflow-hidden rounded-xl border border-[#E3DCC9] bg-white">
            <div className="p-5 sm:p-6">
              <StepLabel n={1}>Market &amp; currency</StepLabel>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <SelectField id="ce-market" label="Market" hint="request ≠ availability" value={input.market} options={MARKETS} onChange={(v) => set("market", v)} />
                <div>
                  <label htmlFor="ce-currency" className={fieldLabel}>
                    Currency <span className={fieldHint}>(one per estimate)</span>
                  </label>
                  <select
                    id="ce-currency"
                    value={input.currency}
                    onChange={(e) => set("currency", e.target.value as EstimateInput["currency"])}
                    className="h-[41px] w-full rounded-lg border border-[#D6D1C4] bg-[#F5F3EE] px-3 text-sm text-[#1B1B19] focus:border-[#143A4A] focus:outline-none focus:ring-2 focus:ring-[#143A4A]/15"
                  >
                    {CURRENCIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <fieldset className="p-5 sm:p-6">
              <legend className="sr-only">Plan</legend>
              <StepLabel n={2}>Plan</StepLabel>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {PLANS.map((p) => {
                  const on = p.id === input.plan;
                  return (
                    <label
                      key={p.id}
                      className={`cursor-pointer rounded-lg border-2 p-4 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#D23C3C] ${
                        on ? "border-[#D23C3C] bg-white" : "border-[#E3DCC9] bg-[#F5F3EE] hover:border-[#143A4A]/40"
                      }`}
                    >
                      <input type="radio" name="ce-plan" value={p.id} checked={on} onChange={() => set("plan", p.id)} className="sr-only" />
                      <span className="block text-[15px] font-bold text-[#1B1B19]">{p.name}</span>
                      <span className="mt-1.5 block text-xs leading-relaxed text-[#75726A]">
                        {p.quoteOnly ? "Qualified scope" : `Incl. ${p.includedEndpoints} endpoints · ${p.includedIdentities} identities`}
                      </span>
                      {p.quoteOnly && <span className="mt-2 block text-[11px] font-bold uppercase tracking-[0.08em] text-[#6B4C9A]">Quote only</span>}
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="space-y-6 p-5 sm:p-6">
              <StepLabel n={3}>Coverage &amp; usage</StepLabel>
              {qtyField("endpoints", "Endpoints", plan.includedEndpoints)}
              {qtyField("identities", "Identities", plan.includedIdentities)}
            </div>

            <div className="p-5 sm:p-6">
              <StepLabel n={4}>Add-ons</StepLabel>
              <ul className="mt-2">{ADD_ONS.map((a) => optionRow(a, "addOns"))}</ul>
            </div>

            <div className="p-5 sm:p-6">
              <StepLabel n={5}>Services</StepLabel>
              <ul className="mt-2">{SERVICES.map((s) => optionRow(s, "services"))}</ul>
            </div>

            <div className="p-5 sm:p-6">
              <StepLabel n={6}>Billing interval</StepLabel>
              <div className="mt-4 grid grid-cols-1 items-end gap-4 sm:grid-cols-2">
                <SelectField
                  id="ce-interval"
                  label="Interval"
                  value={input.interval === "annual" ? "Annual view" : "Monthly"}
                  options={["Monthly", "Annual view"]}
                  onChange={(v) => set("interval", v === "Annual view" ? "annual" : "monthly")}
                />
                <p className="text-xs leading-relaxed text-[#75726A]">
                  An annual view is a 12× monthly projection, not a separate annual offer or discount.
                </p>
              </div>
            </div>
          </div>

          {/* ---------- Preview ---------- */}
          <aside aria-labelledby="ce-preview-title" className="overflow-hidden rounded-xl border border-[#E3DCC9] bg-white lg:sticky lg:top-28">
            <div className="bg-[#143A4A] px-5 py-5 text-white">
              <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-white/60">
                <Clock aria-hidden="true" className="h-3.5 w-3.5" />
                Scope preview
              </p>
              <h3 id="ce-preview-title" className="mt-2 text-2xl font-extrabold tracking-[-0.01em]">
                {estimate.priced && estimate.recurringTotal !== null ? (
                  <>
                    {formatMoney(estimate.recurringTotal, input.currency)}
                    <span className="ml-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#F6E6C2]">sample</span>
                  </>
                ) : plan.quoteOnly ? (
                  "Quote required"
                ) : (
                  "Rates pending validation"
                )}
              </h3>
              <p className="mt-1.5 text-xs text-white/65">
                {estimate.priced
                  ? `Recurring ${intervalLabel}${estimate.oneTimeTotal ? ` · plus ${formatMoney(estimate.oneTimeTotal, input.currency)} one-time` : ""}`
                  : plan.quoteOnly
                    ? "Scope and pricing come from commercial review"
                    : "Turn on sample rates to preview amounts"}
              </p>
            </div>

            <div className="px-5 pb-5">
              <ul aria-live="polite">
                {estimate.lines.map((l) => (
                  <li key={l.label} className="flex items-start justify-between gap-4 border-b border-[#ECE7DA] py-3">
                    <span>
                      <span className="block text-sm font-medium text-[#1B1B19]">{l.label}</span>
                      <span className="text-xs text-[#75726A]">{l.detail}</span>
                    </span>
                    <LineValue line={l} currency={input.currency} priced={estimate.priced} />
                  </li>
                ))}
              </ul>

              {(estimate.notice || !estimate.priced) && (
                <p className="mt-4 flex items-start gap-2 rounded-lg border border-[#B9D0E3] bg-[#E3EDF5] px-3.5 py-3 text-[13px] leading-relaxed text-[#2F5D7F]">
                  <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                  {estimate.notice ?? (
                    <span>
                      Showing cost <strong>drivers</strong>, included allowances and overage — no monetary total, because
                      no approved rate record is wired in. This is the honest default; a number is never invented.
                    </span>
                  )}
                </p>
              )}

              {estimate.quoteItems.length > 0 && !plan.quoteOnly && (
                <p className="mt-3 text-[13px] text-[#56554F]">
                  <strong className="text-[#B7791F]">Not in totals:</strong> {estimate.quoteItems.join(", ")} — priced by
                  commercial review, never counted as $0.
                </p>
              )}

              <dl className="mt-4 space-y-1.5 border-t border-[#ECE7DA] pt-4 text-xs">
                {[
                  ["Rate version", estimate.rateVersion],
                  ["Market · currency", `${input.market} · ${currency.symbol}`],
                  ["Taxes", "Excluded / unknown"],
                  ["As of", asOf || "—"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4">
                    <dt className="text-[#75726A]">{k}</dt>
                    <dd className="text-right text-[#3A3935]">{v}</dd>
                  </div>
                ))}
              </dl>

              <p className="mt-4 flex items-start gap-2 rounded-lg border border-dashed border-[#D6D1C4] bg-[#F5F3EE] px-3.5 py-3 text-xs leading-relaxed text-[#3A3935]">
                <TriangleAlert aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B7791F]" />
                Indicative planning view. Not a quote, order or guaranteed rate; taxes excluded or unknown.
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <a href="#request-quote" className={`rounded-lg px-3 py-3 text-center text-sm font-semibold ${buttonStyles.red} ${focusRing}`}>
                  Request a scoped quote
                </a>
                <a href="#compare" className={`rounded-lg px-3 py-3 text-center text-sm font-semibold ${buttonStyles.outline} ${focusRing}`}>
                  Compare scenarios
                </a>
              </div>
              <div className="mt-3 flex justify-center gap-5 text-[13px] text-[#3A3935]">
                <button type="button" onClick={() => window.print()} className={`inline-flex items-center gap-1.5 rounded hover:text-[#C8382F] ${focusRing}`}>
                  <Printer aria-hidden="true" className="h-3.5 w-3.5" />
                  Print
                </button>
                <button type="button" onClick={copySummary} className={`inline-flex items-center gap-1.5 rounded hover:text-[#C8382F] ${focusRing}`}>
                  {copied === "done" ? <Check aria-hidden="true" className="h-3.5 w-3.5 text-[#2E7D4F]" /> : <Copy aria-hidden="true" className="h-3.5 w-3.5" />}
                  {copied === "done" ? "Copied" : copied === "failed" ? "Copy unavailable" : "Copy summary"}
                </button>
              </div>
              <span role="status" className="sr-only">
                {copied === "done" ? "Summary copied to clipboard" : copied === "failed" ? "Could not copy the summary" : ""}
              </span>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
