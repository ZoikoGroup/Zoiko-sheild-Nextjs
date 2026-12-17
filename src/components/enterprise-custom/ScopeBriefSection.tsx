"use client";

import React, { useState } from "react";
import SectionEyebrow from "./SectionEyebrow";
import {
  ENTITY_COUNT_BANDS,
  INTENDED_MARKET_OPTIONS,
  ORG_SIZE_BANDS,
  PRIMARY_GOAL_OPTIONS,
  type ScopeBriefState,
} from "./data";

interface ScopeBriefSectionProps {
  brief: ScopeBriefState;
  onChange: (next: ScopeBriefState) => void;
  onCarryToInquiry: () => void;
}

const STEPS = [
  { num: 1, title: "Organization", subtitle: "Company & market" },
  { num: 2, title: "Coverage", subtitle: "Environment & scope" },
  { num: 3, title: "Requirements", subtitle: "Capability & data" },
  { num: 4, title: "Review", subtitle: "Summary & next step" },
] as const;

interface SelectRowProps {
  id: string;
  label: string;
  hint: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}

function SelectRow({
  id,
  label,
  hint,
  value,
  options,
  onChange,
}: SelectRowProps) {
  return (
    <div className="flex flex-col">
      <label
        htmlFor={id}
        className="pb-[6px] font-sans text-[13px] font-semibold leading-[20.15px] text-[#1B1B18]"
      >
        {label}{" "}
        <span className="font-normal text-[#75726A]">{hint}</span>
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-[38px] w-full appearance-none rounded-[8px] border border-[#D6D1C4] bg-[#F5F4EF] pl-3 pr-9 font-sans text-[14px] font-normal text-[#1B1B18] focus:border-[#123C4C] focus:outline-none"
        >
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <img
          src="/images/enterprise-custom/icon-dropdown-chevron.svg"
          alt=""
          width={10}
          height={6}
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 h-[6px] w-[10px] -translate-y-1/2"
        />
      </div>
    </div>
  );
}

export default function ScopeBriefSection({
  brief,
  onChange,
  onCarryToInquiry,
}: ScopeBriefSectionProps) {
  const [step, setStep] = useState<number>(1);

  const toggleMarket = (market: string) => {
    const exists = brief.intendedMarkets.includes(market);
    const nextMarkets = exists
      ? brief.intendedMarkets.filter((m) => m !== market)
      : [...brief.intendedMarkets, market];
    onChange({ ...brief, intendedMarkets: nextMarkets });
  };

  return (
    <section id="scope-brief" className="w-full bg-[#F5F4EF] py-[58px]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-7">
        <SectionEyebrow text="Scope Brief" />

        <h2 className="pt-[14px] font-sans text-[28px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#1B1B18] sm:text-[34px] lg:text-[38px] lg:leading-[42.56px]">
          Build a non-binding scope brief
        </h2>

        <p className="max-w-[760px] pt-[6px] font-sans text-[16px] font-normal leading-[24.8px] text-[#4C4A44]">
          Useful before you ever submit anything. Give high-level requirements
          in bands — no uploads, credentials, logs, tenant identifiers or
          evidence. &ldquo;Not sure&rdquo; is always a valid answer, and nothing
          here is a price, an order or an automatic decision.
        </p>

        {/* Wizard Card */}
        <div className="mt-[26px] overflow-hidden rounded-[12px] border border-[#E2DED3] bg-white shadow-[0_8px_28px_rgba(18,36,38,0.06),0_1px_2px_rgba(18,36,38,0.05)]">
          {/* Top Step Tabs */}
          <div className="grid grid-cols-2 border-b border-[#E2DED3] bg-[#F5F4EF] lg:grid-cols-4">
            {STEPS.map((s) => {
              const isActive = step === s.num;
              return (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => setStep(s.num)}
                  className={`flex items-center gap-[10px] border-b border-r border-[#E2DED3] px-4 py-[15px] text-left transition-colors last:border-r-0 lg:border-b-0 ${
                    isActive
                      ? "bg-white"
                      : "bg-[#F5F4EF] hover:bg-[#EEEBE2]"
                  }`}
                >
                  <span
                    className={`flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[13px] border-[1.5px] font-sans text-[12px] font-bold leading-[18.6px] ${
                      isActive
                        ? "border-[#123C4C] bg-[#123C4C] text-white"
                        : "border-[#D6D1C4] bg-white text-[#75726A]"
                    }`}
                  >
                    {s.num}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate font-sans text-[13.5px] font-semibold leading-[20.92px] text-[#1B1B18]">
                      {s.title}
                    </div>
                    <div className="truncate font-sans text-[12px] font-normal leading-[18.6px] text-[#75726A]">
                      {s.subtitle}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Step Body */}
          <div className="min-h-[348px] px-5 py-[26px] sm:px-7">
            {step === 1 && (
              <div>
                <h3 className="font-sans text-[18px] font-extrabold leading-[20.16px] tracking-[-0.02em] text-[#1B1B18]">
                  Organization &amp; market
                </h3>
                <p className="pt-1 font-sans text-[13.5px] font-normal leading-[20.92px] text-[#4C4A44]">
                  Minimal, high-level context. No legal entity names, no
                  registration claims.
                </p>

                <div className="grid grid-cols-1 gap-x-[22px] gap-y-[18px] pt-5 md:grid-cols-2">
                  <SelectRow
                    id="brief-org-size"
                    label="Organization size"
                    hint="(band — optional)"
                    value={brief.orgSizeBand}
                    options={ORG_SIZE_BANDS}
                    onChange={(orgSizeBand) =>
                      onChange({ ...brief, orgSizeBand })
                    }
                  />

                  <SelectRow
                    id="brief-entity-count"
                    label="Entity count"
                    hint="(band — optional)"
                    value={brief.entityCountBand}
                    options={ENTITY_COUNT_BANDS}
                    onChange={(entityCountBand) =>
                      onChange({ ...brief, entityCountBand })
                    }
                  />

                  <div className="md:col-span-2">
                    <div className="font-sans text-[13px] font-semibold leading-[20.15px] text-[#1B1B18]">
                      Intended markets{" "}
                      <span className="font-normal text-[#75726A]">
                        (requested — not a statement of availability)
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-[7px]">
                      {INTENDED_MARKET_OPTIONS.map((market) => {
                        const active = brief.intendedMarkets.includes(market);
                        return (
                          <button
                            key={market}
                            type="button"
                            onClick={() => toggleMarket(market)}
                            className={`rounded-[20px] border px-[13px] py-2 font-sans text-[13px] font-normal leading-[20.15px] transition-colors ${
                              active
                                ? "border-[#123C4C] bg-[#123C4C] text-white"
                                : "border-[#D6D1C4] bg-[#F5F4EF] text-[#4C4A44] hover:border-[#123C4C]/50 hover:text-[#1B1B18]"
                            }`}
                          >
                            {market}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <SelectRow
                      id="brief-primary-goal"
                      label="Primary goal"
                      hint="(choose one — optional)"
                      value={brief.primaryGoal}
                      options={PRIMARY_GOAL_OPTIONS}
                      onChange={(primaryGoal) =>
                        onChange({ ...brief, primaryGoal })
                      }
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h3 className="font-sans text-[18px] font-extrabold leading-[20.16px] tracking-[-0.02em] text-[#1B1B18]">
                  Environment &amp; coverage
                </h3>
                <p className="pt-1 font-sans text-[13.5px] font-normal leading-[20.92px] text-[#4C4A44]">
                  Describe footprint and operating expectations in bands — no
                  tenant IDs, IPs or hostnames.
                </p>

                <div className="grid grid-cols-1 gap-x-[22px] gap-y-[18px] pt-5 md:grid-cols-2">
                  <SelectRow
                    id="brief-footprint"
                    label="Protected footprint"
                    hint="(band — optional)"
                    value={brief.footprintBand}
                    options={[
                      "Not sure",
                      "Single cloud / workspace",
                      "Multi-cloud + identity providers",
                      "Hybrid / multi-tenant estate",
                    ]}
                    onChange={(footprintBand) =>
                      onChange({ ...brief, footprintBand })
                    }
                  />

                  <SelectRow
                    id="brief-operating-model"
                    label="Operating model"
                    hint="(optional)"
                    value={brief.operatingModel}
                    options={[
                      "Not sure",
                      "Customer self-managed",
                      "Co-managed with Zoiko",
                      "Managed Defense / Continuous Assurance",
                    ]}
                    onChange={(operatingModel) =>
                      onChange({ ...brief, operatingModel })
                    }
                  />

                  <div className="md:col-span-2">
                    <SelectRow
                      id="brief-deployment"
                      label="Deployment preference"
                      hint="(requested — reviewed against registry availability)"
                      value={brief.deploymentPreference}
                      options={[
                        "Not sure",
                        "Shared SaaS",
                        "Dedicated / isolated tenancy",
                        "Private connectivity (Private Link / VPN)",
                      ]}
                      onChange={(deploymentPreference) =>
                        onChange({ ...brief, deploymentPreference })
                      }
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <h3 className="font-sans text-[18px] font-extrabold leading-[20.16px] tracking-[-0.02em] text-[#1B1B18]">
                  Capability &amp; data requirements
                </h3>
                <p className="pt-1 font-sans text-[13.5px] font-normal leading-[20.92px] text-[#4C4A44]">
                  Indicate assurance, connector and retention interests. No logs,
                  keys or evidence uploads.
                </p>

                <div className="grid grid-cols-1 gap-x-[22px] gap-y-[18px] pt-5 md:grid-cols-2">
                  <SelectRow
                    id="brief-assurance"
                    label="Assurance focus"
                    hint="(optional)"
                    value={brief.assuranceFocus}
                    options={[
                      "Not sure",
                      "SOC 2 / ISO 27001 readiness",
                      "Financial / DORA / PCI alignment",
                      "AI governance & decision rights",
                      "Multiple frameworks",
                    ]}
                    onChange={(assuranceFocus) =>
                      onChange({ ...brief, assuranceFocus })
                    }
                  />

                  <SelectRow
                    id="brief-integrations"
                    label="Integration scope"
                    hint="(optional)"
                    value={brief.integrationComplexity}
                    options={[
                      "Not sure",
                      "Catalog connectors only",
                      "Catalog + custom connector review",
                      "Complex / air-gapped sources",
                    ]}
                    onChange={(integrationComplexity) =>
                      onChange({ ...brief, integrationComplexity })
                    }
                  />

                  <div className="md:col-span-2">
                    <SelectRow
                      id="brief-retention"
                      label="Retention & archive preference"
                      hint="(requested — not a regulatory-sufficiency claim)"
                      value={brief.retentionWindow}
                      options={[
                        "Not sure",
                        "Standard plan retention",
                        "Extended 1–3 year archive",
                        "Extended 3+ year archive",
                      ]}
                      onChange={(retentionWindow) =>
                        onChange({ ...brief, retentionWindow })
                      }
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div>
                <h3 className="font-sans text-[18px] font-extrabold leading-[20.16px] tracking-[-0.02em] text-[#1B1B18]">
                  Summary &amp; next step
                </h3>
                <p className="pt-1 font-sans text-[13.5px] font-normal leading-[20.92px] text-[#4C4A44]">
                  Non-binding normalized selections only. Carry this brief into
                  the inquiry form or print it for internal review.
                </p>

                <div className="mt-4 grid grid-cols-1 gap-3 rounded-[10px] border border-[#E2DED3] bg-[#F5F4EF] p-4 sm:grid-cols-2">
                  <div className="text-[12.5px]">
                    <span className="font-semibold text-[#1B1B18]">
                      Organization size:{" "}
                    </span>
                    <span className="text-[#4C4A44]">{brief.orgSizeBand}</span>
                  </div>
                  <div className="text-[12.5px]">
                    <span className="font-semibold text-[#1B1B18]">
                      Entity count:{" "}
                    </span>
                    <span className="text-[#4C4A44]">
                      {brief.entityCountBand}
                    </span>
                  </div>
                  <div className="text-[12.5px]">
                    <span className="font-semibold text-[#1B1B18]">
                      Intended markets:{" "}
                    </span>
                    <span className="text-[#4C4A44]">
                      {brief.intendedMarkets.length > 0
                        ? brief.intendedMarkets.join(", ")
                        : "Not specified"}
                    </span>
                  </div>
                  <div className="text-[12.5px]">
                    <span className="font-semibold text-[#1B1B18]">
                      Primary goal:{" "}
                    </span>
                    <span className="text-[#4C4A44]">{brief.primaryGoal}</span>
                  </div>
                  <div className="text-[12.5px]">
                    <span className="font-semibold text-[#1B1B18]">
                      Operating model:{" "}
                    </span>
                    <span className="text-[#4C4A44]">
                      {brief.operatingModel}
                    </span>
                  </div>
                  <div className="text-[12.5px]">
                    <span className="font-semibold text-[#1B1B18]">
                      Deployment:{" "}
                    </span>
                    <span className="text-[#4C4A44]">
                      {brief.deploymentPreference}
                    </span>
                  </div>
                  <div className="text-[12.5px]">
                    <span className="font-semibold text-[#1B1B18]">
                      Assurance focus:{" "}
                    </span>
                    <span className="text-[#4C4A44]">
                      {brief.assuranceFocus}
                    </span>
                  </div>
                  <div className="text-[12.5px]">
                    <span className="font-semibold text-[#1B1B18]">
                      Retention:{" "}
                    </span>
                    <span className="text-[#4C4A44]">
                      {brief.retentionWindow}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={onCarryToInquiry}
                    className="rounded-[7px] bg-[#D23B3B] px-4 py-2 font-sans text-[13px] font-semibold text-white transition-colors hover:bg-[#B83030]"
                  >
                    Attach brief to inquiry form →
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="rounded-[7px] border border-[#D6D1C4] bg-white px-4 py-2 font-sans text-[13px] font-semibold text-[#1B1B18] transition-colors hover:bg-[#F5F4EF]"
                  >
                    Print brief
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Wizard Footer */}
          <div className="flex flex-col gap-3 border-t border-[#E2DED3] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div className="flex items-start gap-[7px]">
              <img
                src="/images/enterprise-custom/icon-scope-lock.svg"
                alt=""
                width={14}
                height={14}
                className="mt-[2px] h-[14px] w-[14px] shrink-0"
              />
              <p className="font-sans text-[12px] font-normal leading-[18.6px] text-[#75726A]">
                Session-only until you explicitly submit. No contact is required
                to build or print this brief.
              </p>
            </div>

            <div className="flex items-center gap-[10px]">
              <button
                type="button"
                disabled={step === 1}
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                className={`rounded-[7px] border border-[#D6D1C4] px-[18px] py-[9px] font-sans text-[13px] font-semibold text-[#1B1B18] transition-opacity ${
                  step === 1
                    ? "cursor-not-allowed opacity-50"
                    : "hover:bg-[#F5F4EF]"
                }`}
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => {
                  if (step < 4) {
                    setStep((s) => s + 1);
                  } else {
                    onCarryToInquiry();
                  }
                }}
                className="rounded-[7px] bg-[#123C4C] px-[18px] py-[9px] font-sans text-[13px] font-semibold text-white transition-colors hover:bg-[#0D2E3B]"
              >
                {step < 4 ? "Next →" : "Carry to Inquiry →"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
