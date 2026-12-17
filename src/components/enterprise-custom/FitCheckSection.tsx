import React from "react";
import Link from "next/link";
import SectionEyebrow from "./SectionEyebrow";
import { FIT_CHECK_CARDS } from "./data";

export default function FitCheckSection() {
  return (
    <section className="w-full bg-[#F5F4EF] py-[58px]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-7">
        <SectionEyebrow text="Fit Check" />

        <h2 className="pt-[14px] font-sans text-[28px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#1B1B18] sm:text-[34px] lg:text-[38px] lg:leading-[42.56px]">
          Is custom scoping right for you?
        </h2>

        <p className="max-w-[760px] pt-[6px] font-sans text-[16px] font-normal leading-[24.8px] text-[#4C4A44]">
          Enterprise is for complex requirements — not a universal tier, and not
          a recommendation based on company size alone. If your needs are
          standard, a listed plan may fit better.
        </p>

        <div className="grid grid-cols-1 items-start gap-6 pt-7 lg:grid-cols-[676.66px_1fr]">
          {/* Left 2x2 Grid */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {FIT_CHECK_CARDS.map((card) => (
              <div
                key={card.title}
                className="rounded-[12px] border border-[#E2DED3] bg-white px-4 py-[15px]"
              >
                <div className="flex h-[34px] w-[34px] items-center justify-center rounded-[8px] bg-[#F6E3E0]">
                  <img
                    src={card.iconPath}
                    alt=""
                    width={18}
                    height={18}
                    className="h-[18px] w-[18px]"
                  />
                </div>
                <h3 className="pt-[10px] font-sans text-[14px] font-bold leading-[21.7px] text-[#1B1B18]">
                  {card.title}
                </h3>
                <p className="pt-1 font-sans text-[12.5px] font-normal leading-[19.38px] text-[#4C4A44]">
                  {card.description}
                </p>
              </div>
            ))}
          </div>

          {/* Right Standalone Card */}
          <div className="rounded-[12px] border border-[#E2DED3] bg-white p-[22px]">
            <h3 className="font-sans text-[17px] font-extrabold leading-[19.04px] tracking-[-0.02em] text-[#1B1B18]">
              Needs look standard?
            </h3>
            <p className="pt-2 pb-4 font-sans text-[13.5px] font-normal leading-[20.92px] text-[#4C4A44]">
              If you have a single environment and approved standard needs, a
              listed plan may be the faster path — custom scoping isn&apos;t
              required.
            </p>
            <Link
              href="/compare-starting-paths"
              className="inline-flex items-center justify-center rounded-[7px] border border-[#D6D1C4] bg-transparent px-5 py-3 font-sans text-[14.5px] font-semibold leading-[22.48px] text-[#1B1B18] transition-colors hover:bg-[#F5F4EF]"
            >
              Compare Plans →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
