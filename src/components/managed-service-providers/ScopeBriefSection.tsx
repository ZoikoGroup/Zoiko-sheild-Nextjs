"use client";

import React, { useRef, useState } from "react";
import { ArrowRight, Printer, ShieldAlert, ShieldCheck } from "lucide-react";
import { BRIEF_OPTIONS, EMPTY_BRIEF, NOT_SURE, type BriefState } from "./data";
import { ChipGroup, Container, SectionHeading, SelectField, buttonStyles, focusRing } from "./shared";

const STEPS = [
  { title: "Provider context", sub: "Model & clients" },
  { title: "Service & authority", sub: "Scope & roles" },
  { title: "Review", sub: "Summary & next step" },
] as const;

type ListKey = "serviceModels" | "services" | "integrations";

interface ScopeBriefSectionProps {
  brief: BriefState;
  onChange: (b: BriefState) => void;
}

const listOrNotSure = (xs: string[]) => (xs.length ? xs.join(", ") : NOT_SURE);

export function ScopeBriefSection({ brief, onChange }: ScopeBriefSectionProps) {
  const [step, setStep] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);

  const set = <K extends keyof BriefState>(key: K, value: BriefState[K]) => onChange({ ...brief, [key]: value });
  const toggle = (key: ListKey, v: string) =>
    set(key, brief[key].includes(v) ? brief[key].filter((x) => x !== v) : [...brief[key], v]);

  const go = (n: number) => {
    setStep(n);
    // Move focus to the new panel heading so keyboard and screen-reader users follow the step change.
    requestAnimationFrame(() => panelRef.current?.querySelector<HTMLElement>("h3")?.focus());
  };

  const summary: [string, string][] = [
    ["Relationship intent", brief.relationship],
    ["Client-count band", brief.clientCount],
    ["Service models offered", listOrNotSure(brief.serviceModels)],
    ["Requested markets", brief.markets],
    ["Client separation need", brief.separation],
    ["Services to evaluate", listOrNotSure(brief.services)],
    ["Delegated action need", brief.delegation],
    ["Who performs tasks", brief.performer],
    ["Integration categories", listOrNotSure(brief.integrations)],
    ["Reporting need", brief.reporting],
  ];

  const heading = "text-lg font-bold text-[#1B1B19] focus:outline-none";

  return (
    <section id="scope-brief" aria-labelledby="msp-brief-title" className="scroll-mt-24 bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="msp-brief-title"
          eyebrow="MSP Scope Brief"
          title="Build an optional, non-binding scope brief"
          intro={
            <>
              Three short steps with high-level, normalized inputs. Skip anything or answer &ldquo;Not sure.&rdquo; No
              client names, identifiers, assets, credentials or uploads — and nothing here is a quote or a program
              approval.
            </>
          }
        />

        <div className="mt-8 overflow-hidden rounded-xl border border-[#E3DCC9] bg-white shadow-[0_8px_28px_rgba(18,36,38,0.06)]">
          <ol className="grid grid-cols-3 border-b border-[#E3DCC9]">
            {STEPS.map((s, i) => {
              const active = i === step;
              const done = i < step;
              return (
                <li key={s.title} className={i > 0 ? "border-l border-[#E3DCC9]" : ""}>
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-current={active ? "step" : undefined}
                    className={`flex h-full w-full items-center gap-3 px-3 py-4 text-left sm:px-6 ${focusRing} ${
                      active ? "bg-white" : "bg-[#F5F3EE] hover:bg-[#EFECE3]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        active || done ? "bg-[#143A4A] text-white" : "border border-[#CFC9BB] bg-white text-[#56554F]"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-[#1B1B19]">{s.title}</span>
                      <span className="hidden text-xs text-[#75726A] sm:block">{s.sub}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div ref={panelRef} className="px-5 py-7 sm:px-7">
            {step === 0 && (
              <>
                <h3 tabIndex={-1} className={heading}>Provider context</h3>
                <p className="mt-1 text-sm text-[#56554F]">High-level categories only.</p>

                <p className="mt-5 flex items-start gap-2.5 rounded-lg border border-[#E7A7A2] border-l-4 border-l-[#D23C3C] bg-[#FBEFEE] px-4 py-3 text-[13px] leading-relaxed text-[#3A3935]">
                  <ShieldAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#D23C3C]" />
                  Do not enter client names, street-level locations, emails, identifiers, assets, credentials or
                  uploads. There are no attachments by design.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
                  <SelectField id="msp-relationship" label="Relationship intent" hint="no inferred partnership status" value={brief.relationship} options={BRIEF_OPTIONS.relationship} onChange={(v) => set("relationship", v)} />
                  <SelectField id="msp-client-count" label="Client-count band" hint="broad — optional" value={brief.clientCount} options={BRIEF_OPTIONS.clientCount} onChange={(v) => set("clientCount", v)} />
                  <div className="md:col-span-2">
                    <ChipGroup label="Service models you offer" hint="requested operating role only" options={BRIEF_OPTIONS.serviceModels} selected={brief.serviceModels} onToggle={(v) => toggle("serviceModels", v)} />
                  </div>
                  <SelectField id="msp-markets" label="Requested markets" hint="requested ≠ available" value={brief.markets} options={BRIEF_OPTIONS.markets} onChange={(v) => set("markets", v)} />
                  <SelectField id="msp-separation" label="Client separation need" hint="need, not available architecture" value={brief.separation} options={BRIEF_OPTIONS.separation} onChange={(v) => set("separation", v)} />
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <h3 tabIndex={-1} className={heading}>Service &amp; authority</h3>
                <p className="mt-1 text-sm text-[#56554F]">
                  What you want to evaluate and who acts — requested, not granted.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
                  <div className="md:col-span-2">
                    <ChipGroup label="Services to evaluate" hint="independent paths — no bundle" options={BRIEF_OPTIONS.services} selected={brief.services} onToggle={(v) => toggle("services", v)} />
                  </div>
                  <SelectField id="msp-delegation" label="Delegated action need" hint="client owner approves" value={brief.delegation} options={BRIEF_OPTIONS.delegation} onChange={(v) => set("delegation", v)} />
                  <SelectField id="msp-performer" label="Who performs tasks" hint="requested split" value={brief.performer} options={BRIEF_OPTIONS.performer} onChange={(v) => set("performer", v)} />
                  <div className="md:col-span-2">
                    <ChipGroup label="Integration categories" hint="registry-checked, not inferred" options={BRIEF_OPTIONS.integrations} selected={brief.integrations} onToggle={(v) => toggle("integrations", v)} />
                  </div>
                  <SelectField id="msp-reporting" label="Reporting need" hint="one-client context by default" value={brief.reporting} options={BRIEF_OPTIONS.reporting} onChange={(v) => set("reporting", v)} />
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h3 tabIndex={-1} className={heading}>Review your scope brief</h3>
                <p className="mt-1 text-sm text-[#56554F]">
                  A normalized summary of requested scope — not a quote, a grant or a program approval.
                </p>

                <dl className="mt-6 grid grid-cols-1 overflow-hidden rounded-lg border border-[#E3DCC9] sm:grid-cols-2">
                  {summary.map(([k, v]) => (
                    <div key={k} className="border-b border-[#ECE7DA] px-4 py-3 sm:odd:border-r">
                      <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-[#75726A]">{k}</dt>
                      <dd className={`mt-1 text-sm ${v === NOT_SURE ? "text-[#8A877E]" : "font-medium text-[#1B1B19]"}`}>{v}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="#discuss-requirements"
                    className={`group inline-flex items-center gap-2 rounded-lg px-5 py-3 text-[15px] font-semibold ${buttonStyles.red} ${focusRing}`}
                  >
                    Discuss with this brief
                    <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className={`inline-flex items-center gap-2 rounded-lg px-5 py-3 text-[15px] font-semibold ${buttonStyles.outline} ${focusRing}`}
                  >
                    <Printer aria-hidden="true" className="h-4 w-4" />
                    Print brief
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(EMPTY_BRIEF);
                      go(0);
                    }}
                    className={`rounded-lg px-3 py-3 text-sm font-medium text-[#56554F] underline-offset-4 hover:underline ${focusRing}`}
                  >
                    Clear and start over
                  </button>
                </div>
              </>
            )}
          </div>

          <div className="flex flex-col gap-4 border-t border-[#E3DCC9] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <p className="flex max-w-md items-start gap-2 text-[13px] leading-relaxed text-[#56554F]">
              <ShieldCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#B7791F]" />
              Session-only until you explicitly submit. No contact, client data or upload is required to build or print
              this brief.
            </p>
            <div className="flex shrink-0 gap-2.5">
              <button
                type="button"
                onClick={() => go(step - 1)}
                disabled={step === 0}
                className={`rounded-lg border border-[#DCD6CA] bg-white px-4 py-2.5 text-sm font-medium text-[#3A3935] hover:border-[#143A4A]/50 disabled:cursor-not-allowed disabled:opacity-50 ${focusRing}`}
              >
                Back
              </button>
              {step < STEPS.length - 1 && (
                <button
                  type="button"
                  onClick={() => go(step + 1)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-semibold ${buttonStyles.navy} ${focusRing}`}
                >
                  Next
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
