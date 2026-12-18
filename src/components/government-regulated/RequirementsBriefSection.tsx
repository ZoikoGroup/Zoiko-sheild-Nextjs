"use client";

import React, { useRef, useState } from "react";
import { ArrowRight, Printer, ShieldAlert, ShieldCheck } from "lucide-react";
import { BRIEF_OPTIONS, EMPTY_BRIEF, NOT_SURE, type BriefState } from "./data";
import { ChipGroup, Container, SectionHeading, SelectField, buttonStyles, focusRing } from "./shared";

const STEPS = [
  { title: "Context", sub: "Organization & environment" },
  { title: "Requirements", sub: "Evidence & authority" },
  { title: "Review", sub: "Summary & next step" },
] as const;

interface RequirementsBriefSectionProps {
  brief: BriefState;
  onChange: (b: BriefState) => void;
}

const listOrNotSure = (xs: string[]) => (xs.length ? xs.join(", ") : NOT_SURE);

export function RequirementsBriefSection({ brief, onChange }: RequirementsBriefSectionProps) {
  const [step, setStep] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);

  const set = <K extends keyof BriefState>(key: K, value: BriefState[K]) => onChange({ ...brief, [key]: value });
  const toggle = (key: "scope" | "outcomes" | "dataConstraints", v: string) =>
    set(key, brief[key].includes(v) ? brief[key].filter((x) => x !== v) : [...brief[key], v]);

  const go = (n: number) => {
    setStep(n);
    // Move focus to the new panel heading so keyboard and screen-reader users follow the step change.
    requestAnimationFrame(() => panelRef.current?.querySelector<HTMLElement>("h3")?.focus());
  };

  const summary: [string, string][] = [
    ["Sector category", brief.sector],
    ["Requested jurisdictions", brief.jurisdictions],
    ["Scope categories", listOrNotSure(brief.scope)],
    ["Deployment need", brief.deployment],
    ["Evaluation stage", brief.stage],
    ["Outcomes to evaluate", listOrNotSure(brief.outcomes)],
    ["Evidence needed", brief.evidence],
    ["Decision authority", brief.authority],
    ["Data-handling conditions", listOrNotSure(brief.dataConstraints)],
  ];

  return (
    <section
      id="requirements-brief"
      aria-labelledby="gov-brief-title"
      className="scroll-mt-24 bg-zoiko-beige py-16 sm:py-20"
    >
      <Container>
        <SectionHeading
          id="gov-brief-title"
          eyebrow="Requirements Brief"
          title="Build an optional, non-binding requirements brief"
          intro={
            <>
              Three short steps with high-level, normalized inputs. Any question can be skipped or answered &ldquo;Not
              sure.&rdquo; Nothing here is a price, an eligibility decision or an approval.
            </>
          }
        />

        <div className="mt-8 overflow-hidden rounded-xl border border-[#E3DCC9] bg-white shadow-[0_8px_28px_rgba(18,36,38,0.06)]">
          <ol className="grid grid-cols-3 border-b border-[#E3DCC9]">
            {STEPS.map((s, i) => {
              const active = i === step;
              const done = i < step;
              return (
                <li key={s.title} className={`${i > 0 ? "border-l border-[#E3DCC9]" : ""}`}>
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
                <h3 tabIndex={-1} className="text-lg font-bold text-[#1B1B19] focus:outline-none">
                  Context &amp; environment
                </h3>
                <p className="mt-1 text-sm text-[#56554F]">High-level categories only.</p>

                <p className="mt-5 flex items-start gap-2.5 rounded-lg border border-[#E7A7A2] border-l-4 border-l-[#D23C3C] bg-[#FBEFEE] px-4 py-3 text-[13px] leading-relaxed text-[#3A3935]">
                  <ShieldAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#D23C3C]" />
                  Do not enter mission names, system identifiers, vulnerabilities, classified or controlled information,
                  tender files, infrastructure details, personal data or credentials.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
                  <SelectField id="brief-sector" label="Sector category" hint="broad — optional" value={brief.sector} options={BRIEF_OPTIONS.sector} onChange={(v) => set("sector", v)} />
                  <SelectField id="brief-jurisdictions" label="Requested jurisdictions" hint="requested ≠ supported" value={brief.jurisdictions} options={BRIEF_OPTIONS.jurisdictions} onChange={(v) => set("jurisdictions", v)} />
                  <div className="md:col-span-2">
                    <ChipGroup label="Scope categories" hint="no names, counts or identifiers" options={BRIEF_OPTIONS.scope} selected={brief.scope} onToggle={(v) => toggle("scope", v)} />
                  </div>
                  <SelectField id="brief-deployment" label="Deployment need" hint="requested" value={brief.deployment} options={BRIEF_OPTIONS.deployment} onChange={(v) => set("deployment", v)} />
                  <SelectField id="brief-stage" label="Evaluation stage" hint="stage, not authority" value={brief.stage} options={BRIEF_OPTIONS.stage} onChange={(v) => set("stage", v)} />
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <h3 tabIndex={-1} className="text-lg font-bold text-[#1B1B19] focus:outline-none">
                  Requirements, evidence &amp; authority
                </h3>
                <p className="mt-1 text-sm text-[#56554F]">
                  What you want to evaluate and who decides — requested, not verified.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
                  <div className="md:col-span-2">
                    <ChipGroup label="Outcomes to evaluate" hint="independent paths — no bundle" options={BRIEF_OPTIONS.outcomes} selected={brief.outcomes} onToggle={(v) => toggle("outcomes", v)} />
                  </div>
                  <SelectField id="brief-evidence" label="Evidence you expect to need" hint="type, not documents" value={brief.evidence} options={BRIEF_OPTIONS.evidence} onChange={(v) => set("evidence", v)} />
                  <SelectField id="brief-authority" label="Decision authority" hint="who accepts risk" value={brief.authority} options={BRIEF_OPTIONS.authority} onChange={(v) => set("authority", v)} />
                  <div className="md:col-span-2">
                    <ChipGroup label="Data-handling conditions to verify" hint="kept distinct, not equated" options={BRIEF_OPTIONS.dataConstraints} selected={brief.dataConstraints} onToggle={(v) => toggle("dataConstraints", v)} />
                  </div>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h3 tabIndex={-1} className="text-lg font-bold text-[#1B1B19] focus:outline-none">
                  Review your brief
                </h3>
                <p className="mt-1 text-sm text-[#56554F]">
                  A normalized summary of requested conditions — not a price, an eligibility decision or an approval.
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
              Session-only until you explicitly submit. No contact, upload or restricted information is required to
              build or print this brief.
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
