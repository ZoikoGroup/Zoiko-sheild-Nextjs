import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JOURNEYS, JOURNEY_LINKS, LIMITATIONS } from "./data";
import { Container, RedDotList, SectionHeading, focusRing } from "./shared";

export function LimitationsSection() {
  return (
    <section id="limitations" aria-labelledby="roi-limits-title" className="scroll-mt-24 bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="roi-limits-title"
          eyebrow="Assumptions & Limitations"
          title="What this model does — and does not — claim"
          wideTitle
          intro="A decision-support model, not a promise. Read these before relying on any figure."
        />

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {LIMITATIONS.map((c) => (
            <article key={c.title} className="rounded-xl border border-[#E3DCC9] bg-white p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#C8382F]">{c.eyebrow}</p>
              <h3 className="mt-2 text-lg font-bold text-[#1B1B19]">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#56554F]">{c.body}</p>
              <RedDotList items={c.bullets} className="mt-4" />
            </article>
          ))}
        </div>

        <h3 className="mt-12 text-lg font-bold tracking-[-0.01em] text-[#1B1B19]">ROI, estimate and quote are different things</h3>
        <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3">
          {JOURNEYS.map((j, i) => (
            <article
              key={j.title}
              className={`flex flex-col rounded-xl border bg-white p-6 ${i === 0 ? "border-[#143A4A] ring-1 ring-[#143A4A]" : "border-[#E3DCC9]"}`}
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#75726A]">{j.eyebrow}</p>
              <h4 className="mt-2 text-base font-bold text-[#1B1B19]">{j.title}</h4>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#56554F]">{j.body}</p>
              <Link
                href={j.link.href}
                className={`group mt-4 inline-flex items-center gap-1.5 self-start rounded text-sm font-semibold text-[#C8382F] ${focusRing}`}
              >
                {j.link.label}
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </article>
          ))}
        </div>

        <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {JOURNEY_LINKS.map((l) => (
            <li key={l.title}>
              <Link
                href={l.href}
                className={`group flex h-full items-center justify-between gap-3 rounded-xl border border-[#E3DCC9] bg-white px-5 py-4 transition-colors hover:border-[#D23C3C]/50 ${focusRing}`}
              >
                <span>
                  <span className="block text-sm font-bold text-[#1B1B19]">{l.title}</span>
                  <span className="block text-xs text-[#75726A]">{l.body}</span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 text-[13px] font-semibold text-[#C8382F]">
                  {l.label}
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
