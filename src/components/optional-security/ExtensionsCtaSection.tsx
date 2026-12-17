import React from "react";
import Link from "next/link";

export default function ExtensionsCtaSection() {
  return (
    <section className="w-full bg-[#F0EDE6] py-[60px]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-7">
        <div className="relative overflow-hidden rounded-[18px] bg-[#123C4C] px-6 py-[52px] text-center sm:px-[44px]">
          {/* Radial decorative accent from Figma */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.14]"
            style={{
              background:
                "radial-gradient(circle at 80% 10%, rgba(79, 134, 151, 1) 0%, rgba(79, 134, 151, 0) 42%)",
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col items-center">
            <h2 className="font-sans text-[28px] font-extrabold leading-[1.12] tracking-[-0.02em] text-white sm:text-[36px] sm:leading-[40.32px]">
              Found an extension that fits your gap?
            </h2>

            <p className="max-w-[640px] pt-3 font-sans text-[16px] font-normal leading-[24.8px] text-[#C7DBE1]">
              Check compatibility, review the permission and commercial impact,
              then request pricing, start activation, or talk to an architect —
              with your plan context and selection carried forward.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-[26px]">
              <a
                href="#addon-finder"
                className="inline-flex items-center justify-center rounded-[7px] border border-transparent bg-[#D23B3B] px-5 py-3 font-sans text-[14.5px] font-semibold leading-[22.48px] text-white transition-colors hover:bg-[#B83030]"
              >
                Explore Eligible Add-ons
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-[7px] border border-white/30 bg-transparent px-5 py-3 font-sans text-[14.5px] font-semibold leading-[22.48px] text-white transition-colors hover:bg-white/10"
              >
                Request Pricing
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-[7px] border border-white/30 bg-transparent px-5 py-3 font-sans text-[14.5px] font-semibold leading-[22.48px] text-white transition-colors hover:bg-white/10"
              >
                Talk to Sales
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
