"use client";

import React, { useState } from "react";
import { COST_FAQS } from "./data";

export default function CostsFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="w-full bg-[#F5F4EF] py-10">
      <div className="mx-auto max-w-[800px] px-5 sm:px-6">
        <div>
          <span className="font-sans text-[11.5px] font-bold uppercase leading-[17.83px] tracking-[0.12em] text-[#D23B3B]">
            Section 14
          </span>
          <h2 className="pt-1 font-sans text-[23px] font-extrabold leading-[30px] tracking-[-0.015em] text-[#1B1B18] sm:text-[25px]">
            Cost questions
          </h2>
        </div>

        <div className="pt-[22px]">
          <div className="border-t border-[#E2DDD3]">
            {COST_FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question} className="border-b border-[#E2DDD3]">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left"
                  >
                    <span className="font-sans text-[15px] font-semibold leading-[23px] text-[#1B1B18]">
                      {faq.question}
                    </span>
                    <span
                      className={`font-sans text-[21px] font-normal leading-none text-[#1B1B18] transition-transform duration-200 ${
                        isOpen ? "rotate-45 text-[#D23B3B]" : ""
                      }`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-4">
                      <p className="font-sans text-[13.5px] font-normal leading-[21px] text-[#5C6670]">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
