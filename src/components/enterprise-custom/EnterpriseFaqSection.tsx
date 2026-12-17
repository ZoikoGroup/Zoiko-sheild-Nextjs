"use client";

import React, { useState } from "react";
import SectionEyebrow from "./SectionEyebrow";
import { ENTERPRISE_FAQS } from "./data";

export default function EnterpriseFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="w-full bg-[#F0EDE6] py-[58px]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-7">
        <SectionEyebrow text="Enterprise FAQ" />

        <h2 className="pt-[14px] font-sans text-[28px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#1B1B18] sm:text-[34px] lg:text-[38px] lg:leading-[42.56px]">
          Direct answers
        </h2>

        <div className="mt-[26px] border-t border-[#E2DED3]">
          {ENTERPRISE_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question} className="border-b border-[#E2DED3]">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-[2px] py-[18px] text-left"
                >
                  <span className="font-sans text-[15.5px] font-semibold leading-[24.02px] text-[#1B1B18]">
                    {faq.question}
                  </span>

                  <span
                    className={`flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[11px] border font-sans text-[16px] font-semibold leading-none transition-transform duration-200 ${
                      isOpen
                        ? "rotate-45 border-[#D23B3B] bg-[#D23B3B] text-white"
                        : "border-[#D6D1C4] bg-transparent text-[#D23B3B]"
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>

                {isOpen && (
                  <div className="max-w-[840px] px-[2px] pb-5">
                    <p className="font-sans text-[14px] font-normal leading-[21.7px] text-[#4C4A44]">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
