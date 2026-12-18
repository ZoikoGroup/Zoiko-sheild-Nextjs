"use client";

import React, { useMemo, useState } from "react";
import BuilderCardsTop from "./BuilderCardsTop";
import BuilderCardsBottom from "./BuilderCardsBottom";
import ScopeSummarySidebar, { computeSummaryTotals } from "./ScopeSummarySidebar";
import ExportShareSection from "./ExportShareSection";
import RequestQuoteSection from "./RequestQuoteSection";
import { ToggleSwitch } from "./BuilderSharedControls";
import {
  buildEstimateLineItems,
  DEFAULT_CALCULATOR_STATE,
  type CalculatorState,
  type SavedScenario,
} from "./data";

interface CybersecurityCostsClientProps {
  methodologySlot: React.ReactNode;
}

export default function CybersecurityCostsClient({
  methodologySlot,
}: CybersecurityCostsClientProps) {
  const [state, setState] = useState<CalculatorState>(DEFAULT_CALCULATOR_STATE);
  const [savedScenarios, setSavedScenarios] = useState<SavedScenario[]>([]);
  const [handoffConsent, setHandoffConsent] = useState<boolean>(false);

  const lineItems = useMemo(() => buildEstimateLineItems(state), [state]);

  const handleSaveScenario = (name: string) => {
    if (savedScenarios.length >= 3) return;
    const totals = computeSummaryTotals(state, lineItems);
    const nextScenario: SavedScenario = {
      name,
      seats: state.seats,
      endpoints: state.endpoints,
      connectors: state.standardConnectors,
      quoteItemsCount: totals.quoteRequiredCount,
      knownRecurringDisplay: totals.knownRecurringDisplay,
      oneTimeDisplay: totals.oneTimeDisplay,
    };
    setSavedScenarios((prev) => [...prev, nextScenario]);
  };

  return (
    <>
      {/* Estimate Builder Main Area */}
      <section id="estimate-builder" className="w-full bg-[#F5F4EF] py-10">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
          {/* Banner 1: Scope & cost-driver mode */}
          <div className="flex items-start gap-[11px] rounded-[9px] border border-[#ECD9A8] bg-[#F8F1DF] px-4 py-[13px]">
            <img
              src="/images/cybersecurity-costs/icon-banner-scope.svg"
              alt=""
              width={18}
              height={18}
              className="mt-[2px] h-[18px] w-[18px] shrink-0"
            />
            <p className="font-sans text-[12.5px] font-normal leading-[19.38px] text-[#6E4E0D]">
              This builder opens in{" "}
              <strong className="font-bold">scope &amp; cost-driver mode</strong>
              : it shows what drives cost and what needs a quote, with no dollar
              figures. To see indicative subtotals, turn on illustrative rates
              below and enter your <strong className="font-bold">own</strong>{" "}
              assumed unit rates — they are labeled as your assumptions, not
              Zoiko prices.
            </p>
          </div>

          {/* Banner 2: Add illustrative rates toggle */}
          <div className="mt-5 flex items-start gap-[11px] rounded-[9px] border border-[#C9DCEA] bg-[#E9F0F6] px-4 py-[13px]">
            <img
              src="/images/cybersecurity-costs/icon-banner-rates.svg"
              alt=""
              width={18}
              height={18}
              className="mt-[2px] h-[18px] w-[18px] shrink-0"
            />
            <div className="flex-1">
              <ToggleSwitch
                id="toggle-illustrative-rates"
                checked={state.illustrativeRatesEnabled}
                label="Add illustrative rates (my own assumptions)"
                onChange={(illustrativeRatesEnabled) =>
                  setState((prev) => ({ ...prev, illustrativeRatesEnabled }))
                }
              />
              <p className="pt-[5px] font-sans text-[11.5px] font-normal leading-[17.83px] text-[#2F6690]">
                When on, rate fields appear on priced lines. Everything you enter
                is treated as a clearly-labeled user assumption. Items with no
                rate stay &ldquo;Requires quote.&rdquo;
              </p>
            </div>
          </div>

          {/* 2-Column Builder + Sticky Sidebar */}
          <div className="grid grid-cols-1 items-start gap-[26px] pt-[18px] lg:grid-cols-[1fr_362px]">
            <div>
              <BuilderCardsTop state={state} onChange={setState} />
              <BuilderCardsBottom
                state={state}
                lineItems={lineItems}
                savedScenarios={savedScenarios}
                onChange={setState}
                onSaveScenario={handleSaveScenario}
                onClearScenarios={() => setSavedScenarios([])}
              />
            </div>

            <ScopeSummarySidebar state={state} lineItems={lineItems} />
          </div>
        </div>
      </section>

      {/* Section 11: Methodology & provenance */}
      {methodologySlot}

      {/* Section 12: Export & share */}
      <ExportShareSection
        state={state}
        lineItems={lineItems}
        handoffConsent={handoffConsent}
        onHandoffConsentChange={setHandoffConsent}
      />

      {/* Section 13: Request an authoritative quote */}
      <RequestQuoteSection state={state} lineItems={lineItems} />
    </>
  );
}
