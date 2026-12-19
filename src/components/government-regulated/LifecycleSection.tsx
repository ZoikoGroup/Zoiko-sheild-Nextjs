import React from "react";
import Link from "next/link";
import { ShieldAlert, TriangleAlert, User } from "lucide-react";
import { LIFECYCLE, LIFECYCLE_ROUTES } from "./data";
import { Container, SectionHeading, focusRing } from "./shared";

const ROUTE_ICONS = { existing: User, incident: ShieldAlert } as const;
const ROUTE_LINKS = {
  existing: [
    { label: "Sign in", href: "/sign-in" },
    { label: "Contact support", href: "/contact-support" },
  ],
  incident: [
    { label: "Support", href: "/contact-support" },
    { label: "System status", href: "/system-status" },
    { label: "Vulnerability disclosure", href: "/vulnerability-disclosure" },
  ],
} as const;

export function LifecycleSection() {
  return (
    <section aria-labelledby="gov-lifecycle-title" className="bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="gov-lifecycle-title"
          eyebrow="Evaluation Lifecycle"
          title="From evaluation to change — each gate has an owner"
          intro="No stage on this page provisions, assesses, authorizes or awards. Only the authorized account, support or authorizing authority advances a real decision."
        />

        <ol className="relative mt-10 grid grid-cols-2 gap-y-6 sm:grid-cols-4 lg:grid-cols-7">
          <span aria-hidden="true" className="absolute left-[7%] right-[7%] top-[15px] hidden h-px bg-[#D6D1C4] lg:block" />
          {LIFECYCLE.map((s, i) => {
            const gate = "gate" in s && s.gate;
            return (
              <li key={s.title} className="relative flex flex-col items-center px-1 text-center">
                <span
                  aria-hidden="true"
                  className={`flex h-[30px] w-[30px] items-center justify-center rounded-full text-xs font-bold ${
                    gate ? "bg-[#143A4A] text-white" : "border-2 border-[#D6D1C4] bg-white text-[#56554F]"
                  }`}
                >
                  {i + 1}
                </span>
                <h3 className="mt-3 text-[13.5px] font-semibold text-[#1B1B19]">
                  <span className="sr-only">Stage {i + 1}: </span>
                  {s.title}
                </h3>
                <p className="mt-0.5 text-xs text-[#75726A]">
                  {s.body}
                  {gate && <span className="sr-only"> (decision gate owned by your authority)</span>}
                </p>
              </li>
            );
          })}
        </ol>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {LIFECYCLE_ROUTES.map((r) => {
            const Icon = ROUTE_ICONS[r.key];
            return (
              <article key={r.key} className="rounded-xl border border-[#143A4A]/70 bg-[#F5F3EE] p-6">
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
                  {ROUTE_LINKS[r.key].map((l) => (
                    <Link
                      key={l.href + l.label}
                      href={l.href}
                      className={`font-semibold text-[#C8382F] hover:text-[#9A2620] ${focusRing} rounded`}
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
          A submission produces a durable received / pending state — never an approval, certification or authorization
          receipt.
        </p>
      </Container>
    </section>
  );
}
