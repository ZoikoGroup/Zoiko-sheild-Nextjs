import React from "react";
import Link from "next/link";
import SectionEyebrow from "./SectionEyebrow";
import { PRICING_TOOLS } from "./data";

export default function PricingToolsSection() {
  return (
    <section className="w-full bg-[#F0EDE6] py-[60px]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-7">
        <SectionEyebrow text="Pricing Tools" />

        <h2 className="pt-[14px] font-sans text-[28px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#1B1B18] sm:text-[34px] lg:text-[38px] lg:leading-[42.56px]">
          Carry your selection into the financial tools
        </h2>

        <p className="max-w-[790px] pt-[6px] font-sans text-[16px] font-normal leading-[24.8px] text-[#4C4A44]">
          Financial tools keep base-plan cost, add-on cost, services and
          deployment separate — optional scope is never flattened into one
          unlabeled total.
        </p>

        <div className="grid grid-cols-1 gap-[18px] pt-7 md:grid-cols-3">
          {PRICING_TOOLS.map((tool) => (
            <div
              key={tool.title}
              className="flex flex-col justify-between rounded-[12px] border border-[#E2DED3] bg-white p-[22px]"
            >
              <div>
                <div className="flex h-[42px] w-[42px] items-center justify-center rounded-[10px] bg-[#F6E3E0]">
                  <img
                    src={tool.iconPath}
                    alt=""
                    width={22}
                    height={22}
                    className="h-[22px] w-[22px]"
                  />
                </div>

                <h3 className="pt-[14px] font-sans text-[16px] font-extrabold leading-[17.92px] tracking-[-0.02em] text-[#1B1B18]">
                  {tool.title}
                </h3>

                <p className="pt-[7px] font-sans text-[13px] font-normal leading-[20.15px] text-[#4C4A44]">
                  {tool.description}
                </p>
              </div>

              <div className="pt-[14px]">
                <Link
                  href={tool.href}
                  className="inline-flex items-center font-sans text-[13px] font-semibold leading-[20.15px] text-[#D23B3B] transition-colors hover:text-[#B83030]"
                >
                  {tool.linkLabel}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
