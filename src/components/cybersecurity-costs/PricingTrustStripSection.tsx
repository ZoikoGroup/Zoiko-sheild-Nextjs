import React from "react";
import { TRUST_STRIP_CARDS } from "./data";

export default function PricingTrustStripSection() {
  return (
    <section className="w-full bg-[#123C4C] py-[30px]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_STRIP_CARDS.map((card) => (
            <div
              key={card.title}
              className="rounded-[9px] border border-white/10 bg-white/[0.05] px-[17px] py-4"
            >
              <div className="flex h-[30px] w-[30px] items-center justify-center rounded-[7px] bg-[#D23B3B]/90">
                <img
                  src={card.iconPath}
                  alt=""
                  width={16}
                  height={16}
                  className="h-4 w-4"
                />
              </div>

              <h2 className="pt-[10px] font-sans text-[14px] font-bold leading-[20px] text-white">
                {card.title}
              </h2>

              <p className="pt-1 font-sans text-[12px] font-normal leading-[18.6px] text-[#BCD0D7]">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-[18px]">
          <p className="font-sans text-[12px] font-normal leading-[18.6px] text-[#9FB8C0]">
            Last commercial review:{" "}
            <strong className="font-bold text-[#DFEAEF]">
              pending approval
            </strong>{" "}
            · Pricing registry{" "}
            <strong className="font-bold text-[#DFEAEF]">
              not yet connected
            </strong>
          </p>
          <a
            href="#methodology"
            className="font-sans text-[12px] font-normal leading-[18.6px] text-[#E9B4B0] underline hover:text-white"
          >
            Read pricing methodology
          </a>
        </div>
      </div>
    </section>
  );
}
