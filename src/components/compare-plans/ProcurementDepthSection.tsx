import React from "react";
import { Container, SectionHeading } from "./shared";

const CARDS = [
  {
    category: "Assurance & compliance",
    title: "Evidence & framework support",
    body: "Compare continuous control testing, evidence collection and lineage, framework mapping, and audit export.",
    points: [
      "Framework mapping capability — frameworks may require qualification",
      "Audit packages in approved formats and limits",
      "Regulatory packs treated as add-on / qualified — no certification implication",
    ],
  },
  {
    category: "Integrations & developer surface",
    title: "Connectors, API & webhooks",
    body: "Standard connectors are counted only from the current Integration Registry; custom work carries qualification.",
    points: [
      "Identity, endpoint, cloud, SIEM, ticketing categories",
      "API & webhook availability and limits where approved",
      "SSO / SCIM and private connectivity shown with dependencies",
    ],
  },
  {
    category: "Deployment & data",
    title: "Tenancy, residency & keys",
    body: "Only actually supported modes render; residency is a region / contract qualification, never a blanket claim.",
    points: [
      "Shared / dedicated / isolated only if approved",
      "Encryption & key-control options that are verified",
      "Retention base vs add-on / custom only when commercial",
    ],
  },
  {
    category: "Admin, governance & AI",
    title: "Roles, approvals & AI boundaries",
    body: "AI-assisted features show approved capability and boundary only — a higher plan is not \"more autonomous\" without substantiation.",
    points: [
      "RBAC, approval workflows, dual control where supported",
      "Audit history scope / retention where commercial",
      "Exact authority model for any autonomous action",
    ],
  },
  {
    category: "Support & services",
    title: "Channels, coverage & SLAs",
    body: "Support is compared by actual entitlements — never a generic \"Priority Support\" label.",
    points: [
      "Channels & coverage hours that entitlement supports",
      "Response targets with linked severity definitions",
      "Managed incident-response service separated from product support",
    ],
  },
  {
    category: "Add-ons",
    title: "Eligibility & purpose",
    body: "The page shows eligibility and high-level purpose; full detail lives on Add-ons.",
    points: [
      "Eligible plans and required base capability",
      "Commercial state: included / optional / quote / unavailable",
      "Market & deployment constraints noted",
    ],
  },
];

export function ProcurementDepthSection() {
  return (
    <section aria-labelledby="procurement-depth-title" className="bg-[#F5F1EA] py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="procurement-depth-title"
          eyebrow="Procurement depth"
          title="Everything a buyer needs to qualify a path"
          intro="Decision-level rows expand into exact limits, dependencies, availability, and source dates — accessible without hover."
        />
        <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((c) => (
            <li key={c.title} className="rounded-2xl border border-[#E6E1D6] bg-white p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#C8382F]">{c.category}</p>
              <h3 className="mt-2 text-lg font-extrabold tracking-tight text-[#1B1B19]">{c.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#56554F]">{c.body}</p>
              <ul className="mt-4 space-y-2">
                {c.points.map((p) => (
                  <li key={p} className="flex gap-2.5 text-sm leading-snug text-[#3A3935]">
                    <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D23C3C]" />
                    {p}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
