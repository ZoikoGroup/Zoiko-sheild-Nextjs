import React from "react";
import SectionEyebrow from "./SectionEyebrow";
import {
  DECISION_RIGHTS_ROWS,
  PRIVACY_GUARDRAIL_ITEMS,
} from "./data";

export default function DecisionRightsSection() {
  return (
    <section className="w-full bg-[#F5F4EF] py-[58px]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-7">
        <SectionEyebrow text="Decision Rights, AI & Permissions" />

        <h2 className="pt-[14px] font-sans text-[28px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#1B1B18] sm:text-[34px] lg:text-[38px] lg:leading-[42.56px]">
          What each actor can — and cannot — do
        </h2>

        <p className="max-w-[760px] pt-[6px] font-sans text-[16px] font-normal leading-[24.8px] text-[#4C4A44]">
          Response and evaluation authority are shown separately from service
          scope and commercial acceptance. Opening this page grants no
          permissions, and an AI recommendation is never a human authorization.
        </p>

        {/* Actor Permissions Table */}
        <div className="mt-[26px] overflow-x-auto rounded-[12px] border border-[#E2DED3] bg-white">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr>
                <th className="w-[22%] border-b border-[#E2DED3] bg-[#123C4C] px-[18px] py-[13px] font-sans text-[12.5px] font-bold leading-[19.38px] text-white">
                  Actor / control
                </th>
                <th className="w-[39%] border-b border-[#E2DED3] bg-[#F5F4EF] px-[18px] py-[13px] font-sans text-[12.5px] font-bold leading-[19.38px] text-[#1B1B18]">
                  Can do
                </th>
                <th className="w-[39%] border-b border-[#E2DED3] bg-[#F5F4EF] px-[18px] py-[13px] font-sans text-[12.5px] font-bold leading-[19.38px] text-[#1B1B18]">
                  Cannot infer or do
                </th>
              </tr>
            </thead>
            <tbody>
              {DECISION_RIGHTS_ROWS.map((row) => (
                <tr key={row.actor} className="border-t border-[#E2DED3]">
                  <td className="px-[18px] py-[13px] font-sans text-[13px] font-semibold leading-[20.15px] text-[#1B1B18]">
                    {row.actor}
                  </td>
                  <td className="px-[18px] py-[13px] font-sans text-[13px] font-normal leading-[20.15px] text-[#2F7D5B]">
                    {row.canDo}
                  </td>
                  <td className="px-[18px] py-[13px] font-sans text-[13px] font-normal leading-[20.15px] text-[#B83030]">
                    {row.cannotDo}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Privacy & Evidence Handling Guardrail Box */}
        <div className="mt-[26px] rounded-[8px] border border-[#D23B3B] border-l-[4px] bg-[#FBF2EF] px-[22px] py-5">
          <div className="flex items-center gap-[9px]">
            <img
              src="/images/enterprise-custom/icon-privacy-alert.svg"
              alt=""
              width={18}
              height={18}
              className="h-[18px] w-[18px] shrink-0"
            />
            <h3 className="font-sans text-[15px] font-bold leading-[23.25px] text-[#B83030]">
              Privacy &amp; evidence handling — please don&apos;t send sensitive
              data here
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-x-7 gap-y-2.5 pt-3 md:grid-cols-2">
            {PRIVACY_GUARDRAIL_ITEMS.map((item) => (
              <div
                key={item.text}
                className="flex items-start gap-2 border-t border-[#EEDDD7] py-[7px]"
              >
                <img
                  src={item.iconPath}
                  alt=""
                  width={14}
                  height={14}
                  className="mt-[3px] h-[14px] w-[14px] shrink-0"
                />
                <span className="font-sans text-[13px] font-normal leading-[20.15px] text-[#4C4A44]">
                  {item.text}
                </span>
              </div>
            ))}
          </div>

          <p className="pt-3 font-sans text-[12.5px] font-normal leading-[19.38px] text-[#4C4A44]">
            Restricted proof is handled through an authorized, access-controlled
            Trust Center request — never cached on a marketing CDN. A requested
            region or retention is not an agreed processing location or policy.
          </p>
        </div>
      </div>
    </section>
  );
}
