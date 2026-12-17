"use client";

import React from "react";
import SectionEyebrow from "./SectionEyebrow";
import {
  ACCOUNT_STATE_OPTIONS,
  BUYER_TYPE_OPTIONS,
  DEPLOYMENT_OPTIONS,
  OPERATING_MODEL_OPTIONS,
  PLAN_OPTIONS,
  REGION_OPTIONS,
  type AccountStateOption,
  type BuyerTypeOption,
  type DeploymentOption,
  type OperatingModelOption,
  type PlanOption,
  type RegionOption,
  type ResolverContext,
} from "./data";

interface ContextResolverSectionProps {
  context: ResolverContext;
  onChange: (next: ResolverContext) => void;
}

interface SelectFieldProps<T extends string> {
  id: string;
  label: string;
  value: T;
  options: T[];
  onChange: (value: T) => void;
}

function SelectField<T extends string>({
  id,
  label,
  value,
  options,
  onChange,
}: SelectFieldProps<T>) {
  return (
    <div className="flex flex-col">
      <label
        htmlFor={id}
        className="pb-[6px] font-sans text-[11px] font-semibold uppercase leading-[17.05px] tracking-[0.05em] text-[#75726A]"
      >
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value as T)}
          className="h-[36px] w-full appearance-none rounded-[8px] border border-[#D6D1C4] bg-[#F5F4EF] pl-3 pr-8 font-sans text-[13.5px] font-normal text-[#1B1B18] focus:border-[#123C4C] focus:outline-none"
        >
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <img
          src="/images/optional-security/dropdown-chevron.png"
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

export default function ContextResolverSection({
  context,
  onChange,
}: ContextResolverSectionProps) {
  return (
    <section className="w-full bg-[#F5F4EF] py-[60px]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-7">
        <SectionEyebrow text="Context" />

        <h2 className="pt-[14px] font-sans text-[28px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#1B1B18] sm:text-[34px] lg:text-[38px] lg:leading-[42.56px]">
          Resolve eligibility before you browse
        </h2>

        <p className="max-w-[790px] pt-[6px] font-sans text-[16px] font-normal leading-[24.8px] text-[#4C4A44]">
          Eligibility depends on your current or target plan, market and account
          state. Set your context so extensions resolve to Eligible,
          Prerequisite, Plan change, Qualification or Unavailable — never
          guessed from plan name or org size.
        </p>

        {/* Resolver Card */}
        <div className="mt-6 rounded-[12px] border border-[#E2DED3] bg-white px-5 py-[22px] shadow-[0_8px_28px_rgba(18,36,38,0.06),0_1px_2px_rgba(18,36,38,0.05)] sm:px-6">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <span className="inline-flex w-fit items-center rounded-[20px] bg-[#E7E9EB] px-[10px] py-1 font-sans text-[11px] font-bold uppercase leading-[17.05px] tracking-[0.1em] text-[#123C4C]">
              Context resolver
            </span>
            <p className="font-sans text-[13px] font-normal leading-[20.15px] text-[#75726A] sm:text-right">
              Language and display currency are presentation only — they never
              change legal market, contract jurisdiction, entitlement or tax
              treatment.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[14px] pt-[18px] sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            <SelectField<PlanOption>
              id="context-plan"
              label="Current / target plan"
              value={context.plan}
              options={PLAN_OPTIONS}
              onChange={(plan) => onChange({ ...context, plan })}
            />
            <SelectField<BuyerTypeOption>
              id="context-buyer-type"
              label="Buyer type"
              value={context.buyerType}
              options={BUYER_TYPE_OPTIONS}
              onChange={(buyerType) => onChange({ ...context, buyerType })}
            />
            <SelectField<RegionOption>
              id="context-region"
              label="Region / market"
              value={context.region}
              options={REGION_OPTIONS}
              onChange={(region) => onChange({ ...context, region })}
            />
            <SelectField<AccountStateOption>
              id="context-account-state"
              label="Account state"
              value={context.accountState}
              options={ACCOUNT_STATE_OPTIONS}
              onChange={(accountState) => onChange({ ...context, accountState })}
            />
            <SelectField<OperatingModelOption>
              id="context-operating-model"
              label="Operating model"
              value={context.operatingModel}
              options={OPERATING_MODEL_OPTIONS}
              onChange={(operatingModel) =>
                onChange({ ...context, operatingModel })
              }
            />
            <SelectField<DeploymentOption>
              id="context-deployment"
              label="Deployment"
              value={context.deployment}
              options={DEPLOYMENT_OPTIONS}
              onChange={(deployment) => onChange({ ...context, deployment })}
            />
          </div>

          {/* Applied context amber banner */}
          <div className="mt-4 rounded-r-[8px] border-l-[3px] border-[#B07D16] bg-[#F4EAD0] px-[13px] py-[9px]">
            <p className="font-sans text-[12.5px] font-normal leading-[19.38px] text-[#75726A]">
              Context applied: showing eligibility for{" "}
              <strong className="font-bold text-[#75726A]">
                {context.plan}
              </strong>
              ,{" "}
              <strong className="font-bold text-[#75726A]">
                {context.buyerType}
              </strong>
              ,{" "}
              <strong className="font-bold text-[#75726A]">
                {context.region}
              </strong>
              . Prices render only where a public commercial record is
              authoritative; everything else shows a quote, usage or custom
              state — never a bait anchor.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
