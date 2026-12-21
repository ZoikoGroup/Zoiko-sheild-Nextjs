import React from "react";
import Link from "next/link";
import { Container, SectionHeader } from "./shared";

const CARDS = [
  {
    title: "Trust Center",
    description: "Controlled evidence and current security records, access-gated.",
    linkLabel: "Review Trust",
    href: "/trust-center",
  },
  {
    title: "Controls & evidence",
    description: "What can be inspected, under what scope and limitations.",
    linkLabel: "See scope",
    href: "/evidence-ledger-verification",
  },
  {
    title: "Procurement request",
    description: "Request authorized evidence for your review process.",
    linkLabel: "Request access",
    href: "/security-trust-center",
  },
];

export default function TrustProcurementSection() {
  return (
    <section aria-labelledby="trust-procurement-title" className="bg-white py-14 sm:py-16">
      <Container>
        <SectionHeader
          id="trust-procurement-title"
          eyebrow="Trust & procurement"
          title="Proof, when it's current — not a badge wall"
          intro="Public proof is shown, and controlled evidence is available on request through the Trust Center, resolving current records before any security claim. No logo wall, no unsupported certifications."
        />
        <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {CARDS.map((c) => (
            <li key={c.title} className="rounded-xl border border-[#E4DED3] p-5">
              <h3 className="text-[15px] font-bold text-[#14191E]">{c.title}</h3>
              <p className="mt-2 text-[13px] text-[#646B70]">{c.description}</p>
              <Link
                href={c.href}
                className="mt-3 inline-block text-[13px] font-bold text-[#D63A3A] transition-colors hover:text-[#B92F2F]"
              >
                {c.linkLabel} <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
