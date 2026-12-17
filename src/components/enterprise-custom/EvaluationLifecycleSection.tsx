import React from "react";
import SectionEyebrow from "./SectionEyebrow";
import { LIFECYCLE_STEPS } from "./data";

export default function EvaluationLifecycleSection() {
  return (
    <section className="w-full bg-[#F0EDE6] py-[58px]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-7">
        <SectionEyebrow text="Evaluation & Deployment Lifecycle" />

        <h2 className="pt-[14px] font-sans text-[28px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#1B1B18] sm:text-[34px] lg:text-[38px] lg:leading-[42.56px]">
          From exploration to readiness — no step skipped
        </h2>

        <p className="max-w-[760px] pt-[6px] font-sans text-[16px] font-normal leading-[24.8px] text-[#4C4A44]">
          Each stage has its own gate and authority. A submission is a request,
          an offer is only a formal commercial record, and nothing is accepted
          or activated through this public page.
        </p>

        {/* 8-Step Horizontal Stepper */}
        <div className="grid grid-cols-2 gap-y-6 pb-[6px] pt-7 sm:grid-cols-4 lg:grid-cols-8">
          {LIFECYCLE_STEPS.map((step, index) => {
            const isFilled =
              step.variant === "filled" || step.variant === "complete";
            return (
              <div
                key={step.stepNumber}
                className="relative flex flex-col items-center px-[6px] text-center"
              >
                {index > 0 && (
                  <span
                    className="pointer-events-none absolute left-[-50%] top-[15px] hidden h-[2px] w-full bg-[#D6D1C4] lg:block"
                    aria-hidden="true"
                  />
                )}

                <div
                  className={`relative z-10 flex h-[30px] w-[30px] items-center justify-center rounded-[15px] border-2 font-sans text-[12px] font-bold leading-[18.6px] ${
                    isFilled
                      ? "border-[#123C4C] bg-[#123C4C] text-white"
                      : "border-[#D6D1C4] bg-white text-[#75726A]"
                  }`}
                >
                  {step.variant === "complete" ? (
                    <img
                      src="/images/enterprise-custom/icon-step-ready-check.svg"
                      alt=""
                      width={13}
                      height={13}
                      className="h-[13px] w-[13px]"
                    />
                  ) : (
                    step.stepNumber
                  )}
                </div>

                <h3 className="pt-[10px] font-sans text-[12.5px] font-bold leading-[19.38px] text-[#1B1B18]">
                  {step.title}
                </h3>
                <p className="pt-[3px] font-sans text-[11px] font-normal leading-[17.05px] text-[#75726A]">
                  {step.subtitle}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Amber Notice */}
        <div className="mt-5 flex items-start gap-[9px] rounded-[8px] bg-[#F4EAD0] px-[15px] py-3 sm:items-center">
          <img
            src="/images/enterprise-custom/icon-lifecycle-notice.svg"
            alt=""
            width={15}
            height={15}
            className="mt-[2px] h-[15px] w-[15px] shrink-0 sm:mt-0"
          />
          <p className="font-sans text-[13px] font-normal leading-[20.15px] text-[#4C4A44]">
            There is no automatic approval. Only the authorized account or
            status system can show &ldquo;ready / active&rdquo; — never this
            marketing page.
          </p>
        </div>
      </div>
    </section>
  );
}
