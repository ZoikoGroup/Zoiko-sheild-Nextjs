"use client";

import React, { useId } from "react";
import { ChevronDown } from "lucide-react";
import { useComparePlans, type BuyerContext } from "./ComparePlansContext";
import {
  BUYER_TYPES,
  CURRENCIES,
  CUSTOMER_STATUS,
  OPERATING_PREFERENCES,
  REGIONS,
  labelOf,
  type Option,
} from "./data";
import { Container, SectionHeading } from "./shared";

const FIELDS: { key: keyof BuyerContext; label: string; options: Option[] }[] = [
  { key: "region", label: "Region / market", options: REGIONS },
  { key: "currency", label: "Display currency", options: CURRENCIES },
  { key: "buyer", label: "Buyer type", options: BUYER_TYPES },
  { key: "existing", label: "Existing customer?", options: CUSTOMER_STATUS },
  { key: "operating", label: "Operating preference", options: OPERATING_PREFERENCES },
];

export function CommercialContextSection() {
  const { context, setContextField } = useComparePlans();
  const baseId = useId();

  const region = labelOf(REGIONS, context.region);
  const buyer = labelOf(BUYER_TYPES, context.buyer);

  return (
    <section
      id="commercial-context"
      tabIndex={-1}
      aria-labelledby="commercial-context-title"
      className="bg-[#F5F3EE] py-16 outline-none sm:py-20"
    >
      <Container>
        <SectionHeading
          id="commercial-context-title"
          wideTitle
          eyebrow="Commercial context"
          title="Resolve your context before you compare"
          intro="Availability, legal terms, support entitlements, and commercial state depend on where and how you buy. Set your context so every plan fact is accurate for you."
        />

        <div className="mt-8 rounded-2xl border border-[#E6E1D6] bg-white p-5 shadow-[0_10px_30px_-18px_rgba(20,33,43,0.35)] sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="inline-flex w-fit items-center rounded-full bg-[#E9ECEC] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#143A4A]">
              Context resolver
            </span>
            <p className="text-[13px] text-[#6A6963]">
              Changing language or display currency never silently changes contract jurisdiction, tax treatment,
              availability, or entitlements.
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {FIELDS.map((f) => {
              const id = `${baseId}-${f.key}`;
              return (
                <div key={f.key}>
                  <label
                    htmlFor={id}
                    className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6A6963]"
                  >
                    {f.label}
                  </label>
                  <div className="relative mt-2">
                    <select
                      id={id}
                      value={context[f.key]}
                      onChange={(e) => setContextField(f.key, e.target.value)}
                      className="w-full appearance-none rounded-lg border border-[#DCD6CA] bg-[#F5F3EE] py-2.5 pl-3 pr-9 text-[15px] text-[#1B1B19] transition-colors hover:border-[#C9C1B2] focus:border-[#D23C3C] focus:outline-none focus:ring-2 focus:ring-[#D23C3C]/20"
                    >
                      {f.options.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6A6963]"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <p
            aria-live="polite"
            className="mt-5 rounded-lg border-l-[3px] border-[#B07A1E] bg-[#F6EBD0] px-4 py-3 text-sm leading-relaxed text-[#5E5641]"
          >
            Context applied: showing universally valid facts for <strong className="text-[#2E2A20]">{buyer}</strong>{" "}
            buyers in <strong className="text-[#2E2A20]">{region}</strong>.
            {context.region !== "us" &&
              " Self-service availability for this market is shown as Depends until confirmed."}
            {context.existing === "yes" &&
              " As an existing customer, expansion options are checked against your current contract — nothing pushes an upgrade."}{" "}
            Prices render only where a current public offer is authoritative; otherwise you&apos;ll see a qualification
            route — never a guessed range.
          </p>
        </div>
      </Container>
    </section>
  );
}
