"use client";

import React from "react";
import { Info } from "lucide-react";
import { Container, SectionHeader } from "./shared";

export type BuyerType = "prospective" | "existing" | "regulated";
export type Market = "supported" | "unlisted";

export interface FaqContext {
  buyerType: BuyerType;
  market: Market;
  currency: string;
}

const BUYER_OPTIONS: { value: BuyerType; label: string }[] = [
  { value: "prospective", label: "Prospective / general" },
  { value: "existing", label: "Existing customer" },
  { value: "regulated", label: "Government / regulated" },
];

const MARKET_OPTIONS: { value: Market; label: string }[] = [
  { value: "supported", label: "Supported market" },
  { value: "unlisted", label: "Market not listed" },
];

const CURRENCY_OPTIONS = ["USD — $", "EUR — €", "GBP — £", "CAD — $", "AUD — $", "INR — ₹", "SGD — $"];

function contextNote({ buyerType, market }: FaqContext): string {
  if (market === "unlisted") {
    return "Your market isn't confirmed for public commercial specifics. Conditional answers stay general, and commercial details are routed to an authoritative contact.";
  }
  if (buyerType === "existing") {
    return "Showing answers for existing customers. Your signed agreement and issued quote govern your terms — your account team is the authoritative route for contract-specific questions.";
  }
  if (buyerType === "regulated") {
    return "Showing answers relevant to regulated buyers. Eligibility, data residency and pricing for regulated deployments are confirmed through commercial review.";
  }
  return "Showing public answers. Customer-specific terms are governed by your signed agreement and issued quote, which always take precedence over this FAQ.";
}

const selectClass =
  "w-full rounded-lg border border-[#D9D2C6] bg-white px-3.5 py-2.5 text-sm text-[#14191E] focus:outline-none focus:ring-2 focus:ring-[#D63A3A]/30 focus:border-[#D63A3A]";

interface Props {
  value: FaqContext;
  onChange: (next: FaqContext) => void;
}

export default function AudienceContextSection({ value, onChange }: Props) {
  return (
    <section aria-labelledby="faq-context-title" className="bg-[#F7F5F0] py-14 sm:py-16">
      <Container>
        <SectionHeader
          id="faq-context-title"
          eyebrow="Audience & market context"
          title="Set context for accurate answers"
          intro="Some answers depend on your market, buyer type and whether you're already a customer. Context is resolved before any context-specific assertion — language never sets your market."
        />

        <div className="mt-8 rounded-xl border border-[#E4DED3] bg-white p-5 shadow-[0_2px_8px_rgba(20,25,30,0.04)]">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label htmlFor="faq-buyer-type" className="mb-2 block text-[13px] font-semibold text-[#14191E]">
                Buyer type
              </label>
              <select
                id="faq-buyer-type"
                value={value.buyerType}
                onChange={(e) => onChange({ ...value, buyerType: e.target.value as BuyerType })}
                className={selectClass}
              >
                {BUYER_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="faq-market" className="mb-2 block text-[13px] font-semibold text-[#14191E]">
                Market
              </label>
              <select
                id="faq-market"
                value={value.market}
                onChange={(e) => onChange({ ...value, market: e.target.value as Market })}
                className={selectClass}
              >
                {MARKET_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="faq-currency" className="mb-2 block text-[13px] font-semibold text-[#14191E]">
                Display currency <span className="font-normal text-[#7A8085]">· not contract currency</span>
              </label>
              <select
                id="faq-currency"
                value={value.currency}
                onChange={(e) => onChange({ ...value, currency: e.target.value })}
                className={selectClass}
              >
                {CURRENCY_OPTIONS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p role="status" className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-[#646B70]">
            <Info aria-hidden="true" className="mt-px h-3.5 w-3.5 shrink-0" />
            {contextNote(value)}
          </p>
        </div>
      </Container>
    </section>
  );
}
