"use client";

import React, { useState } from "react";
import type { CalculatorState, EstimateLineItem } from "./data";
import { computeSummaryTotals } from "./ScopeSummarySidebar";

interface ExportShareSectionProps {
  state: CalculatorState;
  lineItems: EstimateLineItem[];
  handoffConsent: boolean;
  onHandoffConsentChange: (checked: boolean) => void;
}

export default function ExportShareSection({
  state,
  lineItems,
  handoffConsent,
  onHandoffConsentChange,
}: ExportShareSectionProps) {
  const [copied, setCopied] = useState(false);

  const buildPlainSummary = () => {
    const totals = computeSummaryTotals(state, lineItems);
    const utcNow = new Date().toISOString();
    const lines = [
      "ZOIKO SHIELD — SCOPE & COST ESTIMATE SUMMARY (NON-BINDING)",
      `Generated (UTC): ${utcNow}`,
      `Market: ${state.market} | Currency (presentation): ${state.currency}`,
      `Buyer: ${state.buyerCategory} (${state.customerStatus}) | Model: ${state.operatingModel}`,
      `Scope: ${state.orgSizeBand} | ${state.seats} seats | ${state.endpoints} endpoints | ${state.dataSources} sources | ${state.sites} sites | ${state.standardConnectors} standard connectors`,
      `Billing: ${state.billingCadence} | Term: ${state.term} | Taxes: ${state.taxTreatment}`,
      `Known recurring: ${totals.knownRecurringDisplay} | One-time: ${totals.oneTimeDisplay} | Items requiring quote: ${totals.quoteRequiredCount || "None"}`,
      "",
      "Line items:",
      ...lineItems.map(
        (li) =>
          `- [${li.group}] ${li.item} (${li.scope}) | Qty: ${li.qty} ${li.unit} | State: ${li.state}`
      ),
      "",
      "Disclaimer: Illustrative estimate only. Any rates shown were user-supplied; binding pricing, taxes, and terms require a formal quote.",
    ];
    return lines.join("\n");
  };

  const handleDownloadCsv = () => {
    const utcNow = new Date().toISOString();
    const escape = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const rows = [
      [
        "Group",
        "Item",
        "Scope",
        "Qty",
        "Unit",
        "Cadence",
        "State",
        "Source Label",
        "Generated UTC",
      ],
      ...lineItems.map((li) => [
        li.group,
        li.item,
        li.scope,
        li.qty,
        li.unit,
        li.cadence,
        li.state,
        state.illustrativeRatesEnabled && li.rateEditable
          ? "User assumption"
          : "Scope driver / requires quote",
        utcNow,
      ]),
    ];
    const csv = rows.map((r) => r.map(escape).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "zoiko-shield-scope-estimate.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainSummary());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="export-share" className="w-full bg-[#F5F4EF] py-10">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <div>
          <span className="font-sans text-[11.5px] font-bold uppercase leading-[17.83px] tracking-[0.12em] text-[#D23B3B]">
            Section 12
          </span>
          <h2 className="pt-1 font-sans text-[23px] font-extrabold leading-[30px] tracking-[-0.015em] text-[#1B1B18] sm:text-[25px]">
            Export &amp; share
          </h2>
          <p className="max-w-[740px] pt-1.5 font-sans text-[14.5px] font-normal leading-[22.48px] text-[#5C6670]">
            Take your scope and estimate with you. Exports include your inputs,
            each line&apos;s pricing state, missing items, source labels, a UTC
            timestamp and the non-binding disclaimer. Sharing to sales is a
            separate, explicit consent.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 pt-5 md:grid-cols-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="flex items-center gap-3 rounded-[10px] border border-[#E2DDD3] bg-white px-4 py-3 text-left transition-colors hover:border-[#123C4C]"
          >
            <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[8px] bg-[#F0EDE6]">
              <img
                src="/images/cybersecurity-costs/icon-export-print.svg"
                alt=""
                width={18}
                height={18}
                className="h-[18px] w-[18px]"
              />
            </div>
            <div>
              <div className="font-sans text-[13.5px] font-bold text-black">
                Print / PDF
              </div>
              <div className="font-sans text-[11px] text-[#5C6670]">
                Accessible print layout
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={handleDownloadCsv}
            className="flex items-center gap-3 rounded-[10px] border border-[#E2DDD3] bg-white px-4 py-3 text-left transition-colors hover:border-[#123C4C]"
          >
            <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[8px] bg-[#F0EDE6]">
              <img
                src="/images/cybersecurity-costs/icon-export-csv.svg"
                alt=""
                width={18}
                height={18}
                className="h-[18px] w-[18px]"
              />
            </div>
            <div>
              <div className="font-sans text-[13.5px] font-bold text-black">
                Download CSV
              </div>
              <div className="font-sans text-[11px] text-[#5C6670]">
                Line items &amp; states
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={handleCopySummary}
            className="flex items-center gap-3 rounded-[10px] border border-[#E2DDD3] bg-white px-4 py-3 text-left transition-colors hover:border-[#123C4C]"
          >
            <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[8px] bg-[#F0EDE6]">
              <img
                src="/images/cybersecurity-costs/icon-export-copy.svg"
                alt=""
                width={18}
                height={18}
                className="h-[18px] w-[18px]"
              />
            </div>
            <div>
              <div className="font-sans text-[13.5px] font-bold text-black">
                {copied ? "Copied to clipboard" : "Copy summary"}
              </div>
              <div className="font-sans text-[11px] text-[#5C6670]">
                Plain-text scope
              </div>
            </div>
          </button>
        </div>

        <label className="mt-4 flex cursor-pointer items-start gap-2.5">
          <input
            type="checkbox"
            checked={handoffConsent}
            onChange={(e) => onHandoffConsentChange(e.target.checked)}
            className="mt-[3px] h-[15px] w-[15px] shrink-0 rounded-[2px] border border-[#767676] accent-[#123C4C]"
          />
          <span className="font-sans text-[12.5px] font-normal leading-[19.38px] text-[#3A4249]">
            I consent to Zoiko Shield receiving this estimate so a specialist
            can prepare a quote. Printing and download work without this —
            consent is only for a sales handoff.
          </span>
        </label>
      </div>
    </section>
  );
}
