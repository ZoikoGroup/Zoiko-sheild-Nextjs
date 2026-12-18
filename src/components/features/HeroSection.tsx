import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { ButtonLink, Container, Eyebrow, focusRing } from "./shared";

export function HeroSection() {
  return (
    <section aria-labelledby="features-hero-title" className="relative overflow-hidden bg-[#F5F1EA] py-16 sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[620px] w-[760px] rounded-full opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(214,63,45,0.18), rgba(31,122,109,0.10) 55%, transparent 80%)",
        }}
      />

      <Container className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div>
          <Eyebrow>Features</Eyebrow>
          <h1
            id="features-hero-title"
            className="mt-5 text-[38px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#1B1B19] sm:text-5xl lg:text-[54px]"
          >
            See what the platform does — and the boundary attached to every capability.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#56554F] sm:text-lg">
            Explore current capabilities across evidence, control assurance, security operations, governed AI,
            integrations, administration and reporting. Every feature shows its state, prerequisites, authority and
            limitations.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <ButtonLink href="#feature-finder">Explore Features</ButtonLink>
            <ButtonLink href="/compare-plans" variant="outline">
              Compare Plans
            </ButtonLink>
            <Link
              href="/platform-overview"
              className={`border-b border-[#1B1B19]/60 pb-0.5 text-sm font-medium text-[#3A3935] transition-colors hover:border-[#D23C3C] hover:text-[#D23C3C] ${focusRing}`}
            >
              Explore the Platform
            </Link>
          </div>

          <p className="mt-6 flex max-w-lg items-start gap-2 text-[13px] leading-relaxed text-[#56554F]">
            <ShieldCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D4F]" />
            Conditional, preview, restricted and unavailable capabilities are labeled — never presented as shipped
            features.
          </p>
        </div>

        <figure className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
          <div className="relative aspect-[593/513] overflow-hidden rounded-2xl shadow-[0_20px_45px_-24px_rgba(20,33,43,0.3)] ring-1 ring-black/5">
            <Image
              src="/images/features/hero-team-inspecting-capabilities.webp"
              alt="Security and compliance team inspecting platform capabilities, evidence and decision records"
              fill
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
        </figure>
      </Container>
    </section>
  );
}
