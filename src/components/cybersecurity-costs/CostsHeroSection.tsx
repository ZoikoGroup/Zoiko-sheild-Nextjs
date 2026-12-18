import React from "react";
import Link from "next/link";

export default function CostsHeroSection() {
  return (
    <section
      className="w-full border-b border-[#E2DDD3] pb-10 pt-[46px]"
      style={{
        background:
          "linear-gradient(170deg, rgba(255, 255, 255, 1) 0%, rgba(245, 244, 239, 1) 100%)",
      }}
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[580px_1fr] lg:gap-[46px]">
          {/* Left Column */}
          <div className="flex flex-col items-start">
            <span className="font-sans text-[11.5px] font-bold uppercase leading-[17.83px] tracking-[0.14em] text-[#D23B3B]">
              Estimate Your Cost
            </span>

            <h1 className="pt-[14px] font-sans text-[32px] font-extrabold leading-[1.18] tracking-[-0.025em] text-[#1B1B18] sm:text-[39px] sm:leading-[46.8px]">
              Estimate the scope and cost of Zoiko Shield
            </h1>

            <p className="max-w-[442px] pt-[14px] font-sans text-[16.5px] font-normal leading-[27.13px] text-[#3A4249] sm:text-[17.5px]">
              Explore the choices that influence cost, see what requires a
              custom quote, and prepare a clearer purchasing conversation.
            </p>

            {/* Amber Disclaimer Pill */}
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#ECD9A8] bg-[#F8F1DF] px-[13px] py-[7px]">
              <img
                src="/images/cybersecurity-costs/icon-pill-disclaimer.svg"
                alt=""
                width={14}
                height={14}
                className="h-[14px] w-[14px] shrink-0"
              />
              <span className="font-sans text-[12.5px] font-semibold leading-[19.38px] text-[#6E4E0D]">
                Illustrative estimate only. Pricing, availability and contract
                terms require confirmation.
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-[22px]">
              <a
                href="#estimate-builder"
                className="inline-flex items-center justify-center rounded-[10px] border border-transparent bg-[#D23B3B] px-6 py-[13px] font-sans text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(210,59,59,0.22)] transition-colors hover:bg-[#B83030]"
              >
                Build Your Estimate
              </a>
              <Link
                href="/how-pricing-works"
                className="inline-flex items-center justify-center rounded-[10px] border border-[#D3CCBE] bg-white px-6 py-[13px] font-sans text-[15px] font-semibold text-[#123C4C] transition-colors hover:bg-[#F5F4EF]"
              >
                How Pricing Works
              </Link>
            </div>
          </div>

          {/* Right Column: Hero Image */}
          <div className="overflow-hidden rounded-[14px] border border-[#E2DDD3] bg-[#123C4C] shadow-[0_8px_26px_rgba(18,60,76,0.07),0_1px_2px_rgba(18,60,76,0.05)] lg:h-[454px]">
            <img
              src="/images/cybersecurity-costs/hero-procurement-discussion.webp"
              alt="Two colleagues in a procurement discussion reviewing requirements together before requesting a quote"
              width={1100}
              height={880}
              className="h-full w-full object-cover"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
