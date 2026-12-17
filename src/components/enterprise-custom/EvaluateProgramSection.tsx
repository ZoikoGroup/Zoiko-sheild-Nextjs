import React from "react";
import Link from "next/link";
import SectionEyebrow from "./SectionEyebrow";
import { EVALUATION_TOPICS } from "./data";

export default function EvaluateProgramSection() {
  return (
    <section className="w-full bg-[#F0EDE6] py-[58px]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-7">
        <SectionEyebrow text="Evaluate Your Program" />

        <h2 className="pt-[14px] font-sans text-[28px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#1B1B18] sm:text-[34px] lg:text-[38px] lg:leading-[42.56px]">
          Three topics most enterprise buyers evaluate
        </h2>

        <p className="max-w-[760px] pt-[6px] font-sans text-[16px] font-normal leading-[24.8px] text-[#4C4A44]">
          Examine the requirements behind each outcome — what can be inspected,
          what is connected and operated by whom, and where human authority
          sits. These are evaluation topics, not feature promises.
        </p>

        <div className="grid grid-cols-1 gap-[18px] pt-7 md:grid-cols-3">
          {EVALUATION_TOPICS.map((topic) => (
            <div
              key={topic.title}
              className="flex flex-col justify-between rounded-[12px] border border-[#E2DED3] bg-white p-6"
            >
              <div>
                <div className="flex h-[44px] w-[44px] items-center justify-center rounded-[10px] bg-[#123C4C]">
                  <img
                    src={topic.iconPath}
                    alt=""
                    width={22}
                    height={22}
                    className="h-[22px] w-[22px]"
                  />
                </div>

                <h3 className="pt-4 font-sans text-[17px] font-extrabold leading-[19.04px] tracking-[-0.02em] text-[#1B1B18]">
                  {topic.title}
                </h3>

                <p className="pt-2 font-sans text-[13.5px] font-normal leading-[20.92px] text-[#4C4A44]">
                  {topic.description}
                </p>

                <ul className="space-y-2 pt-[14px]">
                  {topic.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <img
                        src="/images/enterprise-custom/icon-list-check.svg"
                        alt=""
                        width={13}
                        height={13}
                        className="mt-[3px] h-[13px] w-[13px] shrink-0"
                      />
                      <span className="font-sans text-[12.5px] font-normal leading-[19.38px] text-[#4C4A44]">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4">
                <Link
                  href={topic.href}
                  className="inline-flex items-center font-sans text-[13px] font-semibold leading-[20.15px] text-[#D23B3B] transition-colors hover:text-[#B83030]"
                >
                  Examine requirements →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
