import React from "react";
import { Info } from "lucide-react";
import { ArrowLink, ButtonLink, Container, SectionHeading } from "./shared";

type Badge = "Add-on" | "Service" | "Beta";

const badgeStyles: Record<Badge, string> = {
  "Add-on": "bg-[#EFE7DD] text-[#5F6B73]",
  Service: "bg-[#EFE7DD] text-[#5F6B73]",
  Beta: "bg-[#F7EBCF] text-[#8F6513]",
};

const addOns: {
  title: string;
  badge: Badge;
  body: string;
  meta: [string, string][];
  link: { label: string; href: string };
}[] = [
  {
    title: "Extended data retention",
    badge: "Add-on",
    body: "Longer evidence and event retention for audit and investigation needs.",
    meta: [
      ["Eligibility", "Most plans"],
      ["Depends on", "Base plan data scope"],
      ["Pricing", "See Add-ons"],
    ],
    link: { label: "See Add-ons", href: "/pricing-add-ons" },
  },
  {
    title: "Advanced integrations",
    badge: "Add-on",
    body: "Assisted or custom connectors for complex or specialized environments.",
    meta: [
      ["Eligibility", "Plan-dependent"],
      ["Depends on", "Deployment scope"],
      ["Pricing", "Get estimate"],
    ],
    link: { label: "Get estimate", href: "/estimate-your-cost" },
  },
  {
    title: "Managed response",
    badge: "Service",
    body: "Add governed, managed investigation and response to your operating model.",
    meta: [
      ["Eligibility", "Sales-assisted"],
      ["Depends on", "Scope & region"],
      ["Pricing", "Contact sales"],
    ],
    link: { label: "Talk to sales", href: "/contact" },
  },
  {
    title: "Advisory hours",
    badge: "Beta",
    body: "Named advisory cadence for program design and framework readiness.",
    meta: [
      ["Eligibility", "Restricted / beta"],
      ["Depends on", "Availability"],
      ["Pricing", "Not yet GA"],
    ],
    link: { label: "Register interest", href: "/contact" },
  },
];

export function AddOnsExpansionSection() {
  return (
    <section aria-labelledby="addons-title" className="bg-[#EFE7DD] py-20 lg:py-24">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="addons-title"
            index="06"
            label="Add-ons & expansion"
            title="Extend your program when the need changes"
            intro="Optional capabilities and services beyond your base plan. Already a customer? Expansion uses your account context — no need to re-enter company data."
          />
          <ButtonLink href="/pricing-add-ons" variant="secondary" arrow className="shrink-0">
            Explore all add-ons
          </ButtonLink>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {addOns.map((a) => (
            <li key={a.title} className="flex flex-col rounded-xl border border-[#EADFD3] bg-[#FDFBF7] p-6">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-hanken text-lg font-bold leading-snug text-[#14212B]">{a.title}</h3>
                <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${badgeStyles[a.badge]}`}>
                  {a.badge}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#5F6B73]">{a.body}</p>
              <dl className="mt-4 grid grid-cols-[92px_1fr] gap-x-3 gap-y-2 text-[13px]">
                {a.meta.map(([k, v]) => (
                  <React.Fragment key={k}>
                    <dt className="text-[#7A858C]">{k}</dt>
                    <dd className="text-[#14212B]">{v}</dd>
                  </React.Fragment>
                ))}
              </dl>
              <ArrowLink href={a.link.href} className="mt-auto pt-5">
                {a.link.label}
              </ArrowLink>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#EBC9C4] bg-[#F8E4E2] px-5 py-4 text-[15px] leading-relaxed text-[#8A2A22]">
          <Info aria-hidden="true" className="mt-1 h-4 w-4 shrink-0" />
          <p>
            Add-ons are never shown as mandatory upgrades. Eligibility, plan dependencies, and beta/restricted status are
            disclosed before any action — and reducing or removing an add-on is always a transparent, findable account
            route.
          </p>
        </div>
      </Container>
    </section>
  );
}
