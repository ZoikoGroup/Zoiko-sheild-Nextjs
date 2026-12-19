import React from "react";
import { JOURNEYS, JOURNEY_LINKS } from "./data";
import { ArrowLink, Container, SectionHeading } from "./shared";

export function JourneysSection() {
  return (
    <section id="journeys" aria-labelledby="ce-journeys-title" className="scroll-mt-24 bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="ce-journeys-title"
          eyebrow="Estimate vs ROI vs Quote"
          title="Three different journeys, kept separate"
          intro="Each transition preserves the distinction between an indicative cost, a hypothetical value and a formal quote."
        />

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {JOURNEYS.map((j) => (
            <article key={j.title} className="flex flex-col rounded-xl border border-[#E3DCC9] border-t-[3px] border-t-[#E3DCC9] bg-white p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#75726A]">{j.eyebrow}</p>
              <h3 className="mt-2 text-lg font-bold text-[#1B1B19]">{j.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#56554F]">{j.body}</p>
              <ArrowLink href={j.link.href} className="mt-auto self-start pt-5">
                {j.link.label}
              </ArrowLink>
            </article>
          ))}
        </div>

        <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {JOURNEY_LINKS.map((l) => (
            <li key={l.title} className="flex flex-col rounded-xl border border-[#E3DCC9] bg-white p-5">
              <h3 className="text-[15px] font-bold text-[#1B1B19]">{l.title}</h3>
              <p className="mt-1.5 text-[13px] text-[#56554F]">{l.body}</p>
              <ArrowLink href={l.href} className="mt-auto self-start pt-4">
                {l.label}
                <span className="sr-only">: {l.title}</span>
              </ArrowLink>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
