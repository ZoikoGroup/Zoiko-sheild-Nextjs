import React from "react";
import { Check, X } from "lucide-react";
import { COVERS } from "./data";
import { Container, SectionHeading } from "./shared";

export function CoversSection() {
  const { included, excluded } = COVERS;
  return (
    <section aria-labelledby="tco-covers-title" className="bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading id="tco-covers-title" eyebrow="What TCO Covers" title="Every cost category — and what's left out" wideTitle />
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          <article className="rounded-xl border border-[#E3DCC9] bg-white p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#C8382F]">{included.eyebrow}</p>
            <h3 className="mt-2 text-lg font-bold text-[#1B1B19]">{included.title}</h3>
            <ul className="mt-3 space-y-2">
              {included.items.map((it) => (
                <li key={it.text} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3A3935]">
                  <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D4F]" />
                  <span>
                    {it.lead && <strong className="mr-1 font-semibold text-[#1B1B19]">{it.lead}</strong>}
                    {it.text}
                  </span>
                </li>
              ))}
            </ul>
          </article>
          <article className="rounded-xl border border-[#E3DCC9] bg-white p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#C8382F]">{excluded.eyebrow}</p>
            <h3 className="mt-2 text-lg font-bold text-[#1B1B19]">{excluded.title}</h3>
            <ul className="mt-3 space-y-2">
              {excluded.items.map((it) => (
                <li key={it} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3A3935]">
                  <X aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#D23C3C]" />
                  {it}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </Container>
    </section>
  );
}
