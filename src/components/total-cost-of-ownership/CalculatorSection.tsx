"use client";

import React, { useEffect, useState } from "react";
import { Check, Copy, Printer, RotateCw, TriangleAlert } from "lucide-react";
import {
  CURRENCIES,
  HORIZONS,
  ONE_TIME_FIELDS,
  RECURRING_FIELDS,
  TAX_MODES,
  formatMoney,
  formatSigned,
  labelFor,
  summarize,
  validate,
  type FieldKey,
  type TcoInput,
  type TcoResult,
} from "./tco";
import { ONE_TIME_COLOR, RECURRING_COLOR, YearChart } from "./YearChart";
import { Container, SectionHeading, SelectField, buttonStyles, focusRing } from "./shared";

interface CalculatorSectionProps {
  input: TcoInput;
  result: TcoResult | null;
  edited: boolean;
  onChange: (next: TcoInput) => void;
  onReset: () => void;
}

function Group({ n, title, badge, note, children }: { n: number; title: string; badge?: { text: string; tone: "blue" | "red" }; note: string; children: React.ReactNode }) {
  return (
    <fieldset className="p-5 sm:p-6">
      <legend className="sr-only">{title}</legend>
      <p aria-hidden="true" className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#56554F]">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#143A4A] text-[11px] text-white">{n}</span>
        {title}
        {badge && (
          <span
            className={`rounded-full px-2 py-0.5 text-[10.5px] tracking-[0.08em] ${
              badge.tone === "blue" ? "bg-[#E3EDF5] text-[#1D5A86]" : "bg-[#FBE4E1] text-[#B3332E]"
            }`}
          >
            {badge.text}
          </span>
        )}
      </p>
      <p className="ml-[34px] mt-1.5 text-[13px] text-[#75726A]">{note}</p>
      <div className="mt-4">{children}</div>
    </fieldset>
  );
}

function Toggle({ id, label, on, onToggle }: { id: string; label: string; on: boolean; onToggle: () => void }) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={on}
      onClick={onToggle}
      className={`flex items-center justify-center gap-2.5 rounded-full border px-4 py-2.5 text-[13.5px] font-semibold transition-colors ${focusRing} ${
        on ? "border-[#143A4A] bg-[#EAF1F3] text-[#143A4A]" : "border-[#DCD6CA] bg-[#F5F3EE] text-[#1B1B19] hover:border-[#143A4A]/50"
      }`}
    >
      <span aria-hidden="true" className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${on ? "bg-[#143A4A]" : "bg-[#D6D1C4]"}`}>
        <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform ${on ? "translate-x-[18px]" : "translate-x-0.5"}`} />
      </span>
      {label}
    </button>
  );
}

export function CalculatorSection({ input, result, edited, onChange, onReset }: CalculatorSectionProps) {
  const [asOf, setAsOf] = useState("");
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");
  // Date is rendered client-side only so server and client markup always match.
  useEffect(() => setAsOf(new Date().toLocaleDateString("en-GB")), []);

  const issues = validate(input);
  const issueFor = (k: FieldKey) => issues.find((i) => i.key === k)?.message;
  const symbol = CURRENCIES.find((c) => c.id === input.currency)!.symbol;
  const money = (x: number) => formatMoney(x, input.currency);
  const set = <K extends keyof TcoInput>(key: K, value: TcoInput[K]) => onChange({ ...input, [key]: value });

  const field = (key: FieldKey, label: string, opts: { unit?: string; pct?: boolean; hint?: string } = {}) => {
    const issue = issueFor(key);
    const id = `tco-${key}`;
    return (
      <div key={key}>
        <div className="mb-1.5 flex min-h-[20px] items-center justify-between gap-2">
          <label htmlFor={id} className="text-[13px] font-semibold text-[#1B1B19]">
            {label}
          </label>
          {opts.unit && <span className="rounded-full bg-[#EFEBE1] px-2 py-0.5 text-[10.5px] text-[#56554F]">{opts.unit}</span>}
          {opts.hint && <span className="text-xs text-[#75726A]">{opts.hint}</span>}
        </div>
        <div className="relative">
          {!opts.pct && (
            <span aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#75726A]">
              {symbol}
            </span>
          )}
          <input
            id={id}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            placeholder="Unknown"
            value={input[key]}
            onChange={(e) => onChange({ ...input, [key]: e.target.value })}
            aria-invalid={issue ? true : undefined}
            aria-describedby={issue ? `${id}-err` : undefined}
            className={`h-[41px] w-full rounded-lg border bg-[#F5F3EE] text-sm text-[#1B1B19] placeholder:text-[#A29E93] focus:outline-none focus:ring-2 ${
              issue ? "border-[#D23C3C] focus:ring-[#D23C3C]/20" : "border-[#D6D1C4] focus:border-[#143A4A] focus:ring-[#143A4A]/15"
            } ${opts.pct ? "pl-3 pr-8" : "pl-7 pr-3"}`}
          />
          {opts.pct && (
            <span aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-[#75726A]">
              %
            </span>
          )}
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

  const partial = !!result && result.unknown.length > 0;
  const optionsOn = input.taxMode === "Enter a rate" || input.escalationEnabled || input.pvEnabled || input.baselineEnabled;

  return (
    <section id="calculator" aria-labelledby="tco-calc-title" className="scroll-mt-24 bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="tco-calc-title"
          eyebrow="TCO Calculator"
          title="Build your comparison"
          intro="Fields start with clearly-labeled illustrative values — replace them with your own. Leave anything you don't know blank; it stays unknown and the total is shown as partial, never a fabricated zero. Enter no contract files or sensitive data; nothing is saved."
        />

        <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_420px]">
          {/* ---------- Inputs ---------- */}
          <form
            noValidate
            onSubmit={(e) => e.preventDefault()}
            aria-label="TCO model inputs"
            className="divide-y divide-[#E3DCC9] overflow-hidden rounded-xl border border-[#E3DCC9] bg-white"
          >
            <Group n={1} title="Model setup" note="Illustrative starting values — edit freely. One currency per model; no FX conversion.">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <SelectField
                  id="tco-horizon"
                  label="Horizon"
                  value={`${input.horizon} year${input.horizon === 1 ? "" : "s"}`}
                  options={HORIZONS.map((h) => `${h} year${h === 1 ? "" : "s"}`)}
                  onChange={(v) => set("horizon", parseInt(v, 10))}
                />
                <SelectField
                  id="tco-currency"
                  label="Currency"
                  value={CURRENCIES.find((c) => c.id === input.currency)!.label}
                  options={CURRENCIES.map((c) => c.label)}
                  onChange={(lbl) => set("currency", CURRENCIES.find((c) => c.label === lbl)!.id)}
                />
                <SelectField
                  id="tco-tax"
                  label="Taxes"
                  hint="excluded by default"
                  value={input.taxMode}
                  options={TAX_MODES}
                  onChange={(v) => set("taxMode", v as TcoInput["taxMode"])}
                />
              </div>
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                <Toggle id="tco-esc-toggle" label="Annual escalation" on={input.escalationEnabled} onToggle={() => set("escalationEnabled", !input.escalationEnabled)} />
                <Toggle id="tco-pv-toggle" label="Present-value view" on={input.pvEnabled} onToggle={() => set("pvEnabled", !input.pvEnabled)} />
                <Toggle id="tco-base-toggle" label="Compare a baseline" on={input.baselineEnabled} onToggle={() => set("baselineEnabled", !input.baselineEnabled)} />
              </div>
              {optionsOn && (
                <div className="mt-4 grid grid-cols-1 gap-4 rounded-lg border border-[#E3DCC9] bg-[#FBF9F4] p-4 sm:grid-cols-2">
                  {input.taxMode === "Enter a rate" && field("taxRatePct", "Tax rate", { pct: true, hint: "applied to recurring" })}
                  {input.escalationEnabled && field("escalationPct", "Annual escalation", { pct: true, hint: "recurring, from year 2" })}
                  {input.pvEnabled && field("discountPct", "Discount rate", { pct: true, hint: "your rate" })}
                  {input.baselineEnabled && field("baselineAnnual", "Baseline annual cost", { unit: "/ yr", hint: "current spend" })}
                  {input.baselineEnabled && field("baselineOneTime", "Baseline one-time", { hint: "optional" })}
                </div>
              )}
            </Group>

            <Group
              n={2}
              title="Recurring costs"
              badge={{ text: "Per year", tone: "blue" }}
              note="Annual costs that repeat each year. Internal staffing and support are separate — never double-counted."
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">{RECURRING_FIELDS.map((f) => field(f.key, f.label, { unit: "/ yr" }))}</div>
            </Group>

            <Group
              n={3}
              title="One-time costs"
              badge={{ text: "Year 1", tone: "red" }}
              note="Up-front costs in year 1, kept separate from recurring so comparisons stay fair."
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">{ONE_TIME_FIELDS.map((f) => field(f.key, f.label))}</div>
            </Group>
          </form>

          {/* ---------- Result ---------- */}
          <aside aria-labelledby="tco-result-title" className="overflow-hidden rounded-xl border border-[#E3DCC9] bg-white lg:sticky lg:top-28">
            <div className="bg-[#143A4A] px-5 py-5 text-white" aria-live="polite">
              <h3 id="tco-result-title" className="flex items-center justify-between gap-3 text-[11px] font-bold uppercase tracking-[0.12em] text-white/60">
                <span>
                  Nominal TCO · {input.horizon}-year{partial ? " · partial" : ""}
                </span>
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] normal-case tracking-normal text-white/80">
                  {edited ? "Your model" : "Illustrative values"}
                </span>
              </h3>
              {result ? (
                <>
                  <p className="mt-2 text-[34px] font-extrabold leading-tight tracking-[-0.01em]">{money(result.nominal)}</p>
                  <p className="mt-0.5 text-[13px] text-white/65">
                    Avg {money(result.avgAnnual)} / yr · {input.horizon} yr
                  </p>
                </>
              ) : (
                <>
                  <p className="mt-2 text-2xl font-extrabold">No total yet</p>
                  <p className="mt-1.5 text-xs text-white/70">
                    {issues.length > 0
                      ? `${issues.length} input${issues.length === 1 ? "" : "s"} need${issues.length === 1 ? "s" : ""} attention — no number is shown rather than a fabricated one.`
                      : "Enter at least one known cost to see a total."}
                  </p>
                </>
              )}
            </div>

            <div className="px-5 pb-5">
              {result && (
                <ul>
                  <li className="flex items-center justify-between gap-4 border-b border-[#ECE7DA] py-3.5 text-sm">
                    <span className="flex items-center gap-2 text-[#1B1B19]">
                      <span aria-hidden="true" className="h-2.5 w-2.5 rounded-sm" style={{ background: ONE_TIME_COLOR }} />
                      One-time (year 1)
                    </span>
                    <span className="font-semibold">{money(result.oneTimeTotal)}</span>
                  </li>
                  <li className="flex items-center justify-between gap-4 border-b border-[#D6D1C4] py-3.5 text-sm">
                    <span className="flex items-center gap-2 text-[#1B1B19]">
                      <span aria-hidden="true" className="h-2.5 w-2.5 rounded-sm" style={{ background: RECURRING_COLOR }} />
                      Recurring ({input.horizon} yr)
                    </span>
                    <span className="font-semibold">{money(result.recurringTotal)}</span>
                  </li>
                  <li className="flex items-center justify-between gap-4 border-b border-[#ECE7DA] py-4 text-[15px] font-bold text-[#1B1B19]">
                    <span>Nominal TCO{partial ? " (partial)" : ""}</span>
                    <span>{money(result.nominal)}</span>
                  </li>
                  {result.presentValue !== null && (
                    <li className="flex items-start justify-between gap-4 border-b border-[#ECE7DA] py-3.5 text-sm">
                      <span>
                        <span className="block text-[#1B1B19]">Present value</span>
                        <span className="text-xs text-[#75726A]">@ {input.discountPct}% · separate from nominal</span>
                      </span>
                      <span className="font-semibold">{money(result.presentValue)}</span>
                    </li>
                  )}
                  {result.baseline && (
                    <>
                      <li className="flex items-center justify-between gap-4 border-b border-[#ECE7DA] py-3.5 text-sm">
                        <span className="text-[#1B1B19]">Baseline TCO</span>
                        <span className="font-semibold">{money(result.baseline.nominal)}</span>
                      </li>
                      <li className="flex items-start justify-between gap-4 border-b border-[#ECE7DA] py-3.5 text-sm">
                        <span>
                          <span className="block text-[#1B1B19]">Baseline − proposed</span>
                          <span className="text-xs text-[#75726A]">descriptive difference, not a saving</span>
                        </span>
                        <span className="text-right font-semibold">
                          {formatSigned(result.baseline.delta, input.currency)}
                          {result.baseline.deltaPct !== null && (
                            <span className="block text-xs font-normal text-[#75726A]">{result.baseline.deltaPct.toFixed(1)}% of baseline</span>
                          )}
                        </span>
                      </li>
                    </>
                  )}
                  {partial && (
                    <li className="border-b border-[#ECE7DA] py-3 text-xs leading-relaxed text-[#9A6B12]">
                      Unknown, excluded (not zero): {result.unknown.map(labelFor).join(", ")}
                    </li>
                  )}
                </ul>
              )}

              <dl className="mt-4 space-y-1.5 text-xs">
                {[
                  ["Horizon · currency", `${input.horizon} yr · ${symbol}`],
                  ["Taxes", input.taxMode === "Excluded" ? "Excluded" : `${input.taxRatePct || "—"}% on recurring`],
                  ["Escalation", input.escalationEnabled ? `${input.escalationPct || "—"}% / yr` : "None"],
                  ["View", input.pvEnabled ? "Nominal + present value" : "Nominal"],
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
                Illustrative lifecycle cost from your assumptions. Not a quote or a guarantee of lower spend; actual costs
                may differ.
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <a href="#discuss-scope" className={`rounded-lg px-3 py-3 text-center text-sm font-semibold ${buttonStyles.red} ${focusRing}`}>
                  Discuss this scope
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

        {/* ---------- Year-by-year chart ---------- */}
        <div className="mt-6 rounded-xl border border-[#E3DCC9] bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-base font-bold text-[#143A4A]">Year-by-year cost</h3>
            <span className="rounded-full border border-[#E3DCC9] bg-[#F5F3EE] px-3 py-1 text-xs text-[#56554F]">
              Nominal · {symbol} · one-time vs recurring
            </span>
          </div>
          <div className="mt-4">
            {result ? (
              <YearChart result={result} currency={input.currency} />
            ) : (
              <p className="rounded-lg bg-[#F5F3EE] px-4 py-6 text-center text-sm text-[#56554F]">
                The chart appears once inputs are valid and at least one cost is known.
              </p>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
