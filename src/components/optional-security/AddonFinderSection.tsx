"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import SectionEyebrow from "./SectionEyebrow";
import {
  CATALOG_EXTENSIONS,
  ELIGIBILITY_FILTERS,
  OBJECT_TYPE_FILTERS,
  OUTCOME_FILTERS,
  type CatalogExtension,
  type EligibilityStatus,
  type ObjectTypeFilter,
  type OutcomeFilter,
  type PlanOption,
} from "./data";

interface AddonFinderSectionProps {
  selectedPlan: PlanOption;
  onInspectCompatibility: (extensionId: string) => void;
}

function getEffectiveEligibility(
  item: CatalogExtension,
  plan: PlanOption
): EligibilityStatus {
  if (
    item.id === "EXT-RET-01" &&
    plan === "Core Starter"
  ) {
    return "Plan change required";
  }
  if (
    (item.id === "EXT-SUP-05" || item.id === "EXT-RPT-12") &&
    (plan === "Enterprise Assurance" || plan === "Regulated Custom")
  ) {
    return "Eligible";
  }
  return item.defaultEligibility;
}

function EligibilityPill({ status }: { status: EligibilityStatus }) {
  switch (status) {
    case "Eligible":
      return (
        <span className="inline-flex items-center gap-[5px] rounded-[20px] bg-[#E2F0E8] px-[9px] py-[3px] font-sans text-[11.5px] font-semibold leading-[13.8px] text-[#2F7D5B]">
          <img
            src="/images/optional-security/icon-check-eligible.svg"
            alt=""
            width={11}
            height={11}
            className="h-[11px] w-[11px]"
          />
          {status}
        </span>
      );
    case "Prerequisite required":
      return (
        <span className="inline-flex items-center rounded-[20px] bg-[#F4EAD0] px-[9px] py-[3px] font-sans text-[11.5px] font-semibold leading-[13.8px] text-[#B07D16]">
          {status}
        </span>
      );
    case "Plan change required":
      return (
        <span className="inline-flex items-center rounded-[20px] bg-[#E0EAF2] px-[9px] py-[3px] font-sans text-[11.5px] font-semibold leading-[13.8px] text-[#2F6690]">
          {status}
        </span>
      );
    case "Qualification required":
      return (
        <span className="inline-flex items-center rounded-[20px] bg-[#ECE3F4] px-[9px] py-[3px] font-sans text-[11.5px] font-semibold leading-[13.8px] text-[#6B4E8F]">
          {status}
        </span>
      );
  }
}

export default function AddonFinderSection({
  selectedPlan,
  onInspectCompatibility,
}: AddonFinderSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOutcomes, setSelectedOutcomes] = useState<OutcomeFilter[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<ObjectTypeFilter[]>([]);
  const [selectedEligibilities, setSelectedEligibilities] = useState<
    EligibilityStatus[]
  >([]);
  const [detailItem, setDetailItem] = useState<CatalogExtension | null>(null);

  const toggleItem = <T extends string>(
    value: T,
    list: T[],
    setter: React.Dispatch<React.SetStateAction<T[]>>
  ) => {
    setter(
      list.includes(value) ? list.filter((x) => x !== value) : [...list, value]
    );
  };

  const clearAll = () => {
    setSearchQuery("");
    setSelectedOutcomes([]);
    setSelectedTypes([]);
    setSelectedEligibilities([]);
  };

  const filteredExtensions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATALOG_EXTENSIONS.filter((item) => {
      const eligibility = getEffectiveEligibility(item, selectedPlan);
      if (q) {
        const hay = `${item.title} ${item.id} ${item.description} ${item.categoryBadge} ${item.outcomes.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (
        selectedOutcomes.length > 0 &&
        !selectedOutcomes.some((o) => item.outcomes.includes(o))
      ) {
        return false;
      }
      if (
        selectedTypes.length > 0 &&
        !selectedTypes.some((t) => item.objectTypeFilters.includes(t))
      ) {
        return false;
      }
      if (
        selectedEligibilities.length > 0 &&
        !selectedEligibilities.includes(eligibility)
      ) {
        return false;
      }
      return true;
    });
  }, [
    searchQuery,
    selectedOutcomes,
    selectedTypes,
    selectedEligibilities,
    selectedPlan,
  ]);

  const hasFilters =
    searchQuery.trim() !== "" ||
    selectedOutcomes.length > 0 ||
    selectedTypes.length > 0 ||
    selectedEligibilities.length > 0;

  return (
    <section id="addon-finder" className="w-full bg-[#F5F4EF] py-[60px]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-7">
        <SectionEyebrow text="Add-on Finder" />

        <h2 className="pt-[14px] font-sans text-[28px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#1B1B18] sm:text-[34px] lg:text-[38px] lg:leading-[42.56px]">
          Find an extension by outcome, type and eligibility
        </h2>

        <p className="max-w-[790px] pt-[6px] font-sans text-[16px] font-normal leading-[24.8px] text-[#4C4A44]">
          Results come only from approved public catalog records. Where no
          record exists, the page shows a discovery route instead of placeholder
          merchandise.
        </p>

        {/* Filter Card */}
        <div className="mt-6 rounded-[12px] border border-[#E2DED3] bg-white px-5 py-[22px] shadow-[0_8px_28px_rgba(18,36,38,0.06),0_1px_2px_rgba(18,36,38,0.05)] sm:px-6">
          {/* Search Input */}
          <div className="flex items-center gap-[10px] rounded-[8px] border border-[#D6D1C4] bg-[#F5F4EF] px-[14px] py-[11px] focus-within:border-[#123C4C]">
            <img
              src="/images/optional-security/icon-search.svg"
              alt=""
              width={18}
              height={18}
              className="h-[18px] w-[18px] shrink-0"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search approved extensions by name, outcome or ID…"
              aria-label="Search add-ons"
              className="w-full bg-transparent font-sans text-[15px] font-normal text-[#1B1B18] placeholder:text-[#757575] focus:outline-none"
            />
          </div>

          {/* Outcome Filters */}
          <div className="pt-4">
            <div className="font-sans text-[11px] font-bold uppercase leading-[17.05px] tracking-[0.07em] text-[#75726A]">
              Outcome
            </div>
            <div className="flex flex-wrap gap-[7px] pt-[7px]">
              {OUTCOME_FILTERS.map((outcome) => {
                const active = selectedOutcomes.includes(outcome);
                return (
                  <button
                    key={outcome}
                    type="button"
                    onClick={() =>
                      toggleItem(outcome, selectedOutcomes, setSelectedOutcomes)
                    }
                    className={`rounded-[20px] border px-3 py-[6px] font-sans text-[12.5px] font-medium leading-[19.38px] transition-colors ${
                      active
                        ? "border-[#123C4C] bg-[#123C4C] text-white"
                        : "border-[#D6D1C4] bg-[#F5F4EF] text-[#4C4A44] hover:border-[#123C4C]/50 hover:text-[#1B1B18]"
                    }`}
                  >
                    {outcome}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Object Type Filters */}
          <div className="pt-3">
            <div className="font-sans text-[11px] font-bold uppercase leading-[17.05px] tracking-[0.07em] text-[#75726A]">
              Object type
            </div>
            <div className="flex flex-wrap gap-[7px] pt-[7px]">
              {OBJECT_TYPE_FILTERS.map((objType) => {
                const active = selectedTypes.includes(objType);
                return (
                  <button
                    key={objType}
                    type="button"
                    onClick={() =>
                      toggleItem(objType, selectedTypes, setSelectedTypes)
                    }
                    className={`rounded-[20px] border px-3 py-[6px] font-sans text-[12.5px] font-medium leading-[19.38px] transition-colors ${
                      active
                        ? "border-[#123C4C] bg-[#123C4C] text-white"
                        : "border-[#D6D1C4] bg-[#F5F4EF] text-[#4C4A44] hover:border-[#123C4C]/50 hover:text-[#1B1B18]"
                    }`}
                  >
                    {objType}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Eligibility Filters */}
          <div className="pt-3">
            <div className="font-sans text-[11px] font-bold uppercase leading-[17.05px] tracking-[0.07em] text-[#75726A]">
              Eligibility (for current context)
            </div>
            <div className="flex flex-wrap gap-[7px] pt-[7px]">
              {ELIGIBILITY_FILTERS.map((elig) => {
                const active = selectedEligibilities.includes(elig);
                return (
                  <button
                    key={elig}
                    type="button"
                    onClick={() =>
                      toggleItem(
                        elig,
                        selectedEligibilities,
                        setSelectedEligibilities
                      )
                    }
                    className={`rounded-[20px] border px-3 py-[6px] font-sans text-[12.5px] font-medium leading-[19.38px] transition-colors ${
                      active
                        ? "border-[#123C4C] bg-[#123C4C] text-white"
                        : "border-[#D6D1C4] bg-[#F5F4EF] text-[#4C4A44] hover:border-[#123C4C]/50 hover:text-[#1B1B18]"
                    }`}
                  >
                    {elig}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Count + Clear Footer */}
          <div className="mt-[14px] flex items-center justify-between border-t border-[#E2DED3] pt-[14px]">
            <p className="font-sans text-[13px] font-bold leading-[20.15px] text-[#1B1B18]">
              {filteredExtensions.length}
              <span className="font-normal text-[#75726A]">
                {" "}
                extensions shown
              </span>
            </p>
            <button
              type="button"
              onClick={clearAll}
              className={`font-sans text-[13px] font-semibold text-[#D23B3B] transition-opacity hover:underline ${
                hasFilters ? "opacity-100" : "opacity-90"
              }`}
            >
              Clear all filters
            </button>
          </div>
        </div>

        {/* Info Banner */}
        <div className="mt-[22px] flex items-start gap-[11px] rounded-[8px] border border-[#CADCEA] bg-[#E0EAF2] px-4 py-[13px]">
          <img
            src="/images/optional-security/icon-info-banner.svg"
            alt=""
            width={16}
            height={16}
            className="mt-[2px] h-4 w-4 shrink-0"
          />
          <p className="font-sans text-[13px] font-normal leading-[20.15px] text-[#2A526E]">
            These extensions reflect Zoiko Shield&apos;s documented
            pricing-driver model (capabilities, integrations, retention/data,
            deployment, assurance and services). They are orientation, not a
            published price list — amounts and customer-specific inclusion are
            resolved by your Order Form and account authority.
          </p>
        </div>

        {/* Extension Cards Grid */}
        {filteredExtensions.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 pt-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredExtensions.map((item) => {
              const eligibility = getEffectiveEligibility(item, selectedPlan);
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-[12px] border border-[#E2DED3] bg-white px-[18px] pb-4 pt-[18px]"
                >
                  <div>
                    <div className="pb-[7px]">
                      <span className="inline-flex items-center rounded-[20px] bg-[#E7E9EB] px-2 py-[3px] font-sans text-[10px] font-bold uppercase leading-[15.5px] tracking-[0.05em] text-[#123C4C]">
                        {item.categoryBadge}
                      </span>
                    </div>

                    <h3 className="pb-[7px] font-sans text-[15.5px] font-extrabold leading-[19.38px] tracking-[-0.02em] text-[#1B1B18]">
                      {item.title}
                    </h3>

                    <p className="pb-3 font-sans text-[13px] font-normal leading-[20.15px] text-[#4C4A44]">
                      {item.description}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-[6px] pb-[11px]">
                      <EligibilityPill status={eligibility} />
                      <span className="inline-flex items-center rounded-[20px] bg-[#E7E9EB] px-[9px] py-[3px] font-sans text-[11.5px] font-semibold leading-[13.8px] text-[#5C6670]">
                        {item.commercialState}
                      </span>
                    </div>

                    <div className="pb-3">
                      <div className="flex items-start gap-[7px] rounded-[8px] bg-[#F4EAD0] px-[11px] py-2">
                        <img
                          src="/images/optional-security/icon-prereq-note.svg"
                          alt=""
                          width={13}
                          height={13}
                          className="mt-[2px] h-[13px] w-[13px] shrink-0"
                        />
                        <span className="font-sans text-[12px] font-normal leading-[18.6px] text-[#B07D16]">
                          {item.prerequisiteNote}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#E2DED3] pt-3">
                      <button
                        type="button"
                        onClick={() => onInspectCompatibility(item.id)}
                        className="font-sans text-[12px] font-normal leading-[18.6px] text-[#75726A] transition-colors hover:text-[#123C4C]"
                      >
                        Compatibility
                      </button>

                      <button
                        type="button"
                        onClick={() => setDetailItem(item)}
                        className="inline-flex items-center gap-1 font-sans text-[12.5px] font-semibold text-[#D23B3B] transition-colors hover:text-[#B83030]"
                      >
                        <span>View details</span>
                        <img
                          src="/images/optional-security/icon-arrow-right.svg"
                          alt=""
                          width={11}
                          height={11}
                          className="h-[11px] w-[11px]"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-5 rounded-[12px] border border-[#E2DED3] bg-white p-8 text-center">
            <h3 className="font-sans text-[16px] font-extrabold text-[#1B1B18]">
              No matching approved catalog record
            </h3>
            <p className="mx-auto mt-2 max-w-[560px] font-sans text-[13.5px] leading-[21px] text-[#4C4A44]">
              Where no approved public catalog record matches your filters, we
              route directly to discovery rather than showing placeholder
              merchandise.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={clearAll}
                className="rounded-[7px] border border-[#D6D1C4] px-4 py-2 font-sans text-[13px] font-semibold text-[#1B1B18] hover:bg-[#F5F4EF]"
              >
                Reset filters
              </button>
              <Link
                href="/contact"
                className="rounded-[7px] bg-[#D23B3B] px-4 py-2 font-sans text-[13px] font-semibold text-white hover:bg-[#B83030]"
              >
                Route to architecture discovery
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Approved Catalog Record Detail Modal */}
      {detailItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A2029]/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="extension-detail-title"
          onClick={() => setDetailItem(null)}
        >
          <div
            className="w-full max-w-[620px] rounded-[14px] border border-[#E2DED3] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-[20px] bg-[#E7E9EB] px-2.5 py-0.5 font-sans text-[10px] font-bold uppercase tracking-[0.05em] text-[#123C4C]">
                    {detailItem.categoryBadge}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[#75726A]">
                    {detailItem.id}
                  </span>
                </div>
                <h3
                  id="extension-detail-title"
                  className="pt-2 font-sans text-[20px] font-extrabold tracking-[-0.02em] text-[#1B1B18]"
                >
                  {detailItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDetailItem(null)}
                aria-label="Close details"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D6D1C4] text-[15px] font-semibold text-[#4C4A44] hover:bg-[#F5F4EF]"
              >
                ×
              </button>
            </div>

            <p className="pt-2 font-sans text-[14px] leading-[21.7px] text-[#4C4A44]">
              {detailItem.description}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <EligibilityPill
                status={getEffectiveEligibility(detailItem, selectedPlan)}
              />
              <span className="inline-flex items-center rounded-[20px] bg-[#E7E9EB] px-[9px] py-[3px] font-sans text-[11.5px] font-semibold text-[#5C6670]">
                {detailItem.commercialState}
              </span>
            </div>

            <div className="mt-5 space-y-2.5 rounded-[10px] border border-[#E2DED3] bg-[#F5F4EF] p-4">
              <div className="font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-[#123C4C]">
                Disclosed Permissions & Data Impact
              </div>
              <div className="grid grid-cols-1 gap-2 text-[12.5px] leading-[19px]">
                <div>
                  <span className="font-semibold text-[#1B1B18]">
                    Source permissions:{" "}
                  </span>
                  <span className="text-[#4C4A44]">
                    {detailItem.dataImpactSummary.permissions}
                  </span>
                </div>
                <div>
                  <span className="font-semibold text-[#1B1B18]">
                    Data categories:{" "}
                  </span>
                  <span className="text-[#4C4A44]">
                    {detailItem.dataImpactSummary.dataCategories}
                  </span>
                </div>
                <div>
                  <span className="font-semibold text-[#1B1B18]">
                    Retention / archive:{" "}
                  </span>
                  <span className="text-[#4C4A44]">
                    {detailItem.dataImpactSummary.retention}
                  </span>
                </div>
                <div>
                  <span className="font-semibold text-[#1B1B18]">
                    Action authority:{" "}
                  </span>
                  <span className="text-[#4C4A44]">
                    {detailItem.dataImpactSummary.actionAuthority}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-end gap-3 border-t border-[#E2DED3] pt-4">
              <button
                type="button"
                onClick={() => {
                  const id = detailItem.id;
                  setDetailItem(null);
                  onInspectCompatibility(id);
                }}
                className="rounded-[7px] border border-[#D6D1C4] px-4 py-2 font-sans text-[13px] font-semibold text-[#1B1B18] hover:bg-[#F5F4EF]"
              >
                Check Compatibility
              </button>
              <Link
                href="/contact"
                className="rounded-[7px] bg-[#D23B3B] px-4 py-2 font-sans text-[13px] font-semibold text-white hover:bg-[#B83030]"
              >
                Request Pricing / Scope
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
