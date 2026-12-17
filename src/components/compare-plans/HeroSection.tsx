import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink, Container, Eyebrow, focusRing } from "./shared";

export function HeroSection() {
  return (
    <section aria-labelledby="compare-hero-title" className="relative overflow-hidden bg-[#F5F1EA] py-16 sm:py-20 lg:py-24">
      {/* Soft ambient glow behind the visual — matches the Pricing Overview hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[620px] w-[760px] rounded-full opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(214,63,45,0.18), rgba(31,122,109,0.10) 55%, transparent 80%)",
        }}
      />

      <Container className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-14">
        <div>
          <Eyebrow>Compare plans</Eyebrow>
          <h1
            id="compare-hero-title"
            className="mt-5 text-[38px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#1B1B19] sm:text-5xl lg:text-[54px]"
          >
            Compare the paths, capabilities, and commercial scope actually available to you.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#56554F] sm:text-lg">
            See approved plan differences across coverage, security capabilities, assurance, integrations, deployment,
            support, add-ons, commercial scope, and buyer fit. Prices and entitlements appear only when current for your
            commercial context.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#plans">Start Comparison</ButtonLink>
            <ButtonLink href="/estimate-your-cost" variant="outline">
              Estimate Your Cost
            </ButtonLink>
          </div>
          <Link
            href="/pricing"
            className={`mt-5 inline-block border-b border-[#1B1B19]/60 pb-0.5 text-sm font-medium text-[#3A3935] transition-colors hover:border-[#D23C3C] hover:text-[#D23C3C] ${focusRing}`}
          >
            Not sure where to start? View Overview
          </Link>
        </div>

        <figure className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
          <div className="relative aspect-[516/422] overflow-hidden rounded-2xl shadow-[0_20px_45px_-24px_rgba(20,33,43,0.3)] ring-1 ring-black/5">
            <Image
              src="/images/compare-plans/hero-leaders-comparing-plans.webp"
              alt="Security and procurement leaders celebrating after comparing plan options"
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
