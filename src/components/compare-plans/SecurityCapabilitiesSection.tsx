import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { ButtonLink, Container, SectionHeading } from "./shared";

const POINTS = [
  "Response shown as read-only, governed action, or managed — never a vague label.",
  "A connector being supported does not mean it's commercially included in every plan.",
  "Tooling that supports assurance is never labeled \"SOC 2 / HIPAA / DORA compliant.\"",
];

export function SecurityCapabilitiesSection() {
  return (
    <section aria-labelledby="security-capabilities-title" className="bg-[#F5F3EE] py-16 sm:py-20">
      <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <SectionHeading
            id="security-capabilities-title"
            eyebrow="Security capabilities"
            title="Compare capability groups at decision level"
            intro="The matrix compares detection, investigation, response, identity, endpoint, cloud, and reporting at the depth needed to choose — then each row links to Features filtered to that capability for full technical detail."
          />
          <ul className="mt-6 space-y-3">
            {POINTS.map((p) => (
              <li key={p} className="flex gap-3 text-[15px] leading-snug text-[#3A3935]">
                <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D4F]" strokeWidth={2.25} />
                {p}
              </li>
            ))}
          </ul>
          <ButtonLink href="/pricing-features" variant="outline" arrow className="mt-8">
            View Features
          </ButtonLink>
        </div>

        <div className="relative aspect-[550/436] overflow-hidden rounded-2xl shadow-[0_20px_45px_-24px_rgba(20,33,43,0.3)]">
          <Image
            src="/images/compare-plans/security-analyst-dashboards.webp"
            alt="Security operations analyst reviewing continuous assurance and detection dashboards"
            fill
            sizes="(min-width: 1024px) 570px, 100vw"
            className="object-cover"
          />
        </div>
      </Container>
    </section>
  );
}
