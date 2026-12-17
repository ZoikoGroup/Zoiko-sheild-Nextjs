import React from "react";
import SectionEyebrow from "./SectionEyebrow";
import {
  BOUNDARY_TABLE_ROWS,
  COMBINATION_RULES_LIST,
  SERVICE_BOUNDARY_LIST,
} from "./data";

export default function CombinationBoundariesSection() {
  return (
    <section className="w-full bg-[#F5F4EF] py-[60px]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-7">
        <SectionEyebrow text="Combination & Boundaries" />

        <h2 className="pt-[14px] font-sans text-[28px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#1B1B18] sm:text-[34px] lg:text-[38px] lg:leading-[42.56px]">
          Overlaps, conflicts and the service line
        </h2>

        {/* 2 Rule Cards */}
        <div className="grid grid-cols-1 gap-5 pt-7 lg:grid-cols-2">
          {/* Card 1: Combination & Conflict Rules */}
          <div className="rounded-[12px] border border-[#E2DED3] bg-white p-[22px]">
            <div className="font-sans text-[11px] font-bold uppercase leading-[17.05px] tracking-[0.08em] text-[#D23B3B]">
              Combination &amp; Conflict Rules
            </div>
            <h3 className="pt-[10px] font-sans text-[16.5px] font-extrabold leading-[18.48px] tracking-[-0.02em] text-[#1B1B18]">
              No silent double-sell
            </h3>
            <p className="pt-2 font-sans text-[13.5px] font-normal leading-[20.92px] text-[#4C4A44]">
              Overlapping scope is explained, not sold twice. Stacking and
              superseding follow authoritative rules.
            </p>
            <ul className="space-y-[7px] pt-3">
              {COMBINATION_RULES_LIST.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span
                    className="mt-[7px] h-[6px] w-[6px] shrink-0 rounded-[3px] bg-[#D23B3B]"
                    aria-hidden="true"
                  />
                  <span className="font-sans text-[12.5px] font-normal leading-[19.38px] text-[#4C4A44]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card 2: Services / Deployment Boundary */}
          <div className="rounded-[12px] border border-[#E2DED3] bg-white p-[22px]">
            <div className="font-sans text-[11px] font-bold uppercase leading-[17.05px] tracking-[0.08em] text-[#D23B3B]">
              Services / Deployment Boundary
            </div>
            <h3 className="pt-[10px] font-sans text-[16.5px] font-extrabold leading-[18.48px] tracking-[-0.02em] text-[#1B1B18]">
              Software, service and custom stay separate
            </h3>
            <p className="pt-2 font-sans text-[13.5px] font-normal leading-[20.92px] text-[#4C4A44]">
              Onboarding, SLA tiers, deployment complexity, retention and custom
              integrations are distinct pricing drivers — kept distinct here.
            </p>
            <ul className="space-y-[7px] pt-3">
              {SERVICE_BOUNDARY_LIST.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span
                    className="mt-[7px] h-[6px] w-[6px] shrink-0 rounded-[3px] bg-[#D23B3B]"
                    aria-hidden="true"
                  />
                  <span className="font-sans text-[12.5px] font-normal leading-[19.38px] text-[#4C4A44]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="mt-[26px] overflow-x-auto rounded-[12px] border border-[#E2DED3] bg-white">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr>
                <th className="w-[35%] border-b border-[#E2DED3] bg-[#123C4C] px-[18px] py-[13px] font-sans text-[12.5px] font-bold leading-[19.38px] text-white">
                  Extension interest
                </th>
                <th className="w-[32%] border-b border-[#E2DED3] bg-[#F5F4EF] px-[18px] py-[13px] font-sans text-[12.5px] font-bold leading-[19.38px] text-[#1B1B18]">
                  Correct object type
                </th>
                <th className="w-[33%] border-b border-[#E2DED3] bg-[#F5F4EF] px-[18px] py-[13px] font-sans text-[12.5px] font-bold leading-[19.38px] text-[#1B1B18]">
                  Commercial treatment
                </th>
              </tr>
            </thead>
            <tbody>
              {BOUNDARY_TABLE_ROWS.map((row) => (
                <tr key={row.interest} className="border-t border-[#E2DED3]">
                  <td className="px-[18px] py-[13px] font-sans text-[13.5px] font-semibold leading-[20.92px] text-[#1B1B18]">
                    {row.interest}
                  </td>
                  <td className="px-[18px] py-[13px] font-sans text-[13.5px] font-normal leading-[20.92px] text-[#1B1B18]">
                    {row.objectType}
                  </td>
                  <td className="px-[18px] py-[13px] font-sans text-[13.5px] font-normal leading-[20.92px] text-[#1B1B18]">
                    {row.commercialTreatment}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
