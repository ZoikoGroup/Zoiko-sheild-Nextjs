import React from "react";
import { X } from "lucide-react";
import { EVIDENCE_CARDS, EVIDENCE_STATE_STYLES } from "./data";
import { ArrowLink, Container, SectionHeading } from "./shared";

export function EvidenceSection() {
  return (
    <section id="evidence" aria-labelledby="gov-evidence-title" className="scroll-mt-24 bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="gov-evidence-title"
          eyebrow="Evidence & Framework Claims"
          title="Proof you can inspect — with its state and limits attached"
          intro={
            <>
              Every proof shows issuer, scope, period and state beside the link. No badge wall, no coverage percentage,
              no stale &ldquo;current,&rdquo; and no restricted file locator in public HTML.
            </>
          }
        />

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {EVIDENCE_CARDS.map((c) => (
            <article key={c.title} className="flex flex-col rounded-xl border border-[#E3DCC9] bg-white p-6">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-bold text-[#1B1B19]">{c.title}</h3>
                <span
                  className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${EVIDENCE_STATE_STYLES[c.state]}`}
                >
                  <span className="sr-only">State: </span>
                  {c.state}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#56554F]">{c.body}</p>
              <p className="mt-3 flex items-start gap-2 text-[13px] text-[#A8741A]">
                <X aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={2.5} />
                <span>
                  <span className="sr-only">Limit: </span>
                  {c.limit}
                </span>
              </p>
              <p className="mt-4 border-t border-[#ECE7DA] pt-3 text-xs text-[#75726A]">{c.meta}</p>
              <ArrowLink href={c.link.href} className="mt-auto self-start pt-4">
                {c.link.label}
              </ArrowLink>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
