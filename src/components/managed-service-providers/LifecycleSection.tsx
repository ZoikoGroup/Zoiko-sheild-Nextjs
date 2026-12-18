import React from "react";
import Link from "next/link";
import { ShieldAlert, TriangleAlert, User } from "lucide-react";
import { LIFECYCLE, LIFECYCLE_ROUTES } from "./data";
import { Container, GateTrack, SectionHeading, focusRing } from "./shared";

const ROUTE_ICONS = { existing: User, support: ShieldAlert } as const;

export function LifecycleSection() {
  return (
    <section aria-labelledby="msp-lifecycle-title" className="bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="msp-lifecycle-title"
          eyebrow="Provider & Client Lifecycle"
          title="From evaluation to exit — each gate has an owner"
          intro="No stage on this page provisions, connects, grants or bills. Onboarding, change and offboarding are account-specific and require the affected client's approval."
        />

        <h3 className="sr-only">Lifecycle stages</h3>
        <div className="mt-10">
          <GateTrack steps={LIFECYCLE} label="Provider and client lifecycle" gateNote="requires the affected client's approval" />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {LIFECYCLE_ROUTES.map((r) => {
            const Icon = ROUTE_ICONS[r.key];
            return (
              <article key={r.key} className="rounded-xl border border-[#143A4A]/70 bg-white/40 p-6">
                <h3 className="flex items-center gap-3 text-[17px] font-bold text-[#143A4A]">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white">
                    <Icon aria-hidden="true" className="h-4 w-4 text-[#3A3935]" />
                  </span>
                  {r.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {r.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-sm text-[#56554F]">
                      <span aria-hidden="true" className="h-4 w-4 shrink-0 rounded-full bg-[#8A8C91]" />
                      {p}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 border-t border-[#E3DCC9] pt-3 text-[13px]">
                  {r.links.map((l) => (
                    <Link
                      key={l.label}
                      href={l.href}
                      className={`rounded font-semibold text-[#C8382F] hover:text-[#9A2620] ${focusRing}`}
                    >
                      {l.label}
                    </Link>
                  ))}
                </p>
              </article>
            );
          })}
        </div>

        <p
          role="note"
          className="mt-5 flex items-start gap-2.5 rounded-lg border border-[#143A4A]/70 px-4 py-3 text-[13.5px] text-[#56554F]"
        >
          <TriangleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#D23C3C]" />
          A submission produces a durable received / pending state — never program acceptance, a grant, or a connected
          tenant.
        </p>
      </Container>
    </section>
  );
}
