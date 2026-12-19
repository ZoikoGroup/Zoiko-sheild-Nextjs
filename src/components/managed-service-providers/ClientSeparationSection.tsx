import React from "react";
import { Check, Lock, TriangleAlert } from "lucide-react";
import { CLIENTS } from "./data";
import { Container, SectionHeading } from "./shared";

export function ClientSeparationSection() {
  return (
    <section
      id="client-separation"
      aria-labelledby="msp-separation-title"
      className="scroll-mt-24 bg-zoiko-beige py-16 sm:py-20"
    >
      <Container>
        <SectionHeading
          id="msp-separation-title"
          eyebrow="Client Separation"
          title="One provider, independent client boundaries"
          intro="A conceptual evaluation model — a requirement to validate, not current functionality. Each client is a separate scoped grant with its own authorization; by default no data or permission flows between clients."
        />

        <figure className="mt-8 rounded-xl border border-[#E3DCC9] bg-white p-5 shadow-[0_8px_28px_rgba(18,36,38,0.06)] sm:p-7">
          <figcaption className="sr-only">
            Diagram: a provider organization with authorized operators connects to Client A and Client B only through
            separate scoped grants. Each client keeps its own boundary, evidence, settings, actions and reports.
          </figcaption>

          <div className="mx-auto max-w-[460px] rounded-lg bg-[#143A4A] px-5 py-4 text-center text-white">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-white/60">Provider organization</p>
            <p className="mt-1 text-base font-bold">Authorized operators only</p>
            <p className="mt-1 text-xs text-white/70">No universal client rights — a provider relationship alone grants nothing</p>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-5 md:grid-cols-2">
            {CLIENTS.map((c, i) => (
              <div key={c.key} className="flex flex-col">
                <p
                  className={`mb-2.5 inline-flex items-center gap-1.5 self-center rounded-full border border-[#D6D1C4] bg-[#EFECE3] px-4 py-1.5 text-xs font-semibold text-[#143A4A] ${
                    i === 0 ? "md:self-end md:mr-2" : "md:self-start md:ml-2"
                  }`}
                >
                  <Lock aria-hidden="true" className="h-3 w-3 text-[#D23C3C]" />
                  Scoped grant {c.key} — roles, actions, expiry
                </p>
                <div className="flex-1 rounded-lg border border-dashed border-[#CFC9BB] bg-[#F5F3EE] p-5">
                  <h3 className="flex items-center gap-2 text-[15px] font-bold text-[#1B1B19]">
                    <span aria-hidden="true" className={`h-2 w-2 rounded-full ${c.dot}`} />
                    Client {c.key} — independent boundary
                  </h3>
                  <p className="mt-1 text-[13px] text-[#75726A]">Its own evidence, settings, actions and reports</p>
                  <ul className="mt-3 space-y-1.5">
                    {["Tenant-scoped storage, search & export", "Per-client action & report permissions"].map((t) => (
                      <li key={t} className="flex items-center gap-2 text-[13px] text-[#3A3935]">
                        <Check aria-hidden="true" className="h-3.5 w-3.5 text-[#2E7D4F]" />
                        {t}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 rounded-md border border-[#E3DCC9] bg-white px-3 py-2.5 text-[13px] text-[#3A3935]">
                    Client {c.key} owner approval &amp; revocation
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 flex items-start gap-2.5 rounded-lg bg-[#F6E9C9] px-4 py-3 text-[13.5px] leading-relaxed text-[#3A3935]">
            <TriangleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#B7791F]" />
            One client&apos;s consent never covers another. Actual tenant topology, isolation and authorization are
            verified by a Zoiko service and architecture review with negative isolation tests — never assumed from this
            page.
          </p>
        </figure>
      </Container>
    </section>
  );
}
