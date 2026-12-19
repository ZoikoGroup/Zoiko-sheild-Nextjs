import React from "react";
import Link from "next/link";
import { Container, SectionHeading, focusRing } from "./shared";

const STAGES = [
  { title: "Catalog active", body: "A public integration record exists.", limit: "Not proof of entitlement or connection." },
  { title: "Connection authorized", body: "Authorization is valid.", limit: "Not proof of health." },
  { title: "Connection healthy", body: "Health checks pass.", limit: "Not proof data is current." },
  { title: "Data current", body: "Freshness expectation met.", limit: "Not a latency SLA." },
];

export function IntegrationsSection() {
  return (
    <section aria-labelledby="features-integrations-title" className="bg-[#F5F3EE] py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="features-integrations-title"
          eyebrow="Integrations & data sources"
          title="Connected is not the same as current"
          intro={
            <>
              Connecting a system does not activate every capability, prove source truth, or imply &quot;works with
              everything.&quot; Each distinction below is shown separately — never collapsed.
            </>
          }
        />
        <ol className="mt-8 grid grid-cols-1 overflow-hidden rounded-xl border border-[#E3DCC9] bg-white sm:grid-cols-2 lg:grid-cols-4">
          {STAGES.map((s, i) => (
            <li
              key={s.title}
              className="border-[#E3DCC9] p-5 max-sm:[&:not(:first-child)]:border-t sm:max-lg:[&:nth-child(n+3)]:border-t sm:max-lg:[&:nth-child(even)]:border-l lg:[&:not(:first-child)]:border-l"
            >
              <span
                aria-hidden="true"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-[#143A4A] text-xs font-bold text-white"
              >
                {i + 1}
              </span>
              <h3 className="mt-4 text-base font-bold text-[#1B1B19]">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#56554F]">{s.body}</p>
              <p className="mt-3 text-xs font-semibold text-[#A8730F]">{s.limit}</p>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-sm leading-relaxed text-[#56554F]">
          Where no approved connector exists, integration-dependent behavior stays unavailable or conditional — the page
          shows the required source category, not an invented vendor.{" "}
          <Link
            href="/integration-catalog"
            className={`rounded font-semibold text-[#C8382F] hover:text-[#9A2620] ${focusRing}`}
          >
            View the Integration Registry →
          </Link>
        </p>
      </Container>
    </section>
  );
}
