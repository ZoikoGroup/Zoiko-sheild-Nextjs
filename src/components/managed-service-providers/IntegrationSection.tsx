import React from "react";
import { BarChart3, FileText, MessageSquare, Monitor, Server, User } from "lucide-react";
import { INTEGRATION_CARDS, INTEGRATION_ITEMS } from "./data";
import { ArrowLink, Container, RedDotList, SectionHeading } from "./shared";

const ICONS = {
  monitor: Monitor,
  user: User,
  server: Server,
  chart: BarChart3,
  message: MessageSquare,
  file: FileText,
} as const;

export function IntegrationSection() {
  return (
    <section aria-labelledby="msp-integration-title" className="bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="msp-integration-title"
          eyebrow="Integration Readiness & Reporting"
          title="Coexistence and client-specific outputs"
          intro="Connector state is registry-backed — no compatibility is inferred. Reports are evaluation requests, never product screenshots, and default to one-client context with aggregates gated by authorization."
        />

        <ul className="mt-8 grid grid-cols-1 gap-x-7 md:grid-cols-2">
          {INTEGRATION_ITEMS.map((it) => {
            const Icon = ICONS[it.icon];
            return (
              <li key={it.title} className="flex gap-3.5 border-t border-[#E3DCC9] py-5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#EFECE3] text-[#3A3935]">
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-[15px] font-semibold text-[#1B1B19]">{it.title}</h3>
                  <p className="mt-1 text-sm text-[#3A3935]">{it.q}</p>
                  <p className="mt-1.5 text-xs text-[#75726A]">{it.owner}</p>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {INTEGRATION_CARDS.map((c) => (
            <article key={c.title} className="rounded-xl border border-[#E3DCC9] bg-white p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#C8382F]">{c.eyebrow}</p>
              <h3 className="mt-2 text-lg font-bold text-[#1B1B19]">{c.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#56554F]">{c.body}</p>
              <RedDotList items={c.bullets} className="mt-4" />
            </article>
          ))}
        </div>

        <ArrowLink href="/integration-catalog" className="mt-6">
          Check connector state in the Integration Catalog
        </ArrowLink>
      </Container>
    </section>
  );
}
