import React from "react";
import { Info } from "lucide-react";
import { ArrowLink, Container, SectionHeading } from "./shared";

type TagTone = "plan" | "self" | "neutral";

interface PathCard {
  kicker: string;
  title: string;
  body: string;
  tag?: { label: string; tone: TagTone };
  link: { label: string; href: string };
}

const tagStyles: Record<TagTone, string> = {
  plan: "bg-[#F8E1DD] text-[#B0322A]",
  self: "bg-[#DDF0EC] text-[#1F7A6D]",
  neutral: "bg-[#EFE7DD] text-[#5F6B73]",
};

const cards: PathCard[] = [
  {
    kicker: "Commercial plan",
    title: "Choose a plan",
    body: "Select the plan and entitlement set that matches the capabilities and scale your environment needs.",
    tag: { label: "Plan", tone: "plan" },
    link: { label: "Compare Plans", href: "/compare-plans" },
  },
  {
    kicker: "Operating model",
    title: "Self-directed platform",
    body: "Run Zoiko Shield with your own security and compliance team, using the platform directly.",
    tag: { label: "Self-directed", tone: "self" },
    link: { label: "Features & plan comparison", href: "/pricing-features" },
  },
  {
    kicker: "Operating model",
    title: "Managed Defense",
    body: "Managed detection, investigation, and governed response — where commercially available for your scope.",
    tag: { label: "Service · sales-assisted", tone: "neutral" },
    link: { label: "Explore managed path", href: "/managed-defense" },
  },
  {
    kicker: "Operating model",
    title: "Continuous Assurance",
    body: "Control monitoring and evidence workflows, delivered as the current service or platform path.",
    tag: { label: "Service / platform", tone: "neutral" },
    link: { label: "See relevant plan & features", href: "/continuous-assurance" },
  },
  {
    kicker: "Operating model",
    title: "vCISO / Advisory",
    body: "Advisory scope with a named cadence and authority — where commercially offered.",
    tag: { label: "Advisory · sales-assisted", tone: "neutral" },
    link: { label: "Talk to sales", href: "/contact" },
  },
  {
    kicker: "Not sure yet?",
    title: "Let scope guide you",
    body: "Answer a few questions about your environment and we'll point you to the right next step — no contact details required to start.",
    link: { label: "Open estimator", href: "/estimate-your-cost" },
  },
];

export function ChooseYourPathSection() {
  return (
    <section aria-labelledby="choose-path-title" className="bg-[#EFE7DD] py-20 lg:py-24">
      <Container>
        <SectionHeading
          id="choose-path-title"
          index="02"
          label="Choose your path"
          title="How you operate is separate from what you buy"
          intro="Your commercial plan defines your entitlements. Your operating model defines how your team runs Zoiko Shield day to day. Pick the combination that fits — they're chosen independently."
        />

        <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-[#5F6B73]">
          <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${tagStyles.plan}`}>Commercial plan</span>
          <span>= what your entitlement includes</span>
          <span aria-hidden="true" className="text-[#C9BBA9]">·</span>
          <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${tagStyles.self}`}>Operating model</span>
          <span>= how you run it</span>
        </div>

        <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <li
              key={card.title}
              className="flex flex-col rounded-xl border border-[#EADFD3] bg-[#FDFBF7] p-6 shadow-[0_1px_2px_rgba(20,33,43,0.04)] transition-shadow hover:shadow-md"
            >
              <p className="font-jetbrains text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7A858C]">
                {card.kicker}
              </p>
              <h3 className="mt-2 font-hanken text-xl font-bold text-[#14212B]">{card.title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#5F6B73]">{card.body}</p>
              {card.tag && (
                <span
                  className={`mt-4 inline-flex w-fit rounded-full px-2.5 py-1 text-xs font-semibold ${tagStyles[card.tag.tone]}`}
                >
                  {card.tag.label}
                </span>
              )}
              <ArrowLink href={card.link.href} className="mt-5">
                {card.link.label}
              </ArrowLink>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#EBC9C4] bg-[#F8E4E2] px-5 py-4 text-sm leading-relaxed text-[#8A2A22]">
          <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            <strong className="font-semibold">Operating models are not plans.</strong> Managed Defense, Continuous
            Assurance, and Advisory describe how you operate — they appear as plans only where the commercial catalog
            explicitly defines them as such.
          </p>
        </div>
      </Container>
    </section>
  );
}
