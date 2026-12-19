import React from "react";
import { Check, FileText, Info, ShieldCheck, User } from "lucide-react";
import { PRIORITIES } from "./data";
import { ArrowLink, Container, SectionHeading } from "./shared";

const ICONS = { defense: ShieldCheck, assurance: FileText, advisory: User } as const;

export function PrioritiesSection() {
  return (
    <section aria-labelledby="mm-priorities-title" className="bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="mm-priorities-title"
          eyebrow="Operating Priorities"
          title="Three independent paths to evaluate"
          intro={
            <>
              Multiple goals can coexist. Each path is evaluated on its own scope and terms — none is a prerequisite for
              another, there is no forced bundle, and no path is ranked as &ldquo;more mature.&rdquo;
            </>
          }
        />

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {PRIORITIES.map((p) => {
            const Icon = ICONS[p.key];
            return (
              <article key={p.key} className="flex flex-col rounded-xl border border-[#E3DCC9] bg-white p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#143A4A] text-white">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#1B1B19]">{p.title}</h3>
                <p className="mt-1.5 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#E2F0E6] px-2.5 py-0.5 text-xs font-semibold text-[#2E7D4F]">
                  <Check aria-hidden="true" className="h-3 w-3" strokeWidth={3} />
                  {p.pill}
                </p>
                <p className="mt-4 text-[14.5px] leading-relaxed text-[#56554F]">{p.body}</p>
                <ul className="mt-4 space-y-2">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-sm text-[#3A3935]">
                      <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D4F]" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <ArrowLink href={p.href} className="mt-auto self-start pt-5">
                  Evaluate this path<span className="sr-only">: {p.title}</span>
                </ArrowLink>
              </article>
            );
          })}
        </div>

        <p className="mt-6 flex items-start gap-2.5 rounded-lg border border-[#B9D0E3] bg-[#E3EDF5] px-4 py-3 text-[13.5px] leading-relaxed text-[#3A3935]">
          <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#2F5D7F]" />
          States use an approved vocabulary — Approved, Conditional, Preview, Restricted, Unavailable, Unknown. Combine
          paths only after scope and terms are approved; one path is never a prerequisite for another.
        </p>
      </Container>
    </section>
  );
}
