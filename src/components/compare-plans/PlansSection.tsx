"use client";

import React from "react";
import Link from "next/link";
import { AlertTriangle, ArrowRight, Check, Circle } from "lucide-react";
import { MIN_SELECTED, scrollToId, useComparePlans } from "./ComparePlansContext";
import { PLANS } from "./data";
import { Container, SectionHeading, buttonStyles, focusRing } from "./shared";

export function PlansSection() {
  const { selected, togglePlan, ensureSelected } = useComparePlans();

  return (
    <section id="plans" tabIndex={-1} aria-labelledby="plans-title" className="bg-[#F5F1EA] py-16 outline-none sm:py-20">
      <Container>
        <SectionHeading
          id="plans-title"
          eyebrow="Plans & paths"
          title="Choose the paths to compare"
          intro="Plan cards are registry-driven. Select 2–4 to build a side-by-side matrix. Fit cues are contextual — a lower-cost path is not framed as a lesser choice."
        />

        <p className="mt-4 text-sm text-[#6A6963]" aria-live="polite">
          {selected.length} of {PLANS.length} selected · minimum {MIN_SELECTED}
        </p>

        <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {PLANS.map((plan) => {
            const isSelected = selected.includes(plan.id);
            const lockOn = isSelected && selected.length <= MIN_SELECTED;
            const checkboxId = `compare-${plan.id}`;
            return (
              <li
                key={plan.id}
                className={`relative flex flex-col rounded-2xl border-2 bg-white px-5 pb-5 pt-7 transition-colors ${
                  isSelected ? "border-[#D23C3C]" : "border-[#E6E1D6]"
                }`}
              >
                <span className="absolute -top-3 left-4 rounded-full bg-[#143A4A] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                  {plan.family}
                </span>

                <h3 className="text-xl font-extrabold tracking-tight text-[#1B1B19]">{plan.name}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#56554F]">{plan.audience}</p>

                <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#EEF0EF] px-3 py-1 text-xs font-semibold text-[#143A4A]">
                  <Circle aria-hidden="true" className="h-3 w-3" strokeWidth={2.5} />
                  {plan.purchaseMode}
                </span>

                <p className="mt-4 text-base font-bold text-[#1B1B19]">{plan.priceHeading}</p>
                <p className="mt-1 text-[13px] leading-snug text-[#7A7972]">{plan.priceBasis}</p>

                <ul className="mt-4 space-y-2.5">
                  {plan.highlights.map((h) => (
                    <li key={h} className="flex gap-2.5 text-[14px] leading-snug text-[#3A3935]">
                      <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D4F]" strokeWidth={2.25} />
                      {h}
                    </li>
                  ))}
                </ul>

                <p className="mt-5 flex gap-2 rounded-lg bg-[#F6EBD0] px-3.5 py-3 text-[13px] leading-snug text-[#9A6612]">
                  <AlertTriangle aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>
                    <span className="sr-only">Limit: </span>
                    {plan.caveat}
                  </span>
                </p>

                <div className="mt-auto pt-6">
                  <Link
                    href={plan.cta.href}
                    className={`flex w-full items-center justify-center rounded-lg px-4 py-3 text-[15px] font-semibold transition-colors ${focusRing} ${
                      buttonStyles[plan.cta.tone]
                    }`}
                  >
                    {plan.cta.label}
                    <span className="sr-only"> — {plan.name}</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      ensureSelected(plan.id);
                      scrollToId("comparison-matrix");
                    }}
                    className={`mt-3 flex w-full items-center justify-center gap-1.5 rounded py-1 text-sm font-medium text-[#3A3935] hover:text-[#D23C3C] ${focusRing}`}
                  >
                    View details &amp; limits
                    <span className="sr-only"> for {plan.name}</span>
                    <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </button>

                  <div className="mt-3 border-t border-[#ECE7DD] pt-3">
                    <label
                      htmlFor={checkboxId}
                      className={`flex items-center gap-2.5 text-sm font-medium text-[#3A3935] ${
                        lockOn ? "cursor-not-allowed" : "cursor-pointer"
                      }`}
                    >
                      <input
                        id={checkboxId}
                        type="checkbox"
                        checked={isSelected}
                        aria-disabled={lockOn}
                        aria-describedby={lockOn ? `${checkboxId}-hint` : undefined}
                        onChange={() => togglePlan(plan.id)}
                        className="h-[18px] w-[18px] cursor-[inherit] rounded accent-[#D23C3C]"
                      />
                      Add to compare
                    </label>
                    {lockOn && (
                      <p id={`${checkboxId}-hint`} className="mt-1.5 text-xs text-[#7A7972]">
                        Keep at least {MIN_SELECTED} paths selected.
                      </p>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
