"use client";

import React from "react";
import SectionEyebrow from "./SectionEyebrow";
import {
  CATALOG_EXTENSIONS,
  PLAN_OPTIONS,
  type PlanOption,
} from "./data";

interface CompatibilityCheckerSectionProps {
  selectedExtensionId: string;
  selectedPlan: PlanOption;
  onExtensionChange: (id: string) => void;
  onPlanChange: (plan: PlanOption) => void;
}

export default function CompatibilityCheckerSection({
  selectedExtensionId,
  selectedPlan,
  onExtensionChange,
  onPlanChange,
}: CompatibilityCheckerSectionProps) {
  const activeExtension =
    CATALOG_EXTENSIONS.find((e) => e.id === selectedExtensionId) ??
    CATALOG_EXTENSIONS[0]!;

  const basePlanCheck = activeExtension.compatibility.basePlanNote(selectedPlan);
  const rows = [
    {
      label: "Base plan",
      ok: basePlanCheck.ok,
      text: basePlanCheck.text,
    },
    {
      label: "Feature prerequisite",
      ok: activeExtension.compatibility.featurePrerequisite.ok,
      text: activeExtension.compatibility.featurePrerequisite.text,
    },
    {
      label: "Integration / deployment",
      ok: activeExtension.compatibility.integrationDeployment.ok,
      text: activeExtension.compatibility.integrationDeployment.text,
    },
    {
      label: "Conflicts",
      ok: activeExtension.compatibility.conflicts.ok,
      text: activeExtension.compatibility.conflicts.text,
    },
    {
      label: "Commercial availability",
      ok: activeExtension.compatibility.commercialAvailability.ok,
      text: activeExtension.compatibility.commercialAvailability.text,
    },
  ];

  const banner = activeExtension.compatibility.summaryBanner(selectedPlan);

  const bannerStyles = {
    green: "bg-[#E2F0E8] text-[#2F7D5B]",
    amber: "bg-[#F4EAD0] text-[#B07D16]",
    purple: "bg-[#ECE3F4] text-[#6B4E8F]",
    blue: "bg-[#E0EAF2] text-[#2F6690]",
  }[banner.tone];

  return (
    <section id="compatibility-checker" className="w-full bg-[#F0EDE6] py-[60px]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-7">
        <SectionEyebrow text="Compatibility & Dependencies" />

        <h2 className="pt-[14px] font-sans text-[28px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#1B1B18] sm:text-[34px] lg:text-[38px] lg:leading-[42.56px]">
          Check eligibility before any commercial step
        </h2>

        <p className="max-w-[790px] pt-[6px] font-sans text-[16px] font-normal leading-[24.8px] text-[#4C4A44]">
          The checker explains each missing prerequisite instead of returning an
          opaque &ldquo;not compatible.&rdquo; Relationships are authoritative
          records — never inferred from similar names.
        </p>

        {/* Compatibility Checker Card */}
        <div className="mt-7 rounded-[12px] border border-[#E2DED3] bg-white p-6 shadow-[0_8px_28px_rgba(18,36,38,0.06),0_1px_2px_rgba(18,36,38,0.05)]">
          {/* Two Dropdowns */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="flex flex-col">
              <label
                htmlFor="compat-extension"
                className="pb-[6px] font-sans text-[11px] font-semibold uppercase leading-[17.05px] tracking-[0.05em] text-[#75726A]"
              >
                Extension
              </label>
              <div className="relative">
                <select
                  id="compat-extension"
                  value={activeExtension.id}
                  onChange={(e) => onExtensionChange(e.target.value)}
                  className="h-[36px] w-full appearance-none rounded-[8px] border border-[#D6D1C4] bg-[#F5F4EF] pl-3 pr-8 font-sans text-[13.5px] font-normal text-[#1B1B18] focus:border-[#123C4C] focus:outline-none"
                >
                  {CATALOG_EXTENSIONS.map((ext) => (
                    <option key={ext.id} value={ext.id}>
                      {ext.title}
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

            <div className="flex flex-col">
              <label
                htmlFor="compat-plan"
                className="pb-[6px] font-sans text-[11px] font-semibold uppercase leading-[17.05px] tracking-[0.05em] text-[#75726A]"
              >
                Against plan
              </label>
              <div className="relative">
                <select
                  id="compat-plan"
                  value={selectedPlan}
                  onChange={(e) => onPlanChange(e.target.value as PlanOption)}
                  className="h-[36px] w-full appearance-none rounded-[8px] border border-[#D6D1C4] bg-[#F5F4EF] pl-3 pr-8 font-sans text-[13.5px] font-normal text-[#1B1B18] focus:border-[#123C4C] focus:outline-none"
                >
                  {PLAN_OPTIONS.map((plan) => (
                    <option key={plan} value={plan}>
                      {plan}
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
          </div>

          {/* 5 Dependency Check Rows */}
          <div className="pt-5">
            {rows.map((row, idx) => (
              <div
                key={row.label}
                className={`flex items-start gap-[14px] py-[13px] ${
                  idx > 0 ? "border-t border-[#E2DED3]" : ""
                }`}
              >
                {row.ok ? (
                  <div className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[13px] bg-[#2F7D5B]">
                    <img
                      src="/images/optional-security/icon-check-compat.svg"
                      alt=""
                      width={11}
                      height={11}
                      className="h-[11px] w-[11px]"
                    />
                  </div>
                ) : (
                  <div className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[13px] bg-[#5C6670] font-sans text-[15.5px] font-normal leading-[24.02px] text-white">
                    ?
                  </div>
                )}

                <div className="flex flex-col">
                  <div className="font-sans text-[14px] font-semibold leading-[21.7px] text-[#1B1B18]">
                    {row.label}
                  </div>
                  <div className="pt-[2px] font-sans text-[12.5px] font-normal leading-[19.38px] text-[#4C4A44]">
                    {row.text}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary Status Banner */}
          <div className="pt-[18px]">
            <div
              className={`flex items-start gap-[10px] rounded-[8px] px-4 py-[14px] ${bannerStyles}`}
            >
              <img
                src={
                  banner.tone === "green"
                    ? "/images/optional-security/icon-check-circle-green.svg"
                    : "/images/optional-security/icon-info-banner.svg"
                }
                alt=""
                width={16}
                height={16}
                className="mt-[2px] h-4 w-4 shrink-0"
              />
              <p className="font-sans text-[13.5px] font-normal leading-[20.92px]">
                <strong className="font-bold">{banner.lead}</strong>
                {banner.body}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
