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
    <section aria-labelledby="mm-hero-title" className="relative overflow-hidden bg-zoiko-beige py-16 sm:py-20 lg:py-24">
      <Container className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div>
          <Eyebrow>Mid-Market</Eyebrow>
          <h1
            id="mm-hero-title"
            className="mt-5 text-[38px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#1B1B19] sm:text-5xl lg:text-[52px]"
          >
            Security for organizations entering their next stage of growth.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#56554F] sm:text-lg">
            Coordinate a growing mix of teams, environments and control requirements. Explore the right scope and
            operating path before committing — and evaluate coexistence before any replacement.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="/compare-plans?source=mid-market">Compare suitable plans</ButtonLink>
            <ButtonLink href="#growth-brief" variant="outline">
              Build a growth scope brief
            </ButtonLink>
          </div>
          <Link
            href="#discuss-requirements"
            className={`mt-4 inline-block border-b border-[#1B1B19]/60 pb-0.5 text-sm font-medium text-[#3A3935] transition-colors hover:border-[#D23C3C] hover:text-[#D23C3C] ${focusRing}`}
          >
            Discuss requirements
          </Link>

          <p className="mt-6 flex max-w-lg items-start gap-2 text-[13px] leading-relaxed text-[#56554F]">
            <ShieldCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D4F]" />
            Explore anonymously first. No employee threshold, no &ldquo;mid-market tier,&rdquo; and an emerging control
            need never means a capability already exists or must be purchased.
          </p>

          <div className="mt-7 max-w-xl rounded-xl border border-[#E3DCC9] bg-white p-5 shadow-[0_10px_30px_-18px_rgba(20,33,43,0.35)]">
            <fieldset>
              <legend className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#75726A]">
                Is your operating scope changing?
              </legend>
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
              Context sets your route only — no company size or market is assumed, and nothing is inferred from your
              domain.
            </p>
            <p aria-live="polite" className="mt-3 border-t border-[#ECE7DA] pt-3 text-[13px]">
              <span className="text-[#56554F]">Suggested route: </span>
              <Link
                href={route.href}
                className={`group inline-flex items-center gap-1 rounded font-semibold text-[#C8382F] hover:text-[#9A2620] ${focusRing}`}
              >
                {route.label}
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </p>
          </div>
        </div>

        <figure className="relative mx-auto w-full max-w-[556px] lg:ml-auto">
          <div className="relative aspect-[556/650] overflow-hidden rounded-2xl shadow-[0_20px_45px_-24px_rgba(20,33,43,0.35)] ring-1 ring-black/5">
            <Image
              src="/images/mid-market/hero-growing-team-conference-room.webp"
              alt="Team member in a conference room set up with laptops for several groups coordinating their work"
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
