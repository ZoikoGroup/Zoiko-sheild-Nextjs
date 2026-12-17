import React from "react";
import SectionEyebrow from "./SectionEyebrow";
import { EXISTING_CUSTOMER_COLUMNS } from "./data";

export default function ExistingCustomersSection() {
  return (
    <section id="existing-customers" className="w-full bg-[#123C4C] py-[58px]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-7">
        <SectionEyebrow text="Existing Customers" variant="dark" />

        <h2 className="pt-[14px] font-sans text-[28px] font-extrabold leading-[1.15] tracking-[-0.02em] text-white sm:text-[34px] lg:text-[38px] lg:leading-[42.56px]">
          Expand, reduce or exit — through your account team
        </h2>

        <p className="max-w-[760px] pt-[6px] font-sans text-[16px] font-normal leading-[24.8px] text-[#B7CCD3]">
          Already a customer? You&apos;re routed to a contract-aware account
          process, not a new-logo form. Your existing contract is never exposed
          to an anonymous page, and nothing here mutates your account.
        </p>

        <div className="grid grid-cols-1 gap-4 pt-[26px] md:grid-cols-3">
          {EXISTING_CUSTOMER_COLUMNS.map((col) => (
            <div
              key={col.title}
              className="rounded-[12px] border border-[#2A4E5C] bg-white/[0.04] p-5"
            >
              <div className="flex items-center gap-[9px]">
                <div className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[8px] bg-white/10">
                  <img
                    src={col.iconPath}
                    alt=""
                    width={16}
                    height={16}
                    className="h-4 w-4"
                  />
                </div>
                <h3 className="font-sans text-[16px] font-extrabold leading-[17.92px] tracking-[-0.02em] text-white">
                  {col.title}
                </h3>
              </div>

              <ol className="space-y-2 pt-3">
                {col.steps.map((step, index) => (
                  <li key={step} className="flex items-center gap-[9px]">
                    <span className="flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-full bg-white/[0.12] font-sans text-[11px] font-bold text-white">
                      {index + 1}
                    </span>
                    <span className="font-sans text-[12.5px] font-normal leading-[19.38px] text-[#C7DBE1]">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>

        <div className="mt-[22px] flex items-start gap-[9px] rounded-[8px] border border-[#2A4E5C] bg-white/[0.04] px-[15px] py-3 sm:items-center">
          <img
            src="/images/enterprise-custom/icon-customer-notice.svg"
            alt=""
            width={15}
            height={15}
            className="mt-[2px] h-[15px] w-[15px] shrink-0 sm:mt-0"
          />
          <p className="font-sans text-[13px] font-normal leading-[20.15px] text-[#9FC0CB]">
            No coercive renewal banners, no price claims, and no self-service
            disruptive migration. Incidents and vulnerability disclosure go
            through Support — never a sales form.
          </p>
        </div>
      </div>
    </section>
  );
}
