'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  FIT_SELECTOR_GROUPS,
  INITIAL_FIT_SELECTION,
  getGuidanceRecommendation,
  type FitSelection,
} from './data';

export function FitMaturitySection() {
  const [selection, setSelection] = useState<FitSelection>(INITIAL_FIT_SELECTION);

  const toggleOption = (key: keyof FitSelection, option: string) => {
    setSelection((prev) => ({
      ...prev,
      [key]: prev[key] === option ? null : option,
    }));
  };

  const resetAll = () => setSelection(INITIAL_FIT_SELECTION);
  const recommendation = getGuidanceRecommendation(selection);
  const hasAnySelection = Object.values(selection).some((value) => value !== null);

  return (
    <section id="fit-maturity" className="w-full bg-[#F5F4EF] py-11">
      <div className="mx-auto max-w-[1152px] px-4 sm:px-6 lg:px-0">
        <div className="max-w-[625px]">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#D23B3B]">
            Fit &amp; maturity
          </p>
          <h2 className="mt-1.5 text-[24px] font-extrabold leading-[1.2] tracking-[-0.015em] text-[#1B1B18] sm:text-[26px] sm:leading-[31.2px]">
            See guidance tailored to where you are
          </h2>
          <p className="mt-2 text-[14.5px] leading-[22.48px] text-[#5C6670]">
            Answer as much or as little as you like — nothing is required, nothing is stored on a
            server, and we never auto-assign a plan or a price. You&apos;ll get a suggested next step
            you can act on or ignore.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 items-start gap-[26px] lg:grid-cols-[1fr_360px]">
          {/* Interactive selector fieldset panel */}
          <div className="rounded-[14px] border border-[#E2DDD3] bg-white px-[22px] py-5 shadow-[0_1px_2px_rgba(18,60,76,0.06)]">
            <div className="space-y-5">
              {FIT_SELECTOR_GROUPS.map((group) => {
                const activeValue = selection[group.key];
                return (
                  <fieldset key={group.key}>
                    <legend className="mb-[9px] flex flex-wrap items-baseline gap-1.5 text-[13.5px] font-bold text-[#33383D]">
                      <span>{group.label}</span>
                      <span className="text-[11px] font-medium text-[#5C6670]">{group.hint}</span>
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {group.options.map((option) => {
                        const isSelected = activeValue === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => toggleOption(group.key, option)}
                            aria-pressed={isSelected}
                            className={`rounded-full border px-[14px] py-2 text-[12.5px] font-semibold transition ${
                              isSelected
                                ? 'border-[#123C4C] bg-[#123C4C] text-white'
                                : 'border-[#D3CCBE] bg-white text-[#33383D] hover:border-[#123C4C]/60 hover:bg-[#F5F4EF]'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                );
              })}
            </div>
          </div>

          {/* Sticky live guidance panel */}
          <aside className="lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-[14px] bg-[#123C4C] shadow-[0_8px_26px_rgba(18,60,76,0.07),0_1px_2px_rgba(18,60,76,0.05)]">
              <div className="flex items-start justify-between border-b border-white/[0.12] px-5 pb-[15px] pt-[17px]">
                <div>
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#9FB8C0]">
                    Your selection
                  </p>
                  <h3 className="mt-0.5 text-[18px] font-extrabold leading-[21.6px] tracking-[-0.015em] text-white">
                    Educational guidance
                  </h3>
                </div>
                {hasAnySelection && (
                  <button
                    type="button"
                    onClick={resetAll}
                    className="rounded-md border border-white/20 px-2 py-0.5 text-[11px] font-semibold text-[#BCD0D7] transition hover:border-white/40 hover:text-white"
                  >
                    Clear
                  </button>
                )}
              </div>

              <div className="px-5 py-1">
                {FIT_SELECTOR_GROUPS.map((group, idx) => {
                  const value = selection[group.key];
                  return (
                    <div
                      key={group.key}
                      className={`flex items-center justify-between gap-4 py-2.5 text-[12.5px] leading-[19.38px] ${
                        idx < FIT_SELECTOR_GROUPS.length - 1 ? 'border-b border-white/10' : ''
                      }`}
                    >
                      <span className="text-[#9FB8C0]">{group.label}</span>
                      <span
                        className={
                          value
                            ? 'text-right font-semibold text-white'
                            : 'text-right font-medium italic text-[#9FB8C0]'
                        }
                      >
                        {value ?? 'Not set'}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="bg-[#0D2D3A] px-5 py-[15px]">
                <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#9FB8C0]">
                  Suggested next step
                </p>
                <p className="mt-1.5 text-[13px] leading-[19.5px] text-[#DFEAEF]">
                  {recommendation.summary}
                </p>

                <div className="mt-3.5 grid grid-cols-2 gap-2">
                  <Link
                    href={recommendation.primaryHref}
                    className="inline-flex items-center justify-center rounded-[8px] border border-transparent bg-white px-4 py-[9px] text-[13px] font-semibold leading-[20.15px] text-[#123C4C] transition hover:bg-[#F0EDE6]"
                  >
                    {recommendation.primaryLabel}
                  </Link>
                  <Link
                    href={recommendation.secondaryHref}
                    className="inline-flex items-center justify-center rounded-[8px] border border-white/30 px-4 py-[9px] text-[13px] font-semibold leading-[20.15px] text-white transition hover:bg-white/10"
                  >
                    {recommendation.secondaryLabel}
                  </Link>
                </div>
              </div>
            </div>

            <p className="mt-2.5 text-center text-[11px] leading-[17.05px] text-[#5C6670]">
              Session-only · nothing submitted · guidance updates live
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
