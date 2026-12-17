import React from "react";
import SectionEyebrow from "./SectionEyebrow";
import { OBJECT_TYPE_CARDS } from "./data";

export default function ObjectTypesSection() {
  return (
    <section className="w-full bg-[#F0EDE6] py-[60px]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-7">
        <SectionEyebrow text="What Counts as an Add-on" />

        <h2 className="pt-[14px] font-sans text-[28px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#1B1B18] sm:text-[34px] lg:text-[38px] lg:leading-[42.56px]">
          An add-on is one object type — kept distinct from the rest
        </h2>

        <p className="max-w-[790px] pt-[6px] font-sans text-[16px] font-normal leading-[24.8px] text-[#4C4A44]">
          A service, usage expansion or custom deployment is never relabeled an
          &ldquo;add-on&rdquo; just to make merchandising simpler. Each object
          type below is priced and governed on its own terms.
        </p>

        <div className="grid grid-cols-1 gap-[14px] pt-7 md:grid-cols-2 lg:grid-cols-3">
          {OBJECT_TYPE_CARDS.map((card) => (
            <div
              key={card.title}
              className={`flex flex-col justify-between rounded-[8px] bg-white px-[18px] py-4 ${
                card.highlighted
                  ? "border border-[#D23B3B] shadow-[0_0_0_1px_rgba(210,59,59,1)]"
                  : "border border-[#E2DED3]"
              }`}
            >
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-sans text-[14.5px] font-bold leading-[22.48px] text-[#1B1B18]">
                    {card.title}
                  </h3>
                  {card.badgeText && (
                    <span className="inline-flex items-center rounded-[20px] bg-[#D23B3B] px-[7px] py-[2px] font-sans text-[9.5px] font-bold uppercase leading-[14.73px] tracking-[0.05em] text-white">
                      {card.badgeText}
                    </span>
                  )}
                </div>

                <p className="pt-[5px] font-sans text-[12.5px] font-normal leading-[19.38px] text-[#4C4A44]">
                  {card.description}
                </p>
              </div>

              <div className="pt-[9px]">
                <div className="flex items-center gap-[6px] border-t border-[#E2DED3] pt-2">
                  <img
                    src="/images/optional-security/icon-card-boundary.svg"
                    alt=""
                    width={12}
                    height={12}
                    className="h-3 w-3 shrink-0"
                  />
                  <span className="font-sans text-[11.5px] font-normal leading-[17.83px] text-[#75726A]">
                    {card.boundaryNote}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
