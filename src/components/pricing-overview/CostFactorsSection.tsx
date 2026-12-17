import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Container, SectionHeading } from "./shared";

type Kind = "fixed" | "scoped" | "usage" | "oneTime" | "optional";

const kinds: Record<Kind, { label: string; dot: string; chip: string; legendText: string }> = {
  fixed: { label: "Fixed", dot: "bg-[#5F6B73]", chip: "bg-[#EDEAE4] text-[#4A555C]", legendText: "text-[#14212B]" },
  scoped: { label: "Scoped", dot: "bg-[#D63F2D]", chip: "bg-[#FBE3DF] text-[#B0322A]", legendText: "text-[#B0322A]" },
  usage: { label: "Usage-linked", dot: "bg-[#1F7A6D]", chip: "bg-[#DDF0EC] text-[#1F7A6D]", legendText: "text-[#1F7A6D]" },
  oneTime: { label: "One-time", dot: "bg-[#C08A1E]", chip: "bg-[#F7EBCF] text-[#8F6513]", legendText: "text-[#8F6513]" },
  optional: { label: "Optional service", dot: "bg-[#7E57C2]", chip: "bg-[#ECE3F7] text-[#6A44AE]", legendText: "text-[#6A44AE]" },
};

interface Factor {
  title: string;
  kind: Kind;
  chipLabel: string;
  body: string;
  links: { label: string; href: string }[];
}

const factors: Factor[] = [
  {
    title: "Protected scope",
    kind: "scoped",
    chipLabel: "Scoped",
    body: "Users, identities, endpoints, cloud environments, or workloads — the billable units that are commercially relevant to your deployment.",
    links: [
      { label: "How Pricing Works", href: "/how-pricing-works" },
      { label: "Estimate", href: "/estimate-your-cost" },
    ],
  },
  {
    title: "Capabilities",
    kind: "scoped",
    chipLabel: "Scoped",
    body: "The platform domains, modules, and plan entitlements you select for your program.",
    links: [
      { label: "Features", href: "/pricing-features" },
      { label: "Compare Plans", href: "/compare-plans" },
    ],
  },
  {
    title: "Add-ons",
    kind: "optional",
    chipLabel: "Optional",
    body: "Optional capabilities and services beyond the base plan, added when the need arises.",
    links: [{ label: "Add-ons", href: "/pricing-add-ons" }],
  },
  {
    title: "Data & usage",
    kind: "usage",
    chipLabel: "Usage-linked",
    body: "Ingestion, retention, or API/event volume — only where Zoiko Shield pricing actually uses them.",
    links: [{ label: "How Pricing Works", href: "/how-pricing-works" }],
  },
  {
    title: "Integrations & deployment",
    kind: "oneTime",
    chipLabel: "One-time",
    body: "Standard versus assisted or custom integration and deployment complexity.",
    links: [
      { label: "Estimate", href: "/estimate-your-cost" },
      { label: "Enterprise", href: "/pricing/enterprise" },
    ],
  },
  {
    title: "Assurance & governance",
    kind: "scoped",
    chipLabel: "Scoped",
    body: "Framework, evidence, audit, and reporting complexity — where it's commercially relevant.",
    links: [
      { label: "Estimate", href: "/estimate-your-cost" },
      { label: "Enterprise", href: "/pricing/enterprise" },
    ],
  },
  {
    title: "Support & services",
    kind: "optional",
    chipLabel: "Optional",
    body: "Support level, onboarding, advisory, or managed services — only if your commercial model includes them.",
    links: [
      { label: "Enterprise", href: "/pricing/enterprise" },
      { label: "Sales", href: "/contact" },
    ],
  },
];

function FactorLinks({ links }: { links: Factor["links"] }) {
  return (
    <p className="mt-2.5 flex flex-wrap items-center gap-1 text-[13px] font-semibold text-[#C2382B]">
      {links.map((l, i) => (
        <React.Fragment key={l.href + l.label}>
          {i > 0 && <span aria-hidden="true">/</span>}
          <Link href={l.href} className="hover:text-[#97261C] hover:underline">
            {l.label}
          </Link>
        </React.Fragment>
      ))}
      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
    </p>
  );
}

export function CostFactorsSection() {
  return (
    <section aria-labelledby="cost-factors-title" className="bg-[#EFE7DD] py-20 lg:py-24">
      <Container>
        <SectionHeading
          id="cost-factors-title"
          index="04"
          label="What shapes your cost"
          title="The factors that move your price — in about 30 seconds"
          intro="A quick preview of what drives cost. For the full mechanics, scoping, and predictable-vs-variable detail, see How Pricing Works."
        />

        <ul aria-label="Cost driver types" className="mt-8 flex flex-wrap gap-2.5">
          {(Object.keys(kinds) as Kind[]).map((k) => (
            <li
              key={k}
              className={`inline-flex items-center gap-2 rounded-full border border-[#DCCFBF] bg-[#FDFBF7] px-3 py-1.5 text-xs font-semibold ${kinds[k].legendText}`}
            >
              <span aria-hidden="true" className={`h-2 w-2 rounded-full ${kinds[k].dot}`} />
              {kinds[k].label}
            </li>
          ))}
        </ul>

        <ol className="mt-10 grid grid-cols-1 gap-x-14 gap-y-9 md:grid-cols-2">
          {factors.map((f, i) => (
            <li key={f.title} className="grid grid-cols-[28px_1fr] gap-x-3">
              <span className="pt-1 font-jetbrains text-sm text-[#7A858C]">{i + 1}</span>
              <div>
                <h3 className="flex flex-wrap items-center gap-2.5 font-hanken text-lg font-bold text-[#14212B]">
                  {f.title}
                  <span
                    className={`rounded px-1.5 py-0.5 font-jetbrains text-[10px] font-bold uppercase tracking-wider ${kinds[f.kind].chip}`}
                  >
                    {f.chipLabel}
                  </span>
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#5F6B73]">{f.body}</p>
                <FactorLinks links={f.links} />
              </div>
            </li>
          ))}
          <li className="grid grid-cols-[28px_1fr] gap-x-3">
            <span
              aria-hidden="true"
              className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-md bg-[#FBE3DF] text-[#C2382B]"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
            <div>
              <h3 className="font-hanken text-lg font-bold text-[#14212B]">Want the full mechanics?</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-[#5F6B73]">
                How Pricing Works explains scoping, predictable vs variable components, and the quote process in depth.
              </p>
              <FactorLinks links={[{ label: "Read How Pricing Works", href: "/how-pricing-works" }]} />
            </div>
          </li>
        </ol>

        <div className="mt-10 flex items-start gap-3 rounded-xl border border-[#BFDDD6] bg-[#E3F1EE] px-5 py-4 text-[15px] leading-relaxed text-[#1B5E54]">
          <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2.5} />
          <p>
            We only show a cost driver when it genuinely applies to Zoiko Shield pricing. If a factor like usage-based
            billing isn&apos;t part of the model, it won&apos;t appear here.
          </p>
        </div>
      </Container>
    </section>
  );
}
