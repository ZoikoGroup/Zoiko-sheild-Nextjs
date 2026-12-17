import React from "react";
import SectionEyebrow from "./SectionEyebrow";
import { PERMISSION_DISCLOSURE_ITEMS } from "./data";

export default function PermissionsImpactSection() {
  return (
    <section className="w-full bg-[#F5F4EF] py-[60px]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-7">
        <SectionEyebrow text="Permissions & Data Impact" />

        <h2 className="pt-[14px] font-sans text-[28px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#1B1B18] sm:text-[34px] lg:text-[38px] lg:leading-[42.56px]">
          Nothing broadens your access silently
        </h2>

        <p className="max-w-[790px] pt-[6px] font-sans text-[16px] font-normal leading-[24.8px] text-[#4C4A44]">
          No activation flow may quietly expand from read-only to write or
          action permissions. Every material change is disclosed before you
          request or activate.
        </p>

        {/* Disclosed Before Activation Card */}
        <div className="mt-[26px] rounded-[8px] border border-[#D23B3B] border-l-[4px] bg-[#FBF2EF] px-[22px] py-5">
          <div className="flex items-center gap-[9px]">
            <img
              src="/images/optional-security/icon-permissions-alert.svg"
              alt=""
              width={18}
              height={18}
              className="h-[18px] w-[18px] shrink-0"
            />
            <h3 className="font-sans text-[15px] font-bold leading-[23.25px] text-[#B83030]">
              What an extension may change — disclosed before activation
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-x-7 gap-y-[10px] pt-3 md:grid-cols-2">
            {PERMISSION_DISCLOSURE_ITEMS.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-1 border-t border-[#EEDDD7] py-[7px] sm:flex-row sm:gap-[9px]"
              >
                <div className="w-[150px] shrink-0 font-sans text-[13px] font-semibold leading-[20.15px] text-[#1B1B18]">
                  {item.label}
                </div>
                <div className="font-sans text-[13px] font-normal leading-[20.15px] text-[#4C4A44]">
                  {item.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
