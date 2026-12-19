"use client";

import React, { useState } from "react";
import { BuilderCard, SelectInput } from "./BuilderSharedControls";
import {
  CURRENCY_SYMBOLS,
  type CalculatorState,
  type EstimateLineItem,
  type SavedScenario,
} from "./data";

interface BuilderCardsBottomProps {
  state: CalculatorState;
  lineItems: EstimateLineItem[];
  savedScenarios: SavedScenario[];
  onChange: React.Dispatch<React.SetStateAction<CalculatorState>>;
  onSaveScenario: (name: string) => void;
  onClearScenarios: () => void;
}

function DriverImpactBars({ level }: { level: EstimateLineItem["impactLevel"] }) {
  if (level === "none") {
    return (
      <span className="font-sans text-[11.5px] text-[#5C6670]">—</span>
    );
  }
  const bars =
    level === "high"
      ? ["#D23B3B", "#D23B3B", "#D23B3B"]
      : level === "medium"
        ? ["#B07D16", "#B07D16", "#DDD6C8"]
        : ["#123C4C", "#DDD6C8", "#DDD6C8"];

  return (
    <div
      className="inline-flex items-center gap-[2px]"
      aria-label={`${level} cost driver impact`}
    >
      {bars.map((color, i) => (
        <span
          key={i}
          className="h-[13px] w-[6px] rounded-[2px]"
          style={{ backgroundColor: color }}
        />
      ))}
    </div>
  );
}

function StatePill({ state }: { state: EstimateLineItem["state"] }) {
  const styles: Record<EstimateLineItem["state"], string> = {
    Known: "bg-[#EAF3EE] text-[#2F7D5B]",
    Excluded: "bg-[#EDEAE4] text-[#5C6670]",
    Quote: "bg-[#F8F1DF] text-[#7A5600]",
    Preview: "bg-[#F0EBF5] text-[#6B4E8F]",
  };

  return (
    <span
      className={`inline-flex items-center rounded-[4px] px-[6px] py-[1px] font-sans text-[10px] font-bold leading-[15.5px] ${styles[state]}`}
    >
      {state}
    </span>
  );
}

export default function BuilderCardsBottom({
  state,
  lineItems,
  savedScenarios,
  onChange,
  onSaveScenario,
  onClearScenarios,
}: BuilderCardsBottomProps) {
  const [scenarioName, setScenarioName] = useState("Baseline scope");
  const symbol = CURRENCY_SYMBOLS[state.currency];

  const groups: Array<EstimateLineItem["group"]> = [
    "Recurring",
    "One-time",
    "Tax",
  ];

  const formatMoney = (amount: number) =>
    `${symbol}${amount.toLocaleString(undefined, {
      maximumFractionDigits: 2,
    })}`;

  return (
    <div className="space-y-5 pt-5">
      {/* 6. Estimate summary */}
      <BuilderCard
        stepNumber={6}
        title="Estimate summary"
        subtitle="Section 08 · line items, known subtotal and items requiring a quote"
      >
        <div className="overflow-x-auto rounded-[9px] border border-[#E2DDD3]">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#D3CCBE] bg-[#F0EDE6]">
                <th className="px-3 py-[9px] font-sans text-[11px] font-bold text-[#33383D]">
                  Item
                </th>
                <th className="px-3 py-[9px] font-sans text-[11px] font-bold text-[#33383D]">
                  Scope
                </th>
                <th className="px-3 py-[9px] text-right font-sans text-[11px] font-bold text-[#33383D]">
                  Qty
                </th>
                <th className="px-3 py-[9px] font-sans text-[11px] font-bold text-[#33383D]">
                  Unit
                </th>
                <th className="px-3 py-[9px] text-right font-sans text-[11px] font-bold text-[#33383D]">
                  Rate / impact
                </th>
                <th className="px-3 py-[9px] font-sans text-[11px] font-bold text-[#33383D]">
                  Cadence
                </th>
                <th className="px-3 py-[9px] text-right font-sans text-[11px] font-bold text-[#33383D]">
                  Subtotal
                </th>
                <th className="px-3 py-[9px] font-sans text-[11px] font-bold text-[#33383D]">
                  State
                </th>
              </tr>
            </thead>
            <tbody>
              {groups.map((group) => {
                const groupRows = lineItems.filter((l) => l.group === group);
                if (groupRows.length === 0) return null;
                return (
                  <React.Fragment key={group}>
                    <tr className="border-t border-[#E2DDD3] bg-[#FAF9F5]">
                      <td
                        colSpan={8}
                        className="px-3 py-2 font-sans text-[11px] font-bold uppercase tracking-[0.04em] text-[#5C6670]"
                      >
                        {group}
                      </td>
                    </tr>
                    {groupRows.map((row) => {
                      const rawRate = state.assumedRates[row.id] ?? "";
                      const numericRate = Number(rawRate);
                      const hasValidRate =
                        state.illustrativeRatesEnabled &&
                        row.rateEditable &&
                        rawRate.trim() !== "" &&
                        Number.isFinite(numericRate) &&
                        numericRate >= 0;

                      const subtotalDisplay =
                        row.state === "Excluded"
                          ? "Excluded"
                          : hasValidRate
                            ? formatMoney(numericRate * row.numericQty)
                            : "Requires quote";

                      return (
                        <tr
                          key={row.id}
                          className="border-t border-[#E2DDD3] bg-white"
                        >
                          <td className="px-3 py-[9px] font-sans text-[12.5px] font-bold leading-[19.38px] text-[#1B1B18]">
                            {row.item}
                          </td>
                          <td className="px-3 py-[9px] font-sans text-[11.5px] font-normal text-[#5C6670]">
                            {row.scope}
                          </td>
                          <td className="px-3 py-[9px] text-right font-sans text-[12.5px] font-normal text-[#1B1B18]">
                            {row.qty}
                          </td>
                          <td className="px-3 py-[9px] font-sans text-[11.5px] font-normal text-[#1B1B18]">
                            {row.unit}
                          </td>
                          <td className="px-3 py-[9px] text-right">
                            {state.illustrativeRatesEnabled &&
                            row.rateEditable ? (
                              <input
                                type="number"
                                min={0}
                                step="any"
                                value={rawRate}
                                placeholder={`${symbol} rate`}
                                aria-label={`Assumed rate for ${row.item}`}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  onChange((prev) => ({
                                    ...prev,
                                    assumedRates: {
                                      ...prev.assumedRates,
                                      [row.id]: val,
                                    },
                                  }));
                                }}
                                className="h-[28px] w-[82px] rounded-[6px] border border-[#D3CCBE] bg-[#F5F4EF] px-2 text-right font-sans text-[12px] text-[#1B1B18] focus:border-[#123C4C] focus:outline-none"
                              />
                            ) : (
                              <DriverImpactBars level={row.impactLevel} />
                            )}
                          </td>
                          <td className="px-3 py-[9px] font-sans text-[11.5px] font-normal text-[#1B1B18]">
                            {row.cadence}
                          </td>
                          <td className="px-3 py-[9px] text-right font-sans text-[11px] font-normal leading-[17.05px] text-[#5C6670]">
                            {subtotalDisplay}
                          </td>
                          <td className="px-3 py-[9px]">
                            <StatePill state={row.state} />
                          </td>
                        </tr>
                      );
                    })}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>

        <p className="pt-2.5 font-sans text-[11.5px] font-normal leading-[17.83px] text-[#5C6670]">
          A grand total is shown only when every required line has a rate.
          Otherwise you see a{" "}
          <strong className="font-bold text-[#33383D]">
            known subtotal plus the items that need a quote
          </strong>
          . Unknown is never treated as zero. Taxes are not calculated here.
        </p>
      </BuilderCard>

      {/* 7. Billing & term view */}
      <BuilderCard
        stepNumber={7}
        title="Billing & term view"
        subtitle="Section 09 · cadence, term and tax disclosure"
      >
        <div className="grid grid-cols-1 gap-x-4 gap-y-[14px] sm:grid-cols-3">
          <SelectInput
            id="cost-cadence"
            label="Billing cadence"
            caption="Monthly equivalent ≠ monthly billing."
            value={state.billingCadence}
            options={["Annual", "Quarterly", "Monthly"]}
            onChange={(val) =>
              onChange((prev) => ({
                ...prev,
                billingCadence: val as CalculatorState["billingCadence"],
              }))
            }
          />

          <SelectInput
            id="cost-term"
            label="Term"
            caption="Terms shown only if approved; no inferred discounts."
            value={state.term}
            options={["12 months", "24 months", "36 months"]}
            onChange={(val) =>
              onChange((prev) => ({
                ...prev,
                term: val as CalculatorState["term"],
              }))
            }
          />

          <SelectInput
            id="cost-tax"
            label="Tax treatment"
            caption="Jurisdiction tax not calculated here."
            value={state.taxTreatment}
            options={[
              "Excluded",
              "Tax-exempt (verified)",
              "Estimated VAT / sales tax — quote only",
            ]}
            onChange={(taxTreatment) =>
              onChange((prev) => ({ ...prev, taxTreatment }))
            }
          />
        </div>

        <p className="pt-3 font-sans text-[11.5px] font-normal leading-[17.83px] text-[#5C6670]">
          No discount or annual commitment is inferred. Price validity and
          implementation timing are confirmed only in a quote.
        </p>
      </BuilderCard>

      {/* 8. Scenario comparison */}
      <BuilderCard
        stepNumber={8}
        title="Scenario comparison"
        subtitle="Section 10 · save and compare up to three local scenarios"
      >
        <p className="font-sans text-[12px] font-normal leading-[18.6px] text-[#5C6670]">
          Existing customers compare incremental scope against an approved
          contract baseline only — renewal terms are never invented.
        </p>

        <div className="flex flex-wrap items-center gap-[10px] pt-2">
          <input
            type="text"
            value={scenarioName}
            onChange={(e) => setScenarioName(e.target.value)}
            aria-label="Scenario label"
            placeholder="Baseline scope"
            className="h-[39px] w-full max-w-[220px] rounded-[9px] border border-[#D3CCBE] bg-white px-[11px] font-sans text-[14px] text-[#1B1B18] focus:border-[#123C4C] focus:outline-none"
          />

          <button
            type="button"
            onClick={() => onSaveScenario(scenarioName.trim() || "Scenario")}
            disabled={savedScenarios.length >= 3}
            className="h-[39px] rounded-[8px] bg-[#123C4C] px-4 font-sans text-[13px] font-semibold text-white transition-colors hover:bg-[#0D2D3A] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Save scenario
          </button>

          <button
            type="button"
            onClick={onClearScenarios}
            className="h-[39px] rounded-[8px] border border-[#D3CCBE] bg-white px-4 font-sans text-[13px] font-semibold text-[#123C4C] transition-colors hover:bg-[#F5F4EF]"
          >
            Clear saved
          </button>
        </div>

        {savedScenarios.length > 0 && (
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {savedScenarios.map((sc, idx) => (
              <div
                key={`${sc.name}-${idx}`}
                className="rounded-[9px] border border-[#E2DDD3] bg-[#F5F4EF] p-3"
              >
                <div className="font-sans text-[13px] font-bold text-[#1B1B18]">
                  {sc.name}
                </div>
                <div className="mt-1 space-y-0.5 font-sans text-[11.5px] text-[#5C6670]">
                  <div>
                    {sc.seats} seats · {sc.endpoints.toLocaleString()} units ·{" "}
                    {sc.connectors} connectors
                  </div>
                  <div>Recurring: {sc.knownRecurringDisplay}</div>
                  <div>One-time: {sc.oneTimeDisplay}</div>
                  <div>Quote items: {sc.quoteItemsCount || "None"}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </BuilderCard>
    </div>
  );
}
