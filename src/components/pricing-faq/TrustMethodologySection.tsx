import React from "react";
import { Container, SectionHeader } from "./shared";

const PRECEDENCE = [
  {
    title: "Your signed agreement & issued quote",
    body: "For an individual customer, these govern — above everything below.",
  },
  {
    title: "Approved market-effective commercial registry",
    body: "Current, dated pricing and terms for your market.",
  },
  {
    title: "Approved product / entitlement registry",
    body: "What each plan and capability actually includes.",
  },
  {
    title: "Approved published policy",
    body: "Billing, renewal and procurement policies as published.",
  },
  {
    title: "Reviewed FAQ editorial copy",
    body: "These answers — the lowest-priority layer, never overriding the above.",
  },
];

export default function TrustMethodologySection() {
  return (
    <section aria-labelledby="trust-methodology-title" className="bg-[#F7F5F0] py-14 sm:py-16">
      <Container>
        <SectionHeader
          id="trust-methodology-title"
          eyebrow="Trust & methodology"
          title="How these answers stay true"
          intro="Every answer carries an owner, an authority source, a scope and a last-review date. When a higher-priority record disagrees, it wins — an FAQ never overrides it."
        />

        <h3 className="mt-8 text-[15px] font-bold text-[#14191E]">Authority precedence</h3>
        <ol className="mt-3 space-y-2">
          {PRECEDENCE.map((item, i) => (
            <li key={item.title} className="flex items-start gap-3.5 rounded-lg border border-[#E4DED3] bg-white px-4 py-3.5">
              <span
                aria-hidden="true"
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#123B4A] text-[11px] font-bold text-white"
              >
                {i + 1}
              </span>
              <div>
                <p className="text-sm font-bold text-[#14191E]">{item.title}</p>
                <p className="mt-0.5 text-xs text-[#646B70]">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-4 text-xs leading-relaxed text-[#646B70]">
          Content state taxonomy: <strong className="text-[#3D4349]">Current</strong>,{" "}
          <strong className="text-[#3D4349]">Conditional</strong>,{" "}
          <strong className="text-[#3D4349]">Restricted</strong>,{" "}
          <strong className="text-[#3D4349]">Under review</strong>, Superseded, Withdrawn, Unknown. Stale records fail
          closed — unsupported commercial specifics are suppressed and routed to an authoritative contact.
        </p>
      </Container>
    </section>
  );
}
