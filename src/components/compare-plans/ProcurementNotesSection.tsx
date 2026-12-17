import React from "react";
import { FOOTNOTES } from "./data";
import { Container, SectionHeading } from "./shared";

export function ProcurementNotesSection() {
  return (
    <section aria-labelledby="procurement-notes-title" className="bg-[#F5F1EA] py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="procurement-notes-title"
          eyebrow="Procurement notes"
          title="Definitions, limits & source dates"
          intro="Footnotes are programmatically associated with their row and accessible without hover. Commercial facts carry effective dates and a traceable source owner."
        />
        <ol className="mt-8 grid grid-cols-1 gap-x-8 md:grid-cols-2">
          {FOOTNOTES.map((f) => (
            <li
              key={f.n}
              id={`footnote-${f.n}`}
              tabIndex={-1}
              className="flex scroll-mt-24 gap-4 border-t border-[#E3DCC9] py-5 outline-none target:bg-[#FFF7E6] focus-visible:bg-[#FFF7E6]"
            >
              <span className="text-sm font-bold text-[#D23C3C]">{f.n}</span>
              <p className="text-sm leading-relaxed text-[#56554F]">
                <strong className="font-bold text-[#1B1B19]">{f.title}</strong> {f.body}{" "}
                <em className="text-[#56554F]">{f.source}</em>
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
