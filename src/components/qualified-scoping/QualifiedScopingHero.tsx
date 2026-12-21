import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Info } from "lucide-react";
import { Container, btnOutline, btnPrimary } from "./shared";

export default function QualifiedScopingHero() {
  return (
    <section
      aria-labelledby="qualified-scoping-hero-title"
      className="bg-gradient-to-br from-[#FFFFFF] via-[#FAF9F6] to-[#F3F1EC] py-14 sm:py-16 lg:py-20"
    >
      <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
        <div>
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#D63A3A]">Enterprise</p>
          <h1
            id="qualified-scoping-hero-title"
            className="mt-4 text-[32px] sm:text-[40px] lg:text-[44px] font-extrabold leading-[1.1] tracking-tight text-[#14191E]"
          >
            Custom scope for complex requirements
          </h1>
          <p className="mt-5 max-w-[480px] text-base sm:text-[17px] leading-relaxed text-[#4B5359]">
            Build a credible, non-binding scope, see what&apos;s known and what needs validation, and enter a qualified
            conversation with the right owner — before you share contact details.
          </p>

          <p className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#EAD9A8] bg-[#FBF3DC] px-3.5 py-1.5 text-xs font-semibold text-[#7A5A12]">
            <Info aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
            A scope brief is non-binding — not a quote, order or feature guarantee.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#scope-brief" className={btnPrimary}>
              Build scope brief
            </a>
            <Link href="/compare-plans" className={btnOutline}>
              Compare Plans
            </Link>
            <a href="#discuss-requirements" className={btnOutline}>
              Discuss requirements
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-[#E4DED3] shadow-[0_18px_40px_rgba(20,25,30,0.12)]">
          <Image
            src="/images/qualified-scoping/hero-team-scoping-session.webp"
            alt="An enterprise team mapping security requirements on a glass wall during a scoping session"
            width={524}
            height={407}
            priority
            sizes="(min-width: 1024px) 524px, 100vw"
            className="h-auto w-full object-cover"
          />
        </div>
      </Container>
    </section>
  );
}
