import React from "react";
import SectionEyebrow from "./SectionEyebrow";
import {
  CUSTOMER_REQUIREMENTS_ITEMS,
  QUALIFIED_REVIEW_ITEMS,
} from "./data";

export default function ArchitectureAuthoritySection() {
  return (
    <section className="w-full bg-[#F0EDE6] py-[58px]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-7">
        <SectionEyebrow text="Architecture & Authority" />

        <h2 className="pt-[14px] font-sans text-[28px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#1B1B18] sm:text-[34px] lg:text-[38px] lg:leading-[42.56px]">
          A conceptual responsibility boundary — not a product diagram
        </h2>

        <p className="max-w-[760px] pt-[6px] font-sans text-[16px] font-normal leading-[24.8px] text-[#4C4A44]">
          Requirements flow into a qualified human review. Approved scope
          becomes a future agreement — subject to the Feature, Integration,
          Market and Contract registries. Nothing is connected or processed from
          this public page.
        </p>

        <div className="mt-7 rounded-[12px] border border-[#E2DED3] bg-white p-5 shadow-[0_8px_28px_rgba(18,36,38,0.06),0_1px_2px_rgba(18,36,38,0.05)] sm:p-7">
          {/* 2-Column Requirements vs Qualified Review */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Column 1 */}
            <div>
              <div className="font-sans text-[11px] font-bold uppercase leading-[17.05px] tracking-[0.07em] text-[#75726A]">
                Customer / prospect requirements
              </div>
              <div className="space-y-2.5 pt-3">
                {CUSTOMER_REQUIREMENTS_ITEMS.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-[8px] border border-[#E2DED3] bg-[#F5F4EF] px-4 py-[14px]"
                  >
                    <div className="font-sans text-[13.5px] font-semibold leading-[20.92px] text-[#1B1B18]">
                      {item.title}
                    </div>
                    <div className="pt-[2px] font-sans text-[12px] font-normal leading-[18.6px] text-[#75726A]">
                      {item.subtitle}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Column 2 */}
            <div>
              <div className="font-sans text-[11px] font-bold uppercase leading-[17.05px] tracking-[0.07em] text-[#75726A]">
                Qualified review
              </div>
              <div className="space-y-2.5 pt-3">
                {QUALIFIED_REVIEW_ITEMS.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-[8px] border border-[#E2DED3] bg-[#F5F4EF] px-4 py-[14px]"
                  >
                    <div className="font-sans text-[13.5px] font-semibold leading-[20.92px] text-[#1B1B18]">
                      {item.title}
                    </div>
                    <div className="pt-[2px] font-sans text-[12px] font-normal leading-[18.6px] text-[#75726A]">
                      {item.subtitle}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Center Dark Review Boundary Banner */}
          <div className="mt-5 flex items-center justify-center gap-[9px] rounded-[8px] bg-[#123C4C] px-[18px] py-[14px] text-center">
            <img
              src="/images/enterprise-custom/icon-review-boundary.svg"
              alt=""
              width={16}
              height={16}
              className="h-4 w-4 shrink-0"
            />
            <span className="font-sans text-[13.5px] font-semibold leading-[20.92px] text-[#EAF1F3]">
              Review boundary — validated scope only; no connection or
              processing from this public page
            </span>
          </div>

          {/* Bottom 2 Owner Cards */}
          <div className="grid grid-cols-1 gap-[14px] pt-5 md:grid-cols-2">
            <div className="rounded-[8px] border border-[#E2DED3] px-4 py-[14px]">
              <div className="font-sans text-[11px] font-bold uppercase leading-[17.05px] tracking-[0.05em] text-[#D23B3B]">
                Customer decision owner
              </div>
              <p className="pt-[5px] font-sans text-[12.5px] font-normal leading-[19.38px] text-[#4C4A44]">
                Approves authority and contract changes through an authorized
                procedure — never through a general inquiry form.
              </p>
            </div>

            <div className="rounded-[8px] border border-[#E2DED3] px-4 py-[14px]">
              <div className="font-sans text-[11px] font-bold uppercase leading-[17.05px] tracking-[0.05em] text-[#D23B3B]">
                Zoiko accountable review owner
              </div>
              <p className="pt-[5px] font-sans text-[12.5px] font-normal leading-[19.38px] text-[#4C4A44]">
                Evaluates requested constraints and documents dependencies.
                Execution is authorized only after agreement, permissions,
                validation and operational readiness.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
