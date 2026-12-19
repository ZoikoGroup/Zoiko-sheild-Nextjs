import React from "react";
import { Globe, Lock, Mail, PanelsTopLeft, Route, Server, Shield, ShieldCheck, User } from "lucide-react";
import { RESIDENCY_ITEMS, SCOPE_PANEL } from "./data";
import { Container, SectionHeading } from "./shared";

const ICONS = {
  globe: Globe,
  server: Server,
  shield: Shield,
  isolation: PanelsTopLeft,
  user: User,
  lock: Lock,
  mail: Mail,
  route: Route,
} as const;

function ScopeColumn({ title, items }: { title: string; items: { title: string; body: string }[] }) {
  return (
    <div>
      <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#75726A]">{title}</h3>
      <ul className="mt-3 space-y-3">
        {items.map((it) => (
          <li key={it.title} className="rounded-lg border border-[#E3DCC9] bg-[#F5F3EE] px-4 py-3.5">
            <p className="text-sm font-semibold text-[#1B1B19]">{it.title}</p>
            <p className="mt-1 text-[13px] text-[#75726A]">{it.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ResidencySection() {
  return (
    <section aria-labelledby="gov-residency-title" className="bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="gov-residency-title"
          eyebrow="Deployment, Data & Residency"
          title="Requested conditions, verified separately"
          intro={
            <>
              We discuss where each service, backup, log and subprocessor processes data — as questions to verify,
              never a default inferred from your locale. &ldquo;Residency,&rdquo; &ldquo;sovereignty&rdquo; and
              &ldquo;isolation&rdquo; are kept distinct, not equated.
            </>
          }
        />

        <ul className="mt-8 grid grid-cols-1 gap-x-7 md:grid-cols-2">
          {RESIDENCY_ITEMS.map((it) => {
            const Icon = ICONS[it.icon];
            return (
              <li key={it.title} className="flex gap-3.5 border-t border-[#E3DCC9] py-5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#EFECE3] text-[#3A3935]">
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-[15px] font-semibold text-[#1B1B19]">{it.title}</h3>
                  <p className="mt-1 text-sm text-[#3A3935]">{it.q}</p>
                  <p className="mt-1.5 text-xs text-[#75726A]">{it.owner}</p>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-6 rounded-xl border border-[#E3DCC9] bg-white p-5 shadow-[0_8px_28px_rgba(18,36,38,0.05)] sm:p-7">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <ScopeColumn title="Customer-defined scope" items={SCOPE_PANEL.customer} />
            <ScopeColumn title="Reviewed access" items={SCOPE_PANEL.access} />
          </div>
          <p className="mt-6 flex items-center justify-center gap-2.5 rounded-lg bg-[#143A4A] px-4 py-3.5 text-center text-[13.5px] font-semibold text-white">
            <ShieldCheck aria-hidden="true" className="h-4 w-4 shrink-0 text-[#F0A8A3]" />
            Validate boundaries and evidence for the exact service and deployment — contract, customer review and
            approved authorization before operation
          </p>
          <p className="mt-3 text-center text-xs leading-relaxed text-[#75726A]">
            Conceptual only: no actual geography, topology, classified-workload support or data-residency promise. Never
            submit protected, controlled, classified or restricted information here.
          </p>
        </div>
      </Container>
    </section>
  );
}
