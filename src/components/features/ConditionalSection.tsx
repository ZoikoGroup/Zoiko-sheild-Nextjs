import React from "react";
import { AlertTriangle } from "lucide-react";
import { Container } from "./shared";

const ITEMS = [
  { title: "Security Analytics", body: "Conditional child of Detection & Response. We explain approved concepts only — no implied availability." },
  { title: "Case Management", body: "Conditional while readiness gates are incomplete. No implied channels or SLAs." },
  { title: "Governed Response", body: "Conditional unless action authority and readiness are approved for your context." },
  { title: "Public Evidence Verifier", body: "Gated until method, security, privacy, docs, operations and claims gates pass." },
  { title: "Framework Coverage", body: "Conditional until version, scope, rights and review states are approved." },
  { title: "Executive / Board View", body: "Available only when an authoritative executive route is current — no automatic risk conclusion." },
];

export function ConditionalSection() {
  return (
    <section aria-labelledby="features-conditional-title" className="bg-[#143A4A] py-16 sm:py-20">
      <Container>
        <div className="max-w-3xl">
          <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F08A78] sm:text-xs">
            <span aria-hidden="true" className="inline-block h-px w-5 bg-[#F08A78]" />
            Conditional capabilities
          </p>
          <h2
            id="features-conditional-title"
            className="mt-4 text-[30px] font-extrabold leading-[1.1] tracking-[-0.02em] text-white sm:text-4xl lg:text-[40px]"
          >
            Not current — and not &quot;Coming Soon&quot;
          </h2>
          <p className="mt-3 text-base leading-relaxed text-white/70 sm:text-[17px]">
            These are kept visibly separate because their readiness gates are incomplete. Conditional means the
            capability is not a current general commitment — with no ETA, quarter, priority or roadmap promise.
          </p>
        </div>

        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((it) => (
            <li key={it.title} className="rounded-xl border border-white/10 bg-white/[0.05] p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-bold text-white">{it.title}</h3>
                <span className="shrink-0 rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-semibold text-white/85">
                  Conditional
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{it.body}</p>
            </li>
          ))}
        </ul>

        <p className="mt-5 flex items-start gap-2.5 rounded-lg border border-white/10 bg-white/[0.05] px-4 py-3.5 text-sm text-white/70">
          <AlertTriangle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#F08A78]" />
          Conditional capabilities are never counted in breadth or availability metrics, and never shown with a fake
          disabled CTA or waitlist pressure.
        </p>
      </Container>
    </section>
  );
}
