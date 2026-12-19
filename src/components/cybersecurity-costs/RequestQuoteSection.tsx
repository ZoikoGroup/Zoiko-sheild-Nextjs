"use client";

import React, { useState } from "react";
import type { CalculatorState, EstimateLineItem } from "./data";
import { computeSummaryTotals } from "./ScopeSummarySidebar";

interface RequestQuoteSectionProps {
  state: CalculatorState;
  lineItems: EstimateLineItem[];
}

export default function RequestQuoteSection({
  state,
  lineItems,
}: RequestQuoteSectionProps) {
  const [organization, setOrganization] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [timeline, setTimeline] = useState("1–3 months");
  const [requirements, setRequirements] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const { quoteRequiredCount } = computeSummaryTotals(state, lineItems);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!organization.trim() || !workEmail.trim()) {
      setError("Please provide your organization and work email.");
      setSubmitted(false);
      return;
    }
    if (!consent) {
      setError("Please confirm consent to share your scope context for a quote.");
      setSubmitted(false);
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <section id="request-quote" className="w-full bg-[#F0EDE6] py-10">
      <div className="mx-auto max-w-[860px] px-5 sm:px-6">
        <div>
          <span className="font-sans text-[11.5px] font-bold uppercase leading-[17.83px] tracking-[0.12em] text-[#D23B3B]">
            Section 13
          </span>
          <h2 className="pt-1 font-sans text-[23px] font-extrabold leading-[30px] tracking-[-0.015em] text-[#1B1B18] sm:text-[25px]">
            Request an authoritative quote
          </h2>
          <p className="max-w-[700px] pt-1.5 font-sans text-[14.5px] font-normal leading-[22.48px] text-[#5C6670]">
            For a binding price — and for anything marked &ldquo;quote
            required&rdquo; — a specialist reviews your scope. We ask only for
            what&apos;s needed, and never promise a response time without a
            service commitment.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-5 rounded-[14px] border border-[#E2DDD3] bg-white p-5 shadow-[0_1px_3px_rgba(18,60,76,0.04)] sm:p-6"
        >
          <p className="font-sans text-[12.5px] font-normal leading-[19.38px] text-[#5C6670]">
            {quoteRequiredCount > 0
              ? `Your current scope includes ${quoteRequiredCount} item(s) requiring a specialist review — a quote will confirm scope, availability, and binding terms.`
              : "Your current scope has no items that force a review — a quote will still confirm binding price and terms."}
          </p>

          <div className="grid grid-cols-1 gap-x-4 gap-y-[14px] pt-4 sm:grid-cols-2">
            <div className="flex flex-col gap-[5px]">
              <label
                htmlFor="quote-org"
                className="font-sans text-[12.5px] font-semibold text-[#33383D]"
              >
                Organization
              </label>
              <input
                id="quote-org"
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                className="h-[37px] w-full rounded-[9px] border border-[#D3CCBE] bg-white px-[11px] font-sans text-[14px] text-[#1B1B18] focus:border-[#123C4C] focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-[5px]">
              <label
                htmlFor="quote-email"
                className="font-sans text-[12.5px] font-semibold text-[#33383D]"
              >
                Work email
              </label>
              <input
                id="quote-email"
                type="email"
                value={workEmail}
                onChange={(e) => setWorkEmail(e.target.value)}
                className="h-[37px] w-full rounded-[9px] border border-[#D3CCBE] bg-white px-[11px] font-sans text-[14px] text-[#1B1B18] focus:border-[#123C4C] focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-[5px]">
              <label
                htmlFor="quote-market"
                className="font-sans text-[12.5px] font-semibold text-[#33383D]"
              >
                Market
              </label>
              <input
                id="quote-market"
                type="text"
                readOnly
                value={
                  state.market === "Select a market…"
                    ? "(from context above)"
                    : state.market
                }
                className="h-[37px] w-full rounded-[9px] border border-[#D3CCBE] bg-white px-[11px] font-sans text-[14px] text-[#757575] focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-[5px]">
              <label
                htmlFor="quote-timeline"
                className="font-sans text-[12.5px] font-semibold text-[#33383D]"
              >
                Timeline
              </label>
              <div className="relative">
                <select
                  id="quote-timeline"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="h-[39px] w-full appearance-none rounded-[9px] border border-[#D3CCBE] bg-white pl-3 pr-8 font-sans text-[14px] text-[#1B1B18] focus:border-[#123C4C] focus:outline-none"
                >
                  <option value="Immediate (< 1 month)">
                    Immediate (&lt; 1 month)
                  </option>
                  <option value="1–3 months">1–3 months</option>
                  <option value="3–6 months">3–6 months</option>
                  <option value="6+ months">6+ months</option>
                </select>
                <img
                  src="/images/cybersecurity-costs/icon-dropdown-chevron.svg"
                  alt=""
                  width={10}
                  height={6}
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-1/2 h-[6px] w-[10px] -translate-y-1/2"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-[5px] pt-[14px]">
            <label
              htmlFor="quote-requirements"
              className="font-sans text-[12.5px] font-semibold text-[#33383D]"
            >
              Requirements{" "}
              <span className="font-normal text-[#5C6670]">(optional)</span>
            </label>
            <textarea
              id="quote-requirements"
              rows={2}
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              className="h-[71px] w-full rounded-[9px] border border-[#D3CCBE] bg-white px-[11px] py-2 font-sans text-[14px] text-[#1B1B18] focus:border-[#123C4C] focus:outline-none"
            />
          </div>

          <label className="mt-4 flex cursor-pointer items-start gap-2.5">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-[3px] h-[15px] w-[15px] shrink-0 rounded-[2px] border border-[#767676] accent-[#123C4C]"
            />
            <span className="font-sans text-[12.5px] font-normal leading-[19.38px] text-[#3A4249]">
              I consent to being contacted about this estimate. My scope context
              may be shared with a specialist to prepare a quote.
            </span>
          </label>

          <div className="pt-4">
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-[10px] bg-[#D23B3B] px-6 py-[13px] font-sans text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(210,59,59,0.22)] transition-colors hover:bg-[#B83030]"
            >
              Request Quote
            </button>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-4 rounded-[8px] border border-[#D23B3B] bg-[#FBF2EF] px-4 py-3 font-sans text-[12.5px] text-[#B83030]"
            >
              {error}
            </div>
          )}

          {submitted && (
            <div
              role="status"
              className="mt-4 rounded-[8px] border border-[#2F7D5B]/30 bg-[#EAF3EE] px-4 py-3 font-sans text-[12.5px] text-[#2F7D5B]"
            >
              <strong>Scope request prepared for {organization}</strong> (
              {state.seats} seats, {state.endpoints.toLocaleString()} endpoints,
              market: {state.market}). A formal quote requires specialist review
              and confirmation — no synthetic ticket or SLA is implied here.
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
