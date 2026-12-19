import React from "react";
import { MODEL_DISTINCTIONS, MODEL_STEPS } from "./data";
import { Container, SectionHeading } from "./shared";

export function EvidenceModelSection() {
  return (
    <section aria-labelledby="gov-model-title" className="bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="gov-model-title"
          eyebrow="Requirements-to-Evidence Model"
          title="From a requested requirement to an accountable decision"
          intro="A conceptual sequence — not a certification status or a live evidence pipeline. Each stage has an owner and a limit; a requirement never silently becomes a verdict."
        />

        <ol className="mt-8 grid grid-cols-1 overflow-hidden rounded-xl border border-[#E3DCC9] sm:grid-cols-2 lg:grid-cols-6">
          {MODEL_STEPS.map((s, i) => (
            <li
              key={s.title}
              className="border-b border-[#E3DCC9] p-5 last:border-b-0 sm:[&:nth-child(odd)]:border-r lg:border-b-0 lg:border-r lg:last:border-r-0"
            >
              <span
                aria-hidden="true"
                className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white ${
                  "accent" in s && s.accent ? "bg-[#D23C3C]" : "bg-[#143A4A]"
                }`}
              >
                {i + 1}
              </span>
              <h3 className="mt-4 text-[15px] font-bold text-[#1B1B19]">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#56554F]">{s.body}</p>
            </li>
          ))}
        </ol>

        <ul aria-label="Distinctions kept explicit" className="mt-4 flex flex-wrap gap-2.5">
          {MODEL_DISTINCTIONS.map((d) => (
            <li key={d} className="rounded-full bg-[#F6E6C2] px-3.5 py-1.5 text-[13px] font-semibold text-[#9A6B12]">
              {d}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
