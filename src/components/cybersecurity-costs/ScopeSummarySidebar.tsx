"use client";

import React from "react";
import { CURRENCY_SYMBOLS, type CalculatorState, type EstimateLineItem } from "./data";

interface ScopeSummarySidebarProps {
  state: CalculatorState;
  lineItems: EstimateLineItem[];
}

export function computeSummaryTotals(
  state: CalculatorState,
  lineItems: EstimateLineItem[]
) {
  const symbol = CURRENCY_SYMBOLS[state.currency];
  let recurringSum = 0;
  let recurringPricedCount = 0;
  let oneTimeSum = 0;
  let oneTimePricedCount = 0;
  let quoteRequiredCount = 0;

  for (const item of lineItems) {
    if (item.state === "Quote" || item.state === "Preview") {
      quoteRequiredCount += 1;
      continue;
    }
    if (!state.illustrativeRatesEnabled || !item.rateEditable) continue;

    const raw = state.assumedRates[item.id] ?? "";
    const val = Number(raw);
    if (raw.trim() !== "" && Number.isFinite(val) && val >= 0) {
      if (item.group === "Recurring") {
        recurringSum += val * item.numericQty;
        recurringPricedCount += 1;
      } else if (item.group === "One-time") {
        oneTimeSum += val * item.numericQty;
        oneTimePricedCount += 1;
      }
    }
  }

  const fmt = (n: number) =>
    `${symbol}${n.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;

  const knownRecurringDisplay =
    state.illustrativeRatesEnabled && recurringPricedCount > 0
      ? fmt(recurringSum)
      : "—";

  const oneTimeDisplay =
    state.illustrativeRatesEnabled && oneTimePricedCount > 0
      ? fmt(oneTimeSum)
      : "—";

  const estFirstYearDisplay =
    state.illustrativeRatesEnabled &&
    (recurringPricedCount > 0 || oneTimePricedCount > 0)
      ? fmt(recurringSum + oneTimeSum)
      : "—";

  return {
    knownRecurringDisplay,
    oneTimeDisplay,
    estFirstYearDisplay,
    quoteRequiredCount,
    hasUserRates:
      state.illustrativeRatesEnabled &&
      (recurringPricedCount > 0 || oneTimePricedCount > 0),
  };
}

export default function ScopeSummarySidebar({
  state,
  lineItems,
}: ScopeSummarySidebarProps) {
  const {
    knownRecurringDisplay,
    oneTimeDisplay,
    estFirstYearDisplay,
    quoteRequiredCount,
    hasUserRates,
  } = computeSummaryTotals(state, lineItems);

  return (
    <aside className="lg:sticky lg:top-28">
      <div className="overflow-hidden rounded-[14px] bg-[#123C4C] shadow-[0_8px_26px_rgba(18,60,76,0.07),0_1px_2px_rgba(18,60,76,0.05)]">
        {/* Top Header */}
        <div className="border-b border-white/[0.12] px-5 pb-4 pt-[18px]">
          <div className="flex items-center gap-2">
            <span
              className="h-[7px] w-[7px] rounded-[3.5px] bg-[#2F7D5B]"
              aria-hidden="true"
            />
            <span className="font-sans text-[11.5px] font-bold uppercase leading-[17.83px] tracking-[0.08em] text-[#9FB8C0]">
              Scope summary
            </span>
          </div>

          <div className="pt-[7px] font-sans text-[28px] font-extrabold leading-[36px] tracking-[-0.02em] text-white">
            {hasUserRates ? estFirstYearDisplay : "Scope mode"}
          </div>

          <p className="pt-[2px] font-sans text-[12px] font-normal leading-[18.6px] text-[#BCD0D7]">
            {hasUserRates
              ? "User-assumed illustrative first-year total"
              : "Add illustrative rates for subtotals"}
          </p>
        </div>

        {/* Summary Rows */}
        <div className="px-5 pb-[14px] pt-[6px]">
          <div className="flex items-center justify-between border-b border-white/10 py-2.5">
            <span className="font-sans text-[12.5px] font-normal text-[#CFE0E6]">
              Known recurring
            </span>
            <span className="font-sans text-[15px] font-bold text-white">
              {knownRecurringDisplay}
            </span>
          </div>

          <div className="flex items-center justify-between border-b border-white/10 py-2.5">
            <span className="font-sans text-[12.5px] font-normal text-[#CFE0E6]">
              One-time
            </span>
            <span className="font-sans text-[15px] font-bold text-white">
              {oneTimeDisplay}
            </span>
          </div>

          <div className="flex items-center justify-between border-b border-white/10 py-2.5">
            <span className="font-sans text-[12.5px] font-normal text-[#CFE0E6]">
              Est. first-year
            </span>
            <span className="font-sans text-[15px] font-bold text-white">
              {estFirstYearDisplay}
            </span>
          </div>

          <div className="flex items-center justify-between py-2.5">
            <span className="font-sans text-[12.5px] font-normal text-[#CFE0E6]">
              Items requiring quote
            </span>
            <span className="font-sans text-[15px] font-bold text-[#E9C877]">
              {quoteRequiredCount > 0 ? quoteRequiredCount : "None"}
            </span>
          </div>
        </div>

        {/* Indicative Disclaimer Box */}
        <div className="bg-[#0D2D3A] px-5 py-[13px]">
          <p className="font-sans text-[11px] font-normal leading-[17.05px] text-[#9FB8C0]">
            Indicative only. Any figure shown is a rate you entered, not a Zoiko
            Shield price. Taxes, discounts and contract terms are set by a
            quote.
          </p>
        </div>

        {/* Sidebar Actions */}
        <div className="flex flex-col gap-[9px] border-t border-white/[0.08] bg-[#0D2D3A] px-5 py-[14px]">
          <a
            href="#export-share"
            className="inline-flex w-full items-center justify-center rounded-[8px] bg-[#D23B3B] px-4 py-[9px] font-sans text-[13.5px] font-semibold text-white shadow-[0_8px_20px_rgba(210,59,59,0.22)] transition-colors hover:bg-[#B83030]"
          >
            Export estimate
          </a>
          <a
            href="#request-quote"
            className="inline-flex w-full items-center justify-center rounded-[8px] border border-white/30 bg-transparent px-4 py-[9px] font-sans text-[13.5px] font-semibold text-white transition-colors hover:bg-white/10"
          >
            Request an authoritative quote
          </a>
        </div>
      </div>

      <p className="pt-3 text-center font-sans text-[11px] font-normal leading-[17.05px] text-[#5C6670]">
        Updates live as you edit. No lead form required to estimate.
      </p>
    </aside>
  );
}
