import React from "react";
import { STEPS } from "./data";
import { Container, SectionHeading } from "./shared";

export function HowItWorksSection() {
  return (
    <section aria-labelledby="roi-how-title" className="bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading id="roi-how-title" eyebrow="How It Works" title="Three transparent steps" />
        <ol className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="rounded-xl border border-[#E3DCC9] bg-white p-6">
              <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-md bg-[#143A4A] text-sm font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#1B1B19]">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#56554F]">{s.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
