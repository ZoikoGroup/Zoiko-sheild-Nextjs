import React from "react";
import Link from "next/link";
import SectionEyebrow from "./SectionEyebrow";
import {
  COMMERCIAL_ACTION_CARDS,
  COMMERCIAL_DRIVERS,
  type CommercialDriverCard,
} from "./data";

function DriverBadge({ badge }: { badge: CommercialDriverCard["badge"] }) {
  const styles: Record<CommercialDriverCard["badge"], string> = {
    Fixed: "bg-[#E2F0E8] text-[#2F7D5B]",
    Scoped: "bg-[#E0EAF2] text-[#2F6690]",
    Usage: "bg-[#F4EAD0] text-[#B07D16]",
    Service: "bg-[#ECE3F4] text-[#6B4E8F]",
    Terms: "bg-[#E2F0E8] text-[#2F7D5B]",
    Capability: "bg-[#E0EAF2] text-[#2F6690]",
  };

  return (
    <span
      className={`inline-flex items-center rounded-[20px] px-2 py-[3px] font-sans text-[10px] font-bold uppercase leading-[15.5px] tracking-[0.05em] ${styles[badge]}`}
    >
      {badge}
    </span>
  );
}

export default function CommercialModelSection() {
  return (
    <section className="w-full bg-[#F0EDE6] py-[58px]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-7">
        <SectionEyebrow text="Commercial Model" />

        <h2 className="pt-[14px] font-sans text-[28px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#1B1B18] sm:text-[34px] lg:text-[38px] lg:leading-[42.56px]">
          How the commercial assessment is formed
        </h2>

        <p className="max-w-[760px] pt-[6px] font-sans text-[16px] font-normal leading-[24.8px] text-[#4C4A44]">
          We explain the drivers — not an exact amount, and not a claim that
          every item is included. Actual pricing and terms require approved
          commercial records and an executed order form.
        </p>

        {/* 4x2 Commercial Driver Grid */}
        <div className="grid grid-cols-1 gap-[14px] pt-7 sm:grid-cols-2 lg:grid-cols-4">
          {COMMERCIAL_DRIVERS.map((driver) => (
            <div
              key={driver.title}
              className="flex flex-col justify-between rounded-[8px] border border-[#E2DED3] bg-white px-[18px] py-4"
            >
              <div>
                <div className="pb-2">
                  <DriverBadge badge={driver.badge} />
                </div>
                <h3 className="font-sans text-[14px] font-bold leading-[21.7px] text-[#1B1B18]">
                  {driver.title}
                </h3>
                <p className="pt-1 font-sans text-[12px] font-normal leading-[18.6px] text-[#4C4A44]">
                  {driver.description}
                </p>
              </div>

              <div className="pt-2.5">
                <div className="border-t border-[#E2DED3] pt-2 font-sans text-[11px] font-normal leading-[17.05px] text-[#75726A]">
                  {driver.registrySource}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 3 Commercial Action Cards */}
        <div className="grid grid-cols-1 gap-[18px] pt-6 md:grid-cols-3">
          {COMMERCIAL_ACTION_CARDS.map((card) => (
            <div
              key={card.eyebrow}
              className="flex flex-col justify-between rounded-[12px] border border-[#E2DED3] bg-white p-[22px]"
            >
              <div>
                <div className="font-sans text-[11px] font-bold uppercase leading-[17.05px] tracking-[0.08em] text-[#D23B3B]">
                  {card.eyebrow}
                </div>
                <h3 className="pt-2 font-sans text-[16.5px] font-extrabold leading-[18.48px] tracking-[-0.02em] text-[#1B1B18]">
                  {card.title}
                </h3>
                <p className="pt-2 font-sans text-[13.5px] font-normal leading-[20.92px] text-[#4C4A44]">
                  {card.description}
                </p>
              </div>

              <div className="pt-[14px]">
                {card.href.startsWith("#") ? (
                  <a
                    href={card.href}
                    className="inline-flex items-center font-sans text-[13px] font-semibold leading-[20.15px] text-[#D23B3B] transition-colors hover:text-[#B83030]"
                  >
                    {card.linkLabel}
                  </a>
                ) : (
                  <Link
                    href={card.href}
                    className="inline-flex items-center font-sans text-[13px] font-semibold leading-[20.15px] text-[#D23B3B] transition-colors hover:text-[#B83030]"
                  >
                    {card.linkLabel}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
