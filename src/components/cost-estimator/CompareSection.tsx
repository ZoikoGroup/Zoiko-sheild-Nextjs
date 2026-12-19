"use client";

import React, { useState } from "react";
import { TriangleAlert } from "lucide-react";
import { PLANS, clampQty, computeEstimate, formatMoney, type Estimate, type EstimateInput, type PlanId } from "./estimate";
import { Container, SectionHeading, SelectField, fieldControl, fieldLabel } from "./shared";

interface CompareSectionProps {
  a: EstimateInput;
  estA: Estimate;
}

function Delta({ value, format }: { value: number; format?: (n: number) => string }) {
  if (value === 0) return <span className="text-[#56554F]">No change</span>;
  const text = format ? format(Math.abs(value)) : Math.abs(value).toLocaleString("en-US");
  // A cost change is a cost change — red/green are deliberately not used as "good/bad" savings signals.
  return <span className="font-semibold text-[#B3332E]">{value > 0 ? `+${text}` : `−${text}`}</span>;
}

export function CompareSection({ a, estA }: CompareSectionProps) {
  const [planB, setPlanB] = useState<PlanId>("growth");
  const [endpointsB, setEndpointsB] = useState(400);
  const [identitiesB, setIdentitiesB] = useState(150);

  const b: EstimateInput = { ...a, plan: planB, endpoints: endpointsB, identities: identitiesB };
  const estB = computeEstimate(b);

  const planName = (id: PlanId) => PLANS.find((p) => p.id === id)!.name;
  const quoteOnly = PLANS.find((p) => p.id === a.plan)!.quoteOnly || PLANS.find((p) => p.id === planB)!.quoteOnly;
  const numeric = estA.priced && estB.priced && estA.recurringTotal !== null && estB.recurringTotal !== null;

  let recurringNote: string;
  if (quoteOnly) recurringNote = "Quote-only plan in this comparison — numeric comparison disabled";
  else if (!a.sampleRates) recurringNote = "Enable sample rates to compare amounts";
  else if (!numeric) recurringNote = "Sample rates exist in USD only — no currency conversion";
  else recurringNote = "";

  const money = (n: number) => formatMoney(n, a.currency);
  const cell = (est: Estimate) =>
    est.priced && est.recurringTotal !== null ? `${money(est.recurringTotal)} (sample)` : quoteOnly ? "Quote required" : "Rates pending";

  return (
    <section id="compare" aria-labelledby="ce-compare-title" className="scroll-mt-24 bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="ce-compare-title"
          eyebrow="Scenario Comparison"
          title="Compare two configurations"
          intro="Configuration A is your estimator selections above. Set a second configuration B to see how the scope differs — a change in cost is a cost change, never a saving or a benefit claim."
        />

        <div className="mt-8 grid grid-cols-1 gap-4 rounded-xl border border-[#E3DCC9] bg-white p-5 sm:grid-cols-3">
          <SelectField
            id="ce-b-plan"
            label="B · Plan"
            value={planName(planB)}
            options={PLANS.map((p) => p.name)}
            onChange={(v) => setPlanB(PLANS.find((p) => p.name === v)!.id)}
          />
          <div>
            <label htmlFor="ce-b-endpoints" className={fieldLabel}>
              B · Endpoints
            </label>
            <input id="ce-b-endpoints" type="number" inputMode="numeric" min={0} value={endpointsB} onChange={(e) => setEndpointsB(clampQty(e.target.valueAsNumber))} className={fieldControl} />
          </div>
          <div>
            <label htmlFor="ce-b-identities" className={fieldLabel}>
              B · Identities
            </label>
            <input id="ce-b-identities" type="number" inputMode="numeric" min={0} value={identitiesB} onChange={(e) => setIdentitiesB(clampQty(e.target.valueAsNumber))} className={fieldControl} />
          </div>
        </div>

        <div className="mt-5 overflow-x-auto rounded-xl border border-[#E3DCC9] bg-white">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <caption className="sr-only">Configuration A compared with configuration B ({a.interval} view)</caption>
            <thead>
              <tr className="bg-[#F5F3EE]">
                <th scope="col" className="w-[22%] bg-[#143A4A] px-5 py-4 text-[13px] font-semibold text-white">Line</th>
                <th scope="col" className="px-5 py-4 text-[13px] font-semibold text-[#1B1B19]">Configuration A</th>
                <th scope="col" className="px-5 py-4 text-[13px] font-semibold text-[#1B1B19]">Configuration B</th>
                <th scope="col" className="px-5 py-4 text-[13px] font-semibold text-[#1B1B19]">Change (B − A)</th>
              </tr>
            </thead>
            <tbody className="text-[13.5px] text-[#3A3935]">
              <tr className="border-t border-[#ECE7DA]">
                <th scope="row" className="px-5 py-4 font-semibold text-[#1B1B19]">Plan</th>
                <td className="px-5 py-4">{planName(a.plan)}</td>
                <td className="px-5 py-4">{planName(planB)}</td>
                <td className="px-5 py-4">{a.plan === planB ? <span className="text-[#56554F]">No change</span> : "Different plan"}</td>
              </tr>
              <tr className="border-t border-[#ECE7DA]">
                <th scope="row" className="px-5 py-4 font-semibold text-[#1B1B19]">Recurring total</th>
                <td className="px-5 py-4">{cell(estA)}</td>
                <td className="px-5 py-4">{cell(estB)}</td>
                <td className="px-5 py-4">
                  {numeric && !quoteOnly ? <Delta value={estB.recurringTotal! - estA.recurringTotal!} format={money} /> : recurringNote}
                </td>
              </tr>
              <tr className="border-t border-[#ECE7DA]">
                <th scope="row" className="px-5 py-4 font-semibold text-[#1B1B19]">Endpoints</th>
                <td className="px-5 py-4">{clampQty(a.endpoints).toLocaleString("en-US")}</td>
                <td className="px-5 py-4">{endpointsB.toLocaleString("en-US")}</td>
                <td className="px-5 py-4"><Delta value={endpointsB - clampQty(a.endpoints)} /></td>
              </tr>
              <tr className="border-t border-[#ECE7DA]">
                <th scope="row" className="px-5 py-4 font-semibold text-[#1B1B19]">Identities</th>
                <td className="px-5 py-4">{clampQty(a.identities).toLocaleString("en-US")}</td>
                <td className="px-5 py-4">{identitiesB.toLocaleString("en-US")}</td>
                <td className="px-5 py-4"><Delta value={identitiesB - clampQty(a.identities)} /></td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-4 flex items-start gap-2.5 rounded-lg bg-[#F6E9C9] px-4 py-3 text-[13px] leading-relaxed text-[#3A3935]">
          <TriangleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#B7791F]" />
          Comparison uses the same currency and rate version. Amounts appear only with sample rates on; an unsupported mix
          (such as a quote-only plan) disables numeric comparison and says why.
        </p>
      </Container>
    </section>
  );
}
