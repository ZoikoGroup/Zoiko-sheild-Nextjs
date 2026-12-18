"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { PERSONAS, PERSONA_ROUTE, type Persona } from "./data";
import { ButtonLink, Container, Eyebrow, focusRing } from "./shared";

interface HeroSectionProps {
  persona: Persona;
  onPersonaChange: (p: Persona) => void;
}

export function HeroSection({ persona, onPersonaChange }: HeroSectionProps) {
  const route = PERSONA_ROUTE[persona];

  return (
    <section aria-labelledby="gov-hero-title" className="relative overflow-hidden bg-zoiko-beige py-16 sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[620px] w-[760px] rounded-full opacity-60 blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgba(20,58,74,0.12), rgba(214,63,45,0.08) 55%, transparent 80%)" }}
      />

      <Container className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div>
          <Eyebrow>Government &amp; Regulated</Eyebrow>
          <h1
            id="gov-hero-title"
            className="mt-5 text-[38px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#1B1B19] sm:text-5xl lg:text-[52px]"
          >
            Evaluate security and assurance for regulated operations.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#56554F] sm:text-lg">
            Review the requirements, operating boundaries and evidence your organization needs before committing to a
            service or deployment. We separate what&apos;s requested from what&apos;s verified — and never assume
            eligibility, certification or authority to operate.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="#discuss-requirements">Discuss regulated requirements</ButtonLink>
            <ButtonLink href="#requirements-brief" variant="outline" className="!border-[#1B1B19]/80">
              Build a requirements brief
            </ButtonLink>
          </div>
          <Link
            href="#evidence"
            className={`mt-4 inline-block border-b border-[#1B1B19]/60 pb-0.5 text-sm font-medium text-[#3A3935] transition-colors hover:border-[#D23C3C] hover:text-[#D23C3C] ${focusRing}`}
          >
            Review evidence &amp; trust information
          </Link>

          <p className="mt-6 flex max-w-lg items-start gap-2 text-[13px] leading-relaxed text-[#56554F]">
            <ShieldCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D4F]" />
            No &ldquo;government approved&rdquo; claim, no compliance scoring, no sovereign-hosting promise. Evidence,
            assessment and authorization are shown as separate, accountable steps.
          </p>

          <div className="mt-7 max-w-xl rounded-xl border border-[#E3DCC9] bg-white p-5 shadow-[0_10px_30px_-18px_rgba(20,33,43,0.35)]">
            <fieldset>
              <legend className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#75726A]">I represent a…</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {PERSONAS.map((p) => {
                  const on = p === persona;
                  return (
                    <button
                      key={p}
                      type="button"
                      aria-pressed={on}
                      onClick={() => onPersonaChange(p)}
                      className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-colors ${focusRing} ${
                        on
                          ? "border-[#143A4A] bg-[#143A4A] text-white"
                          : "border-[#DCD6CA] bg-[#F5F3EE] text-[#3A3935] hover:border-[#143A4A]/50"
                      }`}
                    >
                      {p}
                    </button>
                  );
                })}
              </div>
            </fieldset>
            <p className="mt-3 text-[13px] leading-relaxed text-[#75726A]">
              Context sets your route only — it never infers your jurisdiction, obligations or eligibility, and nothing
              is assumed from your location.
            </p>
            <p aria-live="polite" className="mt-3 border-t border-[#ECE7DA] pt-3 text-[13px]">
              <span className="text-[#56554F]">Suggested route: </span>
              <Link
                href={route.href}
                className={`group inline-flex items-center gap-1 font-semibold text-[#C8382F] hover:text-[#9A2620] ${focusRing} rounded`}
              >
                {route.label}
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </p>
          </div>
        </div>

        <figure className="relative mx-auto w-full max-w-[556px] lg:ml-auto">
          <div className="relative aspect-[556/649] overflow-hidden rounded-2xl shadow-[0_20px_45px_-24px_rgba(20,33,43,0.35)] ring-1 ring-black/5">
            <Image
              src="/images/government-regulated/hero-scales-of-justice.webp"
              alt="Bronze statue of Lady Justice holding balanced scales, representing regulated and public-sector accountability"
              fill
              priority
              sizes="(min-width: 1024px) 556px, 100vw"
              className="object-cover"
            />
          </div>
        </figure>
      </Container>
    </section>
  );
}
