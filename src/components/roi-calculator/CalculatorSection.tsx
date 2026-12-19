"use client";

import React, { useEffect, useState } from "react";
import { Check, Copy, Printer, RotateCw, TriangleAlert } from "lucide-react";
import {
  CURRENCIES,
  HORIZONS,
  SCENARIO_TYPES,
  formatMoney,
  formatPct,
  parseNum,
  summarize,
  validate,
  type NumericKey,
  type RoiInput,
  type RoiResult,
} from "./roi";
import { Container, SectionHeading, SelectField, buttonStyles, focusRing } from "./shared";

interface CalculatorSectionProps {
  input: RoiInput;
  result: RoiResult | null;
  edited: ReadonlySet<NumericKey>;
  onChange: (next: RoiInput, editedKey?: NumericKey) => void;
  onReset: () => void;
}

function Group({ n, title, note, children }: { n: number; title: string; note: string; children: React.ReactNode }) {
  return (
    <fieldset className="p-5 sm:p-6">
      <legend className="sr-only">{title}</legend>
      <p aria-hidden="true" className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#56554F]">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#143A4A] text-[11px] text-white">{n}</span>
        {title}
      </p>
      <p className="ml-[34px] mt-1.5 text-[13px] text-[#75726A]">{note}</p>
      <div className="mt-4">{children}</div>
    </fieldset>
  );
}

export function CalculatorSection({ input, result, edited, onChange, onReset }: CalculatorSectionProps) {
  const [asOf, setAsOf] = useState("");
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");
  // Date is rendered client-side only so server and client markup always match.
  useEffect(() => setAsOf(new Date().toLocaleDateString("en-GB")), []);

  const issues = validate(input);
  const issueFor = (k: NumericKey) => issues.find((i) => i.key === k)?.message;
  const symbol = CURRENCIES.find((c) => c.id === input.currency)!.symbol;
  const money = (x: number) => formatMoney(x, input.currency);
  const set = <K extends keyof RoiInput>(key: K, value: RoiInput[K]) => onChange({ ...input, [key]: value });

  const numField = (key: NumericKey, label: string, opts: { hint?: string; prefix?: boolean; suffix?: string; origin?: boolean } = {}) => {
    const issue = issueFor(key);
    const id = `roi-${key}`;
    return (
      <div>
        <div className="mb-1.5 flex min-h-[20px] items-start justify-between gap-2">
          <label htmlFor={id} className="text-[13px] font-semibold text-[#1B1B19]">
            {label}
          </label>
          {opts.hint && <span className="text-xs text-[#75726A]">{opts.hint}</span>}
          {opts.origin && (
            <span
              className={`shrink-0 rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${
                edited.has(key) ? "bg-[#E2F0E6] text-[#2E7D4F]" : "bg-[#ECE6F5] text-[#5E4A8A]"
              }`}
            >
              {edited.has(key) ? "Your estimate" : "Illustrative"}
            </span>
          )}
        </div>
        <div className="relative">
          {opts.prefix && <span aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#75726A]">{symbol}</span>}
          <input
            id={id}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={input[key]}
            onChange={(e) => onChange({ ...input, [key]: e.target.value }, key)}
            aria-invalid={issue ? true : undefined}
            aria-describedby={issue ? `${id}-err` : undefined}
            className={`h-[41px] w-full rounded-lg border bg-[#F5F3EE] text-sm text-[#1B1B19] focus:outline-none focus:ring-2 ${
              issue ? "border-[#D23C3C] focus:ring-[#D23C3C]/20" : "border-[#D6D1C4] focus:border-[#143A4A] focus:ring-[#143A4A]/15"
            } ${opts.prefix ? "pl-7 pr-3" : "px-3"} ${opts.suffix ? "pr-8" : ""}`}
          />
          {opts.suffix && <span aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-[#75726A]">{opts.suffix}</span>}
        </div>
        {issue && (
          <p id={`${id}-err`} className="mt-1.5 text-xs text-[#B3332E]">
            {issue}
          </p>
        )}
      </div>
    );
  };

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summarize(input, result));
      setCopied("done");
    } catch {
      setCopied("failed");
    }
    setTimeout(() => setCopied("idle"), 2500);
  };

  const v = (k: NumericKey) => parseNum(input[k]);
  const ledger: { line: string; sub?: string; formula: string; perMonth: React.ReactNode; total: React.ReactNode }[] = result
    ? [
        {
          line: "Baseline labor",
          sub: "events × hours × hourly cost",
          formula: `${v("eventsPerMonth")} × ${v("hoursPerEvent")} × ${money(v("hourlyCost")!)}`,
          perMonth: money(result.baselineLaborMonthly),
          total: money(result.baselineLaborMonthly * result.horizon),
        },
        {
          line: "Monthly benefit",
          sub: "baseline × time saved × adoption × ramp",
          formula: `× ${v("timeSavedPct")}% × ${v("adoptionPct")}%${v("rampMonths") ? ` · ${v("rampMonths")}-mo ramp` : ""}`,
          perMonth: money(result.monthlyBenefit),
          total: money(result.totalBenefit),
        },
        {
          line: "Recurring + internal cost",
          formula: `${money(v("recurringCost")!)} + ${money(v("internalCost")!)}`,
          perMonth: money(result.recurringMonthly),
          total: money(result.recurringMonthly * result.horizon),
        },
        {
          line: "One-time cost",
          sub: "month 1 only",
          formula: money(result.oneTime),
          perMonth: (
            <>
              {money(result.oneTime)} <span className="text-xs text-[#75726A]">(m1)</span>
            </>
          ),
          total: money(result.oneTime),
        },
        {
          line: "Net value",
          formula: "benefit − cost",
          perMonth: (
            <>
              {money(result.monthlyBenefit - result.recurringMonthly)} <span className="text-xs text-[#75726A]">(steady)</span>
            </>
          ),
          total: money(result.netValue),
        },
        {
          line: "ROI",
          formula: "(benefit − cost) / cost × 100",
          perMonth: "—",
          total: result.roiPct === null ? "Undefined (zero cost)" : `${result.roiPct.toFixed(2)}%`,
        },
      ]
    : [];

  return (
    <section id="calculator" aria-labelledby="roi-calc-title" className="scroll-mt-24 bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="roi-calc-title"
          eyebrow="Calculator"
          title="Build your scenario"
          intro="The fields start with clearly-labeled illustrative values — replace them with your own. Enter no incident details, uploads or customer identifiers; nothing is saved."
        />

        <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_420px]">
          {/* ---------- Inputs ---------- */}
          <form
            noValidate
            onSubmit={(e) => e.preventDefault()}
            aria-label="ROI scenario inputs"
            className="divide-y divide-[#E3DCC9] overflow-hidden rounded-xl border border-[#E3DCC9] bg-white"
          >
            <Group n={1} title="Scenario settings" note="Illustrative starting values — edit freely. One currency per scenario; no FX is invented.">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <SelectField
                  id="roi-currency"
                  label="Currency"
                  value={CURRENCIES.find((c) => c.id === input.currency)!.label}
                  options={CURRENCIES.map((c) => c.label)}
                  onChange={(lbl) => set("currency", CURRENCIES.find((c) => c.label === lbl)!.id)}
                />
                <SelectField
                  id="roi-horizon"
                  label="Horizon"
                  hint="months"
                  value={String(input.horizon)}
                  options={HORIZONS.map(String)}
                  onChange={(h) => set("horizon", Number(h))}
                />
                <SelectField
                  id="roi-scenario"
                  label="Scenario"
                  value={input.scenario}
                  options={SCENARIO_TYPES}
                  onChange={(s) => set("scenario", s as RoiInput["scenario"])}
                />
              </div>
            </Group>

            <Group n={2} title="Operational baseline" note="Your current workload — all user-entered. No labor rates are assumed for you.">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {numField("eventsPerMonth", "Events / month", { origin: true })}
                {numField("hoursPerEvent", "Hours / event", { origin: true })}
                {numField("hourlyCost", "Hourly cost", { origin: true, prefix: true })}
              </div>
            </Group>

            <Group n={3} title="Improvement assumptions" note="Expected change — your estimate. Zero is allowed; nothing defaults to a claimed percentage.">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {numField("timeSavedPct", "Time saved", { suffix: "%", origin: true })}
                {numField("adoptionPct", "Adoption", { suffix: "%", origin: true })}
                {numField("rampMonths", "Ramp", { hint: "months, 0 = none" })}
              </div>
            </Group>

            <Group n={4} title="Program costs" note="Hypothetical spend, itemized. Recurring and one-time are never duplicated.">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {numField("recurringCost", "Recurring / mo", { prefix: true, origin: true })}
                {numField("oneTimeCost", "One-time", { prefix: true, origin: true })}
                {numField("internalCost", "Internal / mo", { prefix: true, hint: "your labor" })}
              </div>
            </Group>

            <Group
              n={5}
              title="Optional: risk / avoided-loss scenario"
              note="Off by default and excluded from the base ROI. We never claim Zoiko Shield prevents a set fraction of incidents."
            >
              <div className="rounded-lg border border-[#EAD9AE] bg-[#F6EBCD] p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p id="roi-risk-label" className="text-[15px] font-bold text-[#1B1B19]">
                      Add a separate avoided-loss scenario
                    </p>
                    <p className="mt-0.5 text-sm text-[#56554F]">
                      Shown as its own line — never folded into base ROI, and no effectiveness is implied.
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={input.riskEnabled}
                    aria-labelledby="roi-risk-label"
                    onClick={() => set("riskEnabled", !input.riskEnabled)}
                    className={`relative mt-1 h-6 w-11 shrink-0 rounded-full transition-colors ${focusRing} ${
                      input.riskEnabled ? "bg-[#143A4A]" : "bg-[#D6D1C4]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                        input.riskEnabled ? "translate-x-[22px]" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </div>
                {input.riskEnabled && (
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {numField("annualLossExposure", "Annual loss exposure", { prefix: true, hint: "your figure" })}
                    {numField("assumedReductionPct", "Assumed reduction", { suffix: "%", hint: "your assumption" })}
                  </div>
                )}
              </div>
            </Group>
          </form>

          {/* ---------- Result ---------- */}
          <aside aria-labelledby="roi-result-title" className="overflow-hidden rounded-xl border border-[#E3DCC9] bg-white lg:sticky lg:top-28">
            <div className="bg-[#143A4A] px-5 py-5 text-white">
              <h3 id="roi-result-title" className="text-[11px] font-bold uppercase tracking-[0.12em] text-white/60">
                Illustrative scenario · {input.horizon}-month
              </h3>
              {result ? (
                <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-4" aria-live="polite">
                  {[
                    [money(result.netValue), "Net value (horizon)"],
                    [result.roiPct === null ? "—" : formatPct(result.roiPct), "ROI"],
                    [result.paybackMonth ? `Month ${result.paybackMonth}` : "Not reached", "Payback"],
                    [money(result.monthlyBenefit), "Monthly benefit"],
                  ].map(([val, label]) => (
                    <div key={label} className="flex flex-col-reverse">
                      <dt className="text-xs text-white/65">{label}</dt>
                      <dd className="text-[26px] font-extrabold leading-tight tracking-[-0.01em]">{val}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <div aria-live="polite">
                  <p className="mt-2 text-2xl font-extrabold">No result yet</p>
                  <p className="mt-1.5 text-xs text-white/70">
                    {issues.length} input{issues.length === 1 ? "" : "s"} incomplete or invalid — no number is shown rather than a fabricated one.
                  </p>
                </div>
              )}
            </div>

            <div className="px-5 pb-5">
              {result && (
                <ul>
                  {[
                    ["Total benefit", `labor time value, ${result.horizon} mo`, money(result.totalBenefit)],
                    ["Total cost", "recurring + one-time + internal", money(result.totalCost)],
                    ["Net value", "", money(result.netValue)],
                  ].map(([label, sub, val]) => (
                    <li key={label} className="flex items-start justify-between gap-4 border-b border-[#ECE7DA] py-3.5">
                      <span>
                        <span className="block text-sm text-[#1B1B19]">{label}</span>
                        {sub && <span className="text-xs text-[#75726A]">{sub}</span>}
                      </span>
                      <span className="text-sm font-semibold text-[#1B1B19]">{val}</span>
                    </li>
                  ))}
                  {result.avoidedLoss !== null && (
                    <li className="flex items-start justify-between gap-4 border-b border-[#ECE7DA] py-3.5">
                      <span>
                        <span className="block text-sm text-[#1B1B19]">Avoided-loss scenario</span>
                        <span className="text-xs text-[#9A6B12]">your assumption · excluded from ROI</span>
                      </span>
                      <span className="text-sm font-semibold text-[#9A6B12]">{money(result.avoidedLoss)}</span>
                    </li>
                  )}
                </ul>
              )}

              <dl className="mt-4 space-y-1.5 text-xs">
                {[
                  ["Horizon · currency", `${input.horizon} mo · ${symbol}`],
                  ["Scenario", input.scenario],
                  ["Risk scenario", input.riskEnabled ? "On (separate line)" : "Off (excluded)"],
                  ["As of", asOf || "—"],
                ].map(([k, val]) => (
                  <div key={k} className="flex justify-between gap-4">
                    <dt className="text-[#75726A]">{k}</dt>
                    <dd className="text-right text-[#3A3935]">{val}</dd>
                  </div>
                ))}
              </dl>

              <p className="mt-4 flex items-start gap-2 rounded-lg border border-dashed border-[#D6D1C4] bg-[#F5F3EE] px-3.5 py-3 text-xs leading-relaxed text-[#3A3935]">
                <TriangleAlert aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B7791F]" />
                Illustrative results based on your assumptions. Not a quote or guarantee; actual outcomes may differ.
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <a href="#discuss-scenario" className={`rounded-lg px-3 py-3 text-center text-sm font-semibold ${buttonStyles.red} ${focusRing}`}>
                  Discuss this scenario
                </a>
                <a href="/cost-estimator" className={`rounded-lg px-3 py-3 text-center text-sm font-semibold ${buttonStyles.outline} ${focusRing}`}>
                  Estimate Your Cost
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
                <button type="button" onClick={onReset} className={`inline-flex items-center gap-1.5 rounded hover:text-[#C8382F] ${focusRing}`}>
                  <RotateCw aria-hidden="true" className="h-3.5 w-3.5" />
                  Reset
                </button>
              </div>
              <span role="status" className="sr-only">
                {copied === "done" ? "Summary copied to clipboard" : copied === "failed" ? "Could not copy the summary" : ""}
              </span>
            </div>
          </aside>
        </div>

        {/* ---------- Ledger ---------- */}
        <h3 className="mt-12 text-lg font-bold tracking-[-0.01em] text-[#1B1B19]">Calculation ledger</h3>
        <p className="mt-1 text-sm text-[#56554F]">Every result traces to these equations and period totals. Figures round for display only.</p>
        {result ? (
          <div className="mt-4 overflow-x-auto rounded-xl border border-[#E3DCC9] bg-white">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <caption className="sr-only">Calculation ledger for the base scenario over {result.horizon} months</caption>
              <thead>
                <tr className="bg-[#F5F3EE]">
                  <th scope="col" className="w-[36%] bg-[#143A4A] px-5 py-4 text-[13px] font-semibold text-white">Line</th>
                  <th scope="col" className="px-5 py-4 text-[13px] font-semibold text-[#1B1B19]">Formula</th>
                  <th scope="col" className="px-5 py-4 text-right text-[13px] font-semibold text-[#1B1B19]">Per month</th>
                  <th scope="col" className="px-5 py-4 text-right text-[13px] font-semibold text-[#1B1B19]">Horizon total</th>
                </tr>
              </thead>
              <tbody className="text-[13.5px] text-[#3A3935]">
                {ledger.map((row) => (
                  <tr key={row.line} className="border-t border-[#ECE7DA]">
                    <th scope="row" className="px-5 py-3.5 font-semibold text-[#1B1B19]">
                      {row.line}
                      {row.sub && <span className="block text-xs font-normal text-[#75726A]">{row.sub}</span>}
                    </th>
                    <td className="px-5 py-3.5 text-xs text-[#56554F]">{row.formula}</td>
                    <td className="px-5 py-3.5 text-right tabular-nums">{row.perMonth}</td>
                    <td className="px-5 py-3.5 text-right tabular-nums">{row.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="mt-4 rounded-xl border border-[#E3DCC9] bg-white px-5 py-4 text-sm text-[#56554F]">
            The ledger appears once every required input is complete and valid.
          </p>
        )}
      </Container>
    </section>
  );
}
