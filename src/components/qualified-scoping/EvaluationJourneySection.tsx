import React from "react";
import { JOURNEY_STEPS } from "./data";
import { Container, SectionHeader } from "./shared";

export default function EvaluationJourneySection() {
  return (
    <section aria-labelledby="evaluation-journey-title" className="bg-white py-14 sm:py-16">
      <Container>
        <SectionHeader
          id="evaluation-journey-title"
          eyebrow="Evaluation journey"
          title="Discovery to activation — no automatic approval"
          intro="Each stage has a human owner. A submitted brief or inquiry is a request for review, never an order or an automatic decision."
        />

        <ol className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          {JOURNEY_STEPS.map((step, i) => (
            <li key={step.title} className="relative">
              {i < JOURNEY_STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute left-12 right-0 top-[15px] hidden h-px bg-[#D9D2C6] lg:block"
                />
              )}
              <span className="relative flex h-[30px] w-[30px] items-center justify-center rounded-full border-2 border-[#123B4A] bg-white text-[13px] font-bold text-[#123B4A]">
                {i + 1}
              </span>
              <h3 className="mt-3 text-sm font-bold text-[#14191E]">{step.title}</h3>
              <p className="mt-1 max-w-[220px] text-xs leading-relaxed text-[#646B70]">{step.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
