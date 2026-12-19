import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RELATED_TOOLS } from "./data";
import { Container, SectionHeading, focusRing } from "./shared";

export function RelatedToolsSection() {
  return (
    <section id="related-tools" aria-labelledby="tco-related-title" className="scroll-mt-24 bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="tco-related-title"
          eyebrow="Related Tools & Next Steps"
          title="Keep cost, value and pricing separate"
          intro="A TCO comparison is lifecycle cost only. Indicative pricing, economic value and formal quotes each live in their own place — and existing customers route to an authorized account review."
        />
        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {RELATED_TOOLS.map((t) => (
            <li key={t.title}>
              <Link
                href={t.href}
                className={`group flex h-full flex-col rounded-xl border border-[#E3DCC9] bg-white p-5 transition-colors hover:border-[#D23C3C]/50 ${focusRing}`}
              >
                <span className="text-[15px] font-bold text-[#1B1B19]">{t.title}</span>
                <span className="mt-2 flex-1 text-[13px] leading-relaxed text-[#56554F]">{t.body}</span>
                <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-[#C8382F]">
                  {t.label}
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
