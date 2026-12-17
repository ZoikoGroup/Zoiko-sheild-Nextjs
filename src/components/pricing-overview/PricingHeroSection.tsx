import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { ButtonLink, Container, SectionEyebrow } from "./shared";

const assurances = [
  "No lead gate before pricing education",
  "Transparent units & cost drivers",
  "No hidden fees or fake scarcity",
];

export function PricingHeroSection() {
  return (
    <section
      aria-labelledby="pricing-hero-title"
      className="relative overflow-hidden bg-[#F5F1EA] py-16 sm:py-20 lg:py-24"
    >
      {/* Soft ambient glow behind the visual */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[620px] w-[760px] rounded-full opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(214,63,45,0.18), rgba(31,122,109,0.10) 55%, transparent 80%)",
        }}
      />

      <Container className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div>
          <SectionEyebrow index="01" label="Plans & Pricing · Overview" />
          <h1
            id="pricing-hero-title"
            className="mt-5 font-hanken text-[40px] font-extrabold leading-[1.04] tracking-tight text-[#14212B] sm:text-5xl lg:text-[56px]"
          >
            Security pricing you can <span className="text-[#D63F2D]">understand</span> before you talk to sales.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5F6B73] sm:text-lg">
            Choose the security operating model, capabilities, and scale that fit your environment — then validate cost
            with transparent tools and an authoritative quote.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/compare-plans" arrow>
              Compare plans
            </ButtonLink>
            <ButtonLink href="/estimate-your-cost" variant="secondary">
              Estimate your cost
            </ButtonLink>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {assurances.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-[#5F6B73]">
                <Check aria-hidden="true" className="h-4 w-4 text-[#1F7A6D]" strokeWidth={2.5} />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <figure className="relative">
          <div className="relative aspect-[527/395] overflow-hidden rounded-2xl shadow-[0_24px_60px_-20px_rgba(20,33,43,0.45)] ring-1 ring-black/5">
            <Image
              src="/images/pricing/hero-soc-analysts.webp"
              alt="Two security analysts reviewing plan options on a laptop in a security operations center"
              fill
              priority
              sizes="(min-width: 1024px) 540px, 100vw"
              className="object-cover"
            />
            <span className="absolute right-4 top-4 rounded-md bg-[#D63F2D] px-3 py-1.5 font-jetbrains text-[11px] font-bold uppercase tracking-widest text-white">
              Governed AI
            </span>
            <figcaption className="absolute bottom-4 left-4 rounded-md bg-[#14212B]/85 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
              Security operations &amp; continuous assurance
            </figcaption>
          </div>
        </figure>
      </Container>
    </section>
  );
}
