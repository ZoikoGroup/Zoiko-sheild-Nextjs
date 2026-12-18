"use client";

import React from "react";
import {
  BuilderCard,
  NumberUnitInput,
  SelectInput,
  ToggleSwitch,
} from "./BuilderSharedControls";
import {
  CAPABILITY_DEFINITIONS,
  SERVICE_DEFINITIONS,
  type CalculatorState,
  type CurrencyCode,
} from "./data";

interface BuilderCardsTopProps {
  state: CalculatorState;
  onChange: React.Dispatch<React.SetStateAction<CalculatorState>>;
}

function BadgePill({
  label,
}: {
  label: "Core" | "Add-on" | "Preview" | "Quote required" | "One-time";
}) {
  const styles: Record<typeof label, string> = {
    Core: "bg-[#EAF3EE] text-[#2F7D5B]",
    "Add-on": "bg-[#E9F0F6] text-[#2F6690]",
    "One-time": "bg-[#E9F0F6] text-[#2F6690]",
    Preview: "bg-[#F0EBF5] text-[#6B4E8F]",
    "Quote required": "bg-[#F8F1DF] text-[#7A5600]",
  };

  return (
    <span
      className={`inline-flex items-center rounded-[5px] px-[7px] py-[2px] font-sans text-[10px] font-bold uppercase leading-[12px] tracking-[0.03em] ${styles[label]}`}
    >
      {label}
    </span>
  );
}

export default function BuilderCardsTop({
  state,
  onChange,
}: BuilderCardsTopProps) {
  return (
    <div className="space-y-5">
      {/* 1. Context resolver */}
      <BuilderCard
        stepNumber={1}
        title="Context resolver"
        subtitle="Section 03 · market, currency and buyer context"
      >
        <div className="grid grid-cols-1 gap-x-4 gap-y-[14px] sm:grid-cols-3">
          <SelectInput
            id="cost-market"
            label="Country / market"
            caption="Market is explicit — language never sets jurisdiction."
            value={state.market}
            options={[
              "Select a market…",
              "United States",
              "United Kingdom",
              "European Union",
              "Canada",
              "Australia",
              "Global / Multi-region",
            ]}
            onChange={(market) => onChange((prev) => ({ ...prev, market }))}
          />

          <SelectInput
            id="cost-currency"
            label="Display currency"
            suffixHint="· presentation only"
            value={state.currency}
            options={[
              "USD — $",
              "GBP — £",
              "EUR — €",
              "CAD — C$",
              "AUD — A$",
            ]}
            onChange={(val) =>
              onChange((prev) => ({
                ...prev,
                currency: val as CurrencyCode,
              }))
            }
          />

          <SelectInput
            id="cost-buyer"
            label="Buyer category"
            value={state.buyerCategory}
            options={[
              "Growth / Startup",
              "Mid-Market",
              "Enterprise",
              "Regulated / Public Sector",
            ]}
            onChange={(buyerCategory) =>
              onChange((prev) => ({ ...prev, buyerCategory }))
            }
          />

          <SelectInput
            id="cost-customer-status"
            label="Customer status"
            value={state.customerStatus}
            options={["New customer", "Existing customer"]}
            onChange={(customerStatus) =>
              onChange((prev) => ({ ...prev, customerStatus }))
            }
          />

          <SelectInput
            id="cost-operating-model"
            label="Operating model"
            value={state.operatingModel}
            options={[
              "Platform (self-run)",
              "Co-managed",
              "Managed Defense / Assurance",
            ]}
            onChange={(operatingModel) =>
              onChange((prev) => ({ ...prev, operatingModel }))
            }
          />

          <SelectInput
            id="cost-procurement"
            label="Procurement type"
            value={state.procurementType}
            options={[
              "Standard / direct",
              "Enterprise agreement / MSA",
              "Partner / MSP",
            ]}
            onChange={(procurementType) =>
              onChange((prev) => ({ ...prev, procurementType }))
            }
          />
        </div>

        <div className="mt-4 flex items-start gap-[11px] rounded-[9px] border border-[#ECD9A8] bg-[#F8F1DF] px-4 py-[13px]">
          <img
            src="/images/cybersecurity-costs/icon-market-notice.svg"
            alt=""
            width={15}
            height={15}
            className="mt-[2px] h-[15px] w-[15px] shrink-0"
          />
          <p className="font-sans text-[12.5px] font-normal leading-[19.38px] text-[#6E4E0D]">
            {state.market === "Select a market…" ? (
              <>
                Select a market before any pricing.{" "}
                <strong className="font-bold">
                  Language does not set your market.
                </strong>
              </>
            ) : (
              <>
                Market set to{" "}
                <strong className="font-bold">{state.market}</strong> (
                {state.currency} presentation).{" "}
                <strong className="font-bold">
                  Language never overrides contracting jurisdiction.
                </strong>
              </>
            )}
          </p>
        </div>
      </BuilderCard>

      {/* 2. Guided scope builder */}
      <BuilderCard
        stepNumber={2}
        title="Guided scope builder"
        subtitle="Section 04 · the quantities that drive cost"
      >
        <div className="grid grid-cols-1 gap-x-4 gap-y-[14px] sm:grid-cols-3">
          <SelectInput
            id="cost-org-size"
            label="Organization size band"
            value={state.orgSizeBand}
            options={[
              "1–250 staff",
              "250–2,500 staff",
              "2,500–10,000 staff",
              "10,000+ staff",
            ]}
            onChange={(orgSizeBand) =>
              onChange((prev) => ({ ...prev, orgSizeBand }))
            }
          />

          <NumberUnitInput
            id="cost-seats"
            label="Seats / operators"
            value={state.seats}
            unitSuffix="seats"
            min={1}
            onChange={(seats) => onChange((prev) => ({ ...prev, seats }))}
          />

          <NumberUnitInput
            id="cost-endpoints"
            label="Assets / endpoints"
            value={state.endpoints}
            unitSuffix="units"
            min={0}
            onChange={(endpoints) =>
              onChange((prev) => ({ ...prev, endpoints }))
            }
          />

          <NumberUnitInput
            id="cost-sources"
            label="Data sources"
            value={state.dataSources}
            unitSuffix="sources"
            min={0}
            onChange={(dataSources) =>
              onChange((prev) => ({ ...prev, dataSources }))
            }
          />

          <NumberUnitInput
            id="cost-sites"
            label="Sites / regions"
            value={state.sites}
            unitSuffix="sites"
            min={1}
            onChange={(sites) => onChange((prev) => ({ ...prev, sites }))}
          />

          <NumberUnitInput
            id="cost-growth"
            label="Forecast annual growth"
            value={state.annualGrowthPct}
            unitSuffix="%"
            min={0}
            max={500}
            onChange={(annualGrowthPct) =>
              onChange((prev) => ({ ...prev, annualGrowthPct }))
            }
          />

          <SelectInput
            id="cost-start"
            label="Planned start"
            value={state.plannedStart}
            options={[
              "Immediate (< 1 month)",
              "1–3 months",
              "3–6 months",
              "6+ months",
            ]}
            onChange={(plannedStart) =>
              onChange((prev) => ({ ...prev, plannedStart }))
            }
          />
        </div>
      </BuilderCard>

      {/* 3. Capability selection */}
      <BuilderCard
        stepNumber={3}
        title="Capability selection"
        subtitle="Section 05 · registry-backed capabilities and entitlements"
      >
        <div className="space-y-3">
          {CAPABILITY_DEFINITIONS.map((cap) => {
            const checked = state.capabilities[cap.key];
            return (
              <label
                key={cap.key}
                className={`flex cursor-pointer items-start gap-3 rounded-[9px] border px-[14px] py-3 transition-colors ${
                  checked
                    ? "border-[#123C4C] bg-[#FCFBF8]"
                    : "border-[#E2DDD3] bg-white hover:border-[#C9C4B8]"
                }`}
              >
                <span className="relative mt-[3px] flex h-[15px] w-[15px] shrink-0 items-center justify-center">
                  <input
                    type="checkbox"
                    checked={checked}
                    disabled={cap.locked}
                    onChange={(e) => {
                      const nextVal = e.target.checked;
                      onChange((prev) => ({
                        ...prev,
                        capabilities: {
                          ...prev.capabilities,
                          [cap.key]: nextVal,
                        },
                      }));
                    }}
                    className="peer sr-only"
                  />
                  <span
                    className={`flex h-[15px] w-[15px] items-center justify-center rounded-[2px] border ${
                      checked
                        ? cap.locked
                          ? "border-[#96A6B6] bg-[#96A6B6]"
                          : "border-[#0075FF] bg-[#0075FF]"
                        : "border-[#767676] bg-white"
                    }`}
                  >
                    {checked && (
                      <img
                        src="/images/cybersecurity-costs/icon-checkbox-check.svg"
                        alt=""
                        width={11}
                        height={11}
                        className="h-[11px] w-[11px]"
                      />
                    )}
                  </span>
                </span>

                <div
                  className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[8px] ${cap.iconBg}`}
                >
                  <img
                    src={cap.iconPath}
                    alt=""
                    width={17}
                    height={17}
                    className="h-[17px] w-[17px]"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-sans text-[14.5px] font-bold leading-[17.4px] tracking-[-0.015em] text-[#1B1B18]">
                      {cap.title}
                    </span>
                    <BadgePill label={cap.badge} />
                  </div>

                  <p className="pt-[3px] font-sans text-[12px] font-normal leading-[18.6px] text-[#5C6670]">
                    {cap.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-[5px] font-sans text-[11px] font-normal text-[#5C6670]">
                    <span>{cap.prerequisite}</span>
                    <span>{cap.billing}</span>
                  </div>
                </div>
              </label>
            );
          })}
        </div>
      </BuilderCard>

      {/* 4. Integrations & deployment */}
      <BuilderCard
        stepNumber={4}
        title="Integrations & deployment"
        subtitle="Section 06 · connectors, residency and deployment pattern"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <NumberUnitInput
            id="cost-connectors"
            label="Standard connectors needed"
            value={state.standardConnectors}
            unitSuffix="connectors"
            helper="Pre-built, from the approved catalog."
            min={0}
            onChange={(standardConnectors) =>
              onChange((prev) => ({ ...prev, standardConnectors }))
            }
          />

          <SelectInput
            id="cost-deployment"
            label="Deployment pattern"
            value={state.deploymentPattern}
            options={[
              "SaaS (multi-tenant)",
              "Dedicated single-tenant",
              "Isolated / Private Cloud",
            ]}
            onChange={(deploymentPattern) =>
              onChange((prev) => ({ ...prev, deploymentPattern }))
            }
          />
        </div>

        <div className="flex flex-col gap-[11px] pt-[14px]">
          <ToggleSwitch
            id="toggle-custom-integrations"
            checked={state.customIntegrations}
            label="Custom / non-standard integrations required"
            onChange={(customIntegrations) =>
              onChange((prev) => ({ ...prev, customIntegrations }))
            }
          />
          <ToggleSwitch
            id="toggle-data-residency"
            checked={state.dataResidency}
            label="Data residency / sovereignty requirement"
            onChange={(dataResidency) =>
              onChange((prev) => ({ ...prev, dataResidency }))
            }
          />
          <ToggleSwitch
            id="toggle-security-review"
            checked={state.formalSecurityReview}
            label="Formal security / regulatory review needed"
            onChange={(formalSecurityReview) =>
              onChange((prev) => ({ ...prev, formalSecurityReview }))
            }
          />
        </div>
      </BuilderCard>

      {/* 5. Services & support */}
      <BuilderCard
        stepNumber={5}
        title="Services & support"
        subtitle="Section 07 · one-time and recurring services, shown only where approved"
      >
        <div className="space-y-3">
          {SERVICE_DEFINITIONS.map((svc) => {
            const checked = state.services[svc.key];
            return (
              <label
                key={svc.key}
                className={`flex cursor-pointer items-start gap-3 rounded-[9px] border px-[14px] py-3 transition-colors ${
                  checked
                    ? "border-[#123C4C] bg-[#FCFBF8]"
                    : "border-[#E2DDD3] bg-white hover:border-[#C9C4B8]"
                }`}
              >
                <span className="relative mt-[3px] flex h-[15px] w-[15px] shrink-0 items-center justify-center">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => {
                      const nextVal = e.target.checked;
                      onChange((prev) => ({
                        ...prev,
                        services: {
                          ...prev.services,
                          [svc.key]: nextVal,
                        },
                      }));
                    }}
                    className="peer sr-only"
                  />
                  <span
                    className={`flex h-[15px] w-[15px] items-center justify-center rounded-[2px] border ${
                      checked
                        ? "border-[#0075FF] bg-[#0075FF]"
                        : "border-[#767676] bg-white"
                    }`}
                  >
                    {checked && (
                      <img
                        src="/images/cybersecurity-costs/icon-checkbox-check.svg"
                        alt=""
                        width={11}
                        height={11}
                        className="h-[11px] w-[11px]"
                      />
                    )}
                  </span>
                </span>

                <div
                  className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[8px] ${svc.iconBg}`}
                >
                  <img
                    src={svc.iconPath}
                    alt=""
                    width={16}
                    height={16}
                    className="h-4 w-4"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-sans text-[14.5px] font-bold leading-[17.4px] tracking-[-0.015em] text-[#1B1B18]">
                      {svc.title}
                    </span>
                    <BadgePill label={svc.badge} />
                  </div>
                  <p className="pt-[3px] font-sans text-[12px] font-normal leading-[18.6px] text-[#5C6670]">
                    {svc.description}
                  </p>
                </div>
              </label>
            );
          })}
        </div>

        <div className="mt-3 max-w-[300px]">
          <SelectInput
            id="cost-support-tier"
            label="Support tier"
            value={state.supportTier}
            options={[
              "Standard support (included)",
              "Priority 24/7 support (quote required)",
              "Dedicated TAM & SLA (quote required)",
            ]}
            onChange={(supportTier) =>
              onChange((prev) => ({ ...prev, supportTier }))
            }
          />
        </div>
      </BuilderCard>
    </div>
  );
}
