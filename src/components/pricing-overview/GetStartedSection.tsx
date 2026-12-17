import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLink, Container, SectionHeading } from "./shared";

const steps = [
  {
    title: "Compare options",
    body: "See what's included across plans.",
    primary: { label: "Compare Plans", href: "/compare-plans" },
    secondary: { label: "explore Features", href: "/pricing-features" },
  },
  {
    title: "Get a number",
    body: "Build a scope-based estimate.",
    primary: { label: "Estimate Your Cost", href: "/estimate-your-cost" },
    secondary: { label: "read the Pricing FAQ", href: "/pricing-faq" },
  },
  {
    title: "Build a business case",
    body: "Quantify value and total cost.",
    primary: { label: "ROI Calculator", href: "/roi-calculator" },
    secondary: { label: "view Total Cost of Ownership", href: "/total-cost-of-ownership" },
  },
  {
    title: "Complex enterprise",
    body: "Scale, governance, procurement.",
    primary: { label: "Explore Enterprise", href: "/pricing/enterprise" },
    secondary: { label: "talk to sales", href: "/contact" },
  },
  {
    title: "Existing customer",
    body: "Expand, add-ons, or account.",
    primary: { label: "Plan Expansion", href: "/pricing-add-ons" },
    secondary: { label: "contact your account team", href: "/contact-support" },
  },
];

export function GetStartedSection() {
  return (
    <section aria-labelledby="get-started-title" className="relative isolate overflow-hidden bg-[#13212B] py-20 lg:py-24">
      <Image
        src="/images/pricing/get-started-earth-bg.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover opacity-40"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-[#13212B]/80 via-[#13212B]/70 to-[#13212B]/85" />

      <Container>
        <SectionHeading
          id="get-started-title"
          index="15"
          label="Get started"
          title="Pick the next step that fits where you are"
          intro="Understandable before a sales call, specific when it can be, honest when it must be custom."
          dark
        />

        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s) => (
            <li
              key={s.title}
              className="flex flex-col rounded-xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-sm transition-colors hover:bg-white/[0.09]"
            >
              <h3 className="font-hanken text-base font-bold text-white">{s.title}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-white/65">{s.body}</p>
              <ArrowLink href={s.primary.href} dark className="mt-5">
                {s.primary.label}
              </ArrowLink>
              <p className="mt-3 text-xs leading-relaxed text-white/55">
                or{" "}
                <Link href={s.secondary.href} className="underline-offset-2 hover:text-white hover:underline">
                  {s.secondary.label}
                </Link>
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
