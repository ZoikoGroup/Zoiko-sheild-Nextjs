import React from "react";
import { TAXONOMY } from "./data";
import { Container, SectionHeading, StatePill } from "./shared";

export function TaxonomySection() {
  return (
    <section aria-labelledby="features-taxonomy-title" className="bg-[#F5F3EE] py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="features-taxonomy-title"
          eyebrow="Readiness taxonomy"
          title={<>Ten states, never flattened into &quot;available&quot;</>}
          intro="No feature appears generally available just because a design, route or concept exists. Every capability on this page carries one canonical state with its public treatment."
          wideTitle
        />
        <dl className="mt-8 grid grid-cols-1 gap-x-7 md:grid-cols-2">
          {TAXONOMY.map(({ state, text }) => (
            <div key={state} className="flex items-start gap-3 border-t border-[#E3DCC9] py-4 sm:gap-3">
              <dt className="w-[122px] shrink-0">
                <StatePill state={state} className="w-full justify-start" />
              </dt>
              <dd className="text-sm leading-relaxed text-[#3A3935]">{text}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
