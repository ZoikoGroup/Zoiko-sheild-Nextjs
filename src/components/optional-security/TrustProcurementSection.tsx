import React from "react";
import Link from "next/link";
import SectionEyebrow from "./SectionEyebrow";
import { TRUST_ROUTING_CARDS } from "./data";

export default function TrustProcurementSection() {
  return (
    <section className="w-full bg-[#F5F4EF] py-[60px]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-7">
        <SectionEyebrow text="Trust & Procurement" />

        <h2 className="pt-[14px] font-sans text-[28px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#1B1B18] sm:text-[34px] lg:text-[38px] lg:leading-[42.56px]">
          Every impact routes to its owning authority
        </h2>

        <p className="max-w-[790px] pt-[6px] font-sans text-[16px] font-normal leading-[24.8px] text-[#4C4A44]">
          An add-on never establishes a compliance outcome, and this page never
          reproduces a stronger claim than the owning source.
        </p>

        <div className="grid grid-cols-1 gap-[14px] pt-[26px] sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_ROUTING_CARDS.map((card) => (
            <div
              key={card.title}
              className="flex flex-col justify-between rounded-[8px] border border-[#E2DED3] bg-white px-[18px] py-4"
            >
              <div>
                <h3 className="font-sans text-[14px] font-bold leading-[21.7px] text-[#1B1B18]">
                  {card.title}
                </h3>
                <p className="pb-[10px] pt-[5px] font-sans text-[12px] font-normal leading-[18.6px] text-[#75726A]">
                  {card.description}
                </p>
              </div>

              <Link
                href={card.href}
                className="inline-flex items-center font-sans text-[12.5px] font-semibold leading-[19.38px] text-[#D23B3B] transition-colors hover:text-[#B83030]"
              >
                {card.linkLabel}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
