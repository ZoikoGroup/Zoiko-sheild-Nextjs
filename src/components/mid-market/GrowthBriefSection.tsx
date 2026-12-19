"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Printer, ShieldAlert, ShieldCheck } from "lucide-react";
import { BRIEF_OPTIONS, EMPTY_BRIEF, NOT_SURE, type BriefState } from "./data";
import { ChipGroup, Container, SectionHeading, SelectField, buttonStyles, focusRing } from "./shared";

const STEPS = [
  { title: "Environment & context", sub: "Teams & estate" },
  { title: "Priorities & change", sub: "Goals & transition" },
  { title: "Review", sub: "Summary & next step" },
] as const;

type ListKey = "triggers" | "environments" | "priorities";

interface GrowthBriefSectionProps {
  brief: BriefState;
  onChange: (b: BriefState) => void;
}

const listOrNotSure = (xs: string[]) => (xs.length ? xs.join(", ") : NOT_SURE);

export function GrowthBriefSection({ brief, onChange }: GrowthBriefSectionProps) {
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
    ["Team structure", brief.team],
    ["Requested markets", brief.markets],
    ["Growth triggers", listOrNotSure(brief.triggers)],
    ["Environment categories", listOrNotSure(brief.environments)],
    ["Current tooling ownership", brief.tooling],
    ["Coverage footprint", brief.footprint],
    ["Operating priorities", listOrNotSure(brief.priorities)],
    ["Transition preference", brief.transition],
    ["Evidence demand", brief.evidence],
    ["Decision timing", brief.timing],
  ];

  const heading = "text-lg font-bold text-[#1B1B19] focus:outline-none";

  return (
    <section id="growth-brief" aria-labelledby="mm-brief-title" className="scroll-mt-24 bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="mm-brief-title"
          eyebrow="Growth Readiness Brief"
          title="Build an optional, non-binding scope brief"
          wideTitle
          intro={
            <>
              Three short steps with high-level needs — not actual estate data. Skip anything or answer &ldquo;Not
              sure.&rdquo; No inventory, hostnames, secrets or confidential information, and nothing here is a score,
              price or eligibility.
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
                <h3 tabIndex={-1} className={heading}>Environment &amp; context</h3>
                <p className="mt-1 text-sm text-[#56554F]">High-level categories and bands only.</p>

                <p className="mt-5 flex items-start gap-2.5 rounded-lg border border-[#E7A7A2] border-l-4 border-l-[#D23C3C] bg-[#FBEFEE] px-4 py-3 text-[13px] leading-relaxed text-[#3A3935]">
                  <ShieldAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#D23C3C]" />
                  Do not enter asset inventories, hostnames, instance IDs, credentials, secrets or personal data. There
                  are no attachments by design.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
                  <SelectField id="mm-team" label="Team structure" hint="optional" value={brief.team} options={BRIEF_OPTIONS.team} onChange={(v) => set("team", v)} />
                  <SelectField id="mm-markets" label="Requested markets" hint="requested ≠ supported" value={brief.markets} options={BRIEF_OPTIONS.markets} onChange={(v) => set("markets", v)} />
                  <div className="md:col-span-2">
                    <ChipGroup label="Growth triggers" hint="what's changing — request categories" options={BRIEF_OPTIONS.triggers} selected={brief.triggers} onToggle={(v) => toggle("triggers", v)} />
                  </div>
                  <div className="md:col-span-2">
                    <ChipGroup label="Environment categories" hint="from an approved taxonomy — no IDs" options={BRIEF_OPTIONS.environments} selected={brief.environments} onToggle={(v) => toggle("environments", v)} />
                  </div>
                  <SelectField id="mm-tooling" label="Current tooling ownership" hint="preference, not entitlement" value={brief.tooling} options={BRIEF_OPTIONS.tooling} onChange={(v) => set("tooling", v)} />
                  <SelectField id="mm-footprint" label="Coverage footprint" hint="band — optional" value={brief.footprint} options={BRIEF_OPTIONS.footprint} onChange={(v) => set("footprint", v)} />
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <h3 tabIndex={-1} className={heading}>Priorities &amp; change</h3>
                <p className="mt-1 text-sm text-[#56554F]">What you want to evaluate and how change would happen — requested, not committed.</p>

                <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
                  <div className="md:col-span-2">
                    <ChipGroup label="Operating priorities" hint="independent — none is a prerequisite" options={BRIEF_OPTIONS.priorities} selected={brief.priorities} onToggle={(v) => toggle("priorities", v)} />
                  </div>
                  <SelectField id="mm-transition" label="Transition preference" hint="coexistence before replacement" value={brief.transition} options={BRIEF_OPTIONS.transition} onChange={(v) => set("transition", v)} />
                  <SelectField id="mm-evidence" label="Evidence demand" hint="frequency, not documents" value={brief.evidence} options={BRIEF_OPTIONS.evidence} onChange={(v) => set("evidence", v)} />
                  <SelectField id="mm-timing" label="Decision timing" hint="no duration is promised" value={brief.timing} options={BRIEF_OPTIONS.timing} onChange={(v) => set("timing", v)} />
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h3 tabIndex={-1} className={heading}>Review your growth brief</h3>
                <p className="mt-1 text-sm text-[#56554F]">
                  A normalized summary of requested scope — not a score, a price or an eligibility decision.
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
                  <Link
                    href="/compare-plans?source=mid-market"
                    className={`group inline-flex items-center gap-2 rounded-lg px-5 py-3 text-[15px] font-semibold ${buttonStyles.red} ${focusRing}`}
                  >
                    Compare suitable plans
                    <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <a
                    href="#discuss-requirements"
                    className={`inline-flex items-center gap-2 rounded-lg px-5 py-3 text-[15px] font-semibold ${buttonStyles.outline} ${focusRing}`}
                  >
                    Discuss with this brief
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
              Session-only until you explicitly submit. No contact, estate data or upload is required to build or print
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
