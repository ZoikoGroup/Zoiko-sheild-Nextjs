"use client";

import React from "react";
import Link from "next/link";
import SectionEyebrow from "./SectionEyebrow";
import { BUYER_IDENTITIES, type BuyerIdentity } from "./data";

interface EnterpriseCustomHeroProps {
  buyerIdentity: BuyerIdentity;
  onSelectIdentity: (identity: BuyerIdentity) => void;
}

export default function EnterpriseCustomHero({
  buyerIdentity,
  onSelectIdentity,
}: EnterpriseCustomHeroProps) {
  const handleSelect = (identity: BuyerIdentity) => {
    onSelectIdentity(identity);
    if (identity === "Existing customer") {
      const el = document.getElementById("existing-customers");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#F0EDE6] pb-[56px] pt-[34px]">
      {/* Decorative blur glow from Figma */}
      <div
        className="pointer-events-none absolute left-[528px] top-[-21px] h-[560px] w-[1230px] max-w-none opacity-[0.66]"
        aria-hidden="true"
      >
        <img
          src="/images/enterprise-custom/hero-blur-glow.svg"
          alt=""
          className="h-full w-full object-contain"
          loading="eager"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1240px] px-5 sm:px-7">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[578px_1fr] lg:gap-[50px]">
          {/* Left Column */}
          <div className="flex flex-col items-start">
            <SectionEyebrow text="Enterprise — Custom Requirements" />

            <h1 className="pt-[14px] font-sans text-[34px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#1B1B18] sm:text-[42px] lg:text-[48px] lg:leading-[53.76px]">
              Shape an enterprise security program around your requirements.
            </h1>

            <p className="max-w-[560px] pt-4 font-sans text-[16px] font-normal leading-[26.35px] text-[#4C4A44] sm:text-[17px]">
              Discuss complex deployment, control, assurance and commercial
              requirements. We validate scope before any offer or activation —
              and you can see what&apos;s known, what needs review, and what
              happens next before sharing contact details.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-6">
              <a
                href="#discuss-requirements"
                className="inline-flex items-center justify-center rounded-[7px] border border-transparent bg-[#D23B3B] px-5 py-3 font-sans text-[14.5px] font-semibold leading-[22.48px] text-white transition-colors hover:bg-[#B83030]"
              >
                Discuss enterprise requirements
              </a>
              <a
                href="#scope-brief"
                className="inline-flex items-center justify-center rounded-[7px] border border-[#D6D1C4] bg-transparent px-5 py-3 font-sans text-[14.5px] font-semibold leading-[22.48px] text-[#1B1B18] transition-colors hover:bg-[#E7E3D9]"
              >
                Build a scope brief
              </a>
              <Link
                href="/compare-starting-paths"
                className="inline-flex items-center border-b border-[#D6D1C4] pb-[1px] font-sans text-[14px] font-medium leading-[21.7px] text-[#4C4A44] transition-colors hover:border-[#1B1B18] hover:text-[#1B1B18]"
              >
                Compare Plans
              </Link>
            </div>

            {/* Trust Note */}
            <div className="flex items-start gap-2 pt-5">
              <img
                src="/images/enterprise-custom/icon-shield-check.svg"
                alt=""
                width={15}
                height={15}
                className="mt-[2px] h-[15px] w-[15px] shrink-0"
              />
              <p className="max-w-[507px] font-sans text-[13px] font-normal leading-[20.15px] text-[#75726A]">
                Explore and scope anonymously. No lead gate before education, no
                price without confirmed scope, and no requirement scored by who
                you are.
              </p>
            </div>

            {/* "I'm a..." Context Card */}
            <div className="mt-6 w-full rounded-[12px] border border-[#E2DED3] bg-white px-[18px] py-4 shadow-[0_8px_28px_rgba(18,36,38,0.06),0_1px_2px_rgba(18,36,38,0.05)]">
              <div className="font-sans text-[11px] font-bold uppercase leading-[17.05px] tracking-[0.07em] text-[#75726A]">
                I&apos;m a…
              </div>

              <div className="flex flex-wrap gap-2 pt-[10px]">
                {BUYER_IDENTITIES.map((identity) => {
                  const active = buyerIdentity === identity;
                  return (
                    <button
                      key={identity}
                      type="button"
                      onClick={() => handleSelect(identity)}
                      className={`rounded-[30px] border px-[14px] py-[7px] font-sans text-[13px] font-medium leading-[20.15px] transition-colors ${
                        active
                          ? "border-[#123C4C] bg-[#123C4C] text-white"
                          : "border-[#D6D1C4] bg-[#F5F4EF] text-[#4C4A44] hover:border-[#123C4C]/50 hover:text-[#1B1B18]"
                      }`}
                    >
                      {identity}
                    </button>
                  );
                })}
              </div>

              <p className="pt-[10px] font-sans text-[12.5px] font-normal leading-[19.38px] text-[#75726A]">
                {buyerIdentity === "Existing customer" ? (
                  <>
                    Routed to the contract-aware{" "}
                    <a
                      href="#existing-customers"
                      className="font-semibold text-[#123C4C] underline"
                    >
                      Existing Customers
                    </a>{" "}
                    section below — public content never changes, and nothing
                    mutates your account here.
                  </>
                ) : buyerIdentity === "Partner / MSP" ? (
                  <>
                    Exploring on behalf of a client or alliance? See{" "}
                    <Link
                      href="/partners"
                      className="font-semibold text-[#123C4C] underline"
                    >
                      Partners
                    </Link>{" "}
                    or continue scoping below — nothing is inferred from your
                    location or IP.
                  </>
                ) : (
                  "Context sets your route only — it never changes the public content, and nothing is inferred from your location or IP."
                )}
              </p>
            </div>
          </div>

          {/* Right Column: Corporate Towers Image */}
          <div className="flex w-full items-center justify-center lg:justify-end">
            <div className="w-full overflow-hidden rounded-[16px] bg-[#0D2D39] shadow-[0_8px_28px_rgba(18,36,38,0.06)] lg:h-[612px]">
              <img
                src="/images/enterprise-custom/hero-enterprise-towers.webp"
                alt="Enterprise organization — modern corporate towers representing multi-entity, multi-region scope"
                width={1100}
                height={733}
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
