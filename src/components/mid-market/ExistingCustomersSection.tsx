import React from "react";
import Link from "next/link";
import { Minus, Plus, RefreshCw, ShieldAlert } from "lucide-react";
import { ACCOUNT_ACTIONS } from "./data";
import { Container, focusRing } from "./shared";

const ICONS = { expand: Plus, reduce: Minus, renew: RefreshCw } as const;

export function ExistingCustomersSection() {
  return (
    <section id="existing-customers" aria-labelledby="mm-existing-title" className="scroll-mt-24 bg-[#143A4A] py-16 sm:py-20">
      <Container>
        <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F0A8A3] sm:text-xs">
          <span aria-hidden="true" className="inline-block h-px w-5 bg-[#F0A8A3]" />
          Existing Customers
        </p>
        <h2
          id="mm-existing-title"
          className="mt-4 text-[30px] font-extrabold leading-[1.1] tracking-[-0.02em] text-white sm:text-4xl lg:text-[40px]"
        >
          Expand, reduce or renew — through your account
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-white/70 sm:text-[17px]">
          Already a customer? You&apos;re routed to a contract-aware account process, not a new-buyer funnel. Your current
          contract and entitlements are authoritative, and nothing here mutates your account.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {ACCOUNT_ACTIONS.map((a) => {
            const Icon = ICONS[a.key];
            return (
              <article key={a.key} className="rounded-xl border border-white/10 bg-white/[0.05] p-5">
                <h3 className="flex items-center gap-3 text-[17px] font-bold text-white">
                  <span className="flex h-8 w-8 items-center justify-center rounded-md bg-white/10">
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </span>
                  {a.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {a.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-sm text-white/75">
                      <span aria-hidden="true" className="h-4 w-4 shrink-0 rounded-full bg-white/15" />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <p className="mt-6 flex items-start gap-2.5 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-[13.5px] leading-relaxed text-white/70">
          <ShieldAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#F0A8A3]" />
          <span>
            No coercive upgrade prompts and no ranking that pushes you up a tier. Security incidents and vulnerability
            disclosure go through{" "}
            <Link href="/contact-support" className={`rounded font-semibold text-white underline underline-offset-2 ${focusRing}`}>
              Support
            </Link>{" "}
            — never a sales form.{" "}
            <Link href="/sign-in" className={`rounded font-semibold text-white underline underline-offset-2 ${focusRing}`}>
              Sign in to your account
            </Link>
            .
          </span>
        </p>
      </Container>
    </section>
  );
}
