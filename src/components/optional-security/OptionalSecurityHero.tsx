import React from "react";
import Link from "next/link";
import SectionEyebrow from "./SectionEyebrow";

export default function OptionalSecurityHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#F0EDE6] pt-[54px] pb-[58px] lg:pt-[70px] lg:pb-[58px]">
      {/* Decorative blur glow from Figma */}
      <div
        className="pointer-events-none absolute left-[528px] top-[-21px] h-[560px] w-[1230px] max-w-none opacity-[0.66]"
        aria-hidden="true"
      >
        <img
          src="/images/optional-security/hero-blur-glow.svg"
          alt=""
          className="h-full w-full object-contain"
          loading="eager"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1240px] px-5 sm:px-7">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[593px_1fr] lg:gap-[54px]">
          {/* Left Column */}
          <div className="flex flex-col items-start">
            <SectionEyebrow text="Optional Extensions" />

            <h1 className="pt-5 font-sans text-[34px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#1B1B18] sm:text-[44px] lg:text-[50px] lg:leading-[56px]">
              Extend your security program without hiding the dependencies.
            </h1>

            <p className="max-w-[580px] pt-[18px] font-sans text-[16px] font-normal leading-[26.35px] text-[#4C4A44] sm:text-[17px]">
              Explore approved optional extensions by outcome, plan eligibility,
              prerequisite, data impact, deployment requirement and commercial
              state. Eligibility, cost basis and activation impact are visible
              before you request anything.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-[26px]">
              <a
                href="#addon-finder"
                className="inline-flex items-center justify-center rounded-[7px] border border-transparent bg-[#D23B3B] px-5 py-3 font-sans text-[14.5px] font-semibold leading-[22.48px] text-white transition-colors hover:bg-[#B83030]"
              >
                Explore Add-ons
              </a>
              <Link
                href="/compare-starting-paths"
                className="inline-flex items-center justify-center rounded-[7px] border border-[#D6D1C4] bg-transparent px-5 py-3 font-sans text-[14.5px] font-semibold leading-[22.48px] text-[#1B1B18] transition-colors hover:bg-[#E7E3D9]"
              >
                Compare Plans
              </Link>
              <Link
                href="/how-pricing-works"
                className="inline-flex items-center border-b border-[#D6D1C4] pb-[1px] font-sans text-[14px] font-medium leading-[21.7px] text-[#4C4A44] transition-colors hover:border-[#1B1B18] hover:text-[#1B1B18]"
              >
                Estimate Your Cost
              </Link>
            </div>

            <div className="flex items-start gap-2 pt-[22px]">
              <span className="mt-[2px] shrink-0">
                <img
                  src="/images/optional-security/icon-shield-check.svg"
                  alt=""
                  width={15}
                  height={15}
                  className="h-[15px] w-[15px]"
                />
              </span>
              <p className="max-w-[517px] font-sans text-[13px] font-normal leading-[20.15px] text-[#75726A]">
                No add-on appears unless its public catalog record is current
                and approved — no invented merchandise, no fake savings, no
                hidden prerequisite cost.
              </p>
            </div>
          </div>

          {/* Right Column: Hero Image */}
          <div className="flex w-full items-center justify-center lg:justify-end">
            <div className="w-full overflow-hidden rounded-[16px] bg-[#DFE7EA] shadow-[0_8px_28px_rgba(18,36,38,0.06),0_1px_2px_rgba(18,36,38,0.05)] lg:h-[456.23px]">
              <img
                src="/images/optional-security/hero-extensions-visual.webp"
                alt="Procurement and platform teams reviewing optional extension eligibility and commercial impact"
                width={1100}
                height={880}
                className="h-full w-full object-cover"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
