import React from "react";
import { ArrowLink, Container, SectionHeading } from "./shared";

const LINKS = [
  { title: "Security Practices", body: "Controls and security posture.", label: "Trust Center", href: "/trust-center" },
  { title: "Responsible AI", body: "Public AI capability states and decision rights.", label: "Responsible AI", href: "/responsible-ai" },
  { title: "Privacy & Data", body: "Data handling and residency authority.", label: "Privacy & Data", href: "/privacy-data-protection" },
  { title: "Live Availability", body: "Service health is owned by Status — not inferred from feature state.", label: "System Status", href: "/system-status" },
];

export function TrustSection() {
  return (
    <section aria-labelledby="features-trust-title" className="bg-[#F5F1EA] py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="features-trust-title"
          eyebrow="Trust & proof"
          title="Every claim routes to its owning authority"
          intro="Features introduces capabilities and links to authority. It never reproduces a stronger certification, uptime, encryption, residency or audit claim than the owning source."
          wideTitle
        />
        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LINKS.map((l) => (
            <li key={l.title} className="flex flex-col rounded-xl border border-[#E3DCC9] bg-white p-5">
              <h3 className="text-base font-bold text-[#1B1B19]">{l.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#56554F]">{l.body}</p>
              <ArrowLink href={l.href} className="mt-auto self-start pt-4">
                {l.label}
              </ArrowLink>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
