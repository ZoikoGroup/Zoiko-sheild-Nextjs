import React from "react";
import Image from "next/image";
import { ButtonLink, Container, SectionHeading } from "./shared";

export function DeploymentDataSection() {
  return (
    <section aria-labelledby="deployment-data-title" className="bg-[#F5F3EE] py-16 sm:py-20">
      <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="relative order-last aspect-[550/436] overflow-hidden rounded-2xl shadow-[0_20px_45px_-24px_rgba(20,33,43,0.3)] lg:order-first">
          <Image
            src="/images/compare-plans/secure-data-center.webp"
            alt="Secure data center aisle representing deployment and data residency options"
            fill
            sizes="(min-width: 1024px) 570px, 100vw"
            className="object-cover"
          />
        </div>

        <div>
          <SectionHeading
            id="deployment-data-title"
            eyebrow="Deployment & data"
            title="Defensible deployment, qualified honestly"
            intro="Tenant model, residency, encryption, and recovery are compared only where options are verified and approved for your region and contract. Qualification items are flagged — never assumed into a checkmark."
          />
          <ButtonLink href="/architecture" variant="outline" arrow className="mt-8">
            Talk to Architecture
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
