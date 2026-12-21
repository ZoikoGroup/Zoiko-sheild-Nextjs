"use client";

import React from "react";
import Link from "next/link";
import {
  BRIEF_FIELDS,
  SUMMARY_KEYS,
  countSetSignals,
  deriveNextStep,
  type BriefField,
  type ScopeBrief,
} from "./data";
import { Container, SectionHeader, focusRing } from "./shared";

interface ScopeBriefSectionProps {
  brief: ScopeBrief;
  onChange: (next: ScopeBrief) => void;
}

function isSelected(brief: ScopeBrief, field: BriefField, option: string): boolean {
  const value = brief[field.key];
  return Array.isArray(value) ? value.includes(option) : value === option;
}

function NavLink({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  return href.startsWith("#") ? (
    <a href={href} className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export default function ScopeBriefSection({ brief, onChange }: ScopeBriefSectionProps) {
  const select = (field: BriefField, option: string) => {
    if (field.key === "capabilities") {
      const list = brief.capabilities;
      onChange({
        ...brief,
        capabilities: list.includes(option) ? list.filter((o) => o !== option) : [...list, option],
      });
    } else if (field.key === "account") {
      onChange({ ...brief, account: option });
    } else {
      // Single-select bands: clicking the active chip clears it.
      onChange({ ...brief, [field.key]: brief[field.key] === option ? null : option });
    }
  };

  const next = deriveNextStep(brief);
  const signals = countSetSignals(brief);

  return (
    <section id="scope-brief" aria-labelledby="scope-brief-title" className="scroll-mt-20 bg-[#F0EDE6] py-14 sm:py-16">
      <Container>
        <SectionHeader
          id="scope-brief-title"
          eyebrow="Scope brief"
          title="Sketch your scope — in bands, not specifics"
          intro="Voluntary and non-price. Answer in ranges; every field allows “Not sure.” We never ask for uploads, security logs, credentials, tenant IDs, IP addresses, vulnerability details or personal evidence."
        />

        <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_360px]">
          {/* Brief builder */}
          <div className="space-y-6 rounded-xl border border-[#E4DED3] bg-white p-5 sm:p-6">
            {BRIEF_FIELDS.map((field) => (
              <fieldset key={field.key}>
                <legend className="text-sm font-bold text-[#14191E]">{field.title}</legend>
                {field.hint && <p className="mt-1 text-xs text-[#646B70]">{field.hint}</p>}
                <div className="mt-3 flex flex-wrap gap-2">
                  {field.options.map((option) => {
                    const active = isSelected(brief, field, option);
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={active}
                        onClick={() => select(field, option)}
                        className={`rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors ${focusRing} ${
                          active
                            ? "border-[#123B4A] bg-[#123B4A] text-white"
                            : "border-[#D9D2C6] bg-white text-[#14191E] hover:border-[#123B4A]/50"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            ))}
          </div>

          {/* Qualification summary */}
          <aside aria-labelledby="qualification-title" className="lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-xl bg-[#123B4A] text-white shadow-[0_18px_40px_rgba(18,59,74,0.25)]">
              <div className="border-b border-white/10 px-5 py-5">
                <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-white/70">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#4ADE80]" />
                  Qualification
                </p>
                <h3 id="qualification-title" aria-live="polite" className="mt-1.5 text-lg font-extrabold">
                  {next.title}
                </h3>
              </div>

              <dl className="px-5 text-[13px]">
                <div className="flex items-center justify-between border-b border-white/10 py-2.5">
                  <dt className="text-white/65">Account</dt>
                  <dd className="font-semibold">{brief.account}</dd>
                </div>
                {SUMMARY_KEYS.map((key) => {
                  const label = BRIEF_FIELDS.find((f) => f.key === key)?.summaryLabel ?? key;
                  const value = brief[key];
                  return (
                    <div key={key} className="flex items-center justify-between gap-4 border-b border-white/10 py-2.5 last:border-b-0">
                      <dt className="text-white/65">{label}</dt>
                      <dd className={value ? "text-right font-semibold" : "italic text-[#F2C46D]"}>{value ?? "Not set"}</dd>
                    </div>
                  );
                })}
                <div className="flex items-start justify-between gap-4 py-2.5">
                  <dt className="text-white/65">Capabilities</dt>
                  <dd className={brief.capabilities.length ? "text-right font-semibold" : "italic text-[#F2C46D]"}>
                    {brief.capabilities.length ? brief.capabilities.join(", ") : "Not set"}
                  </dd>
                </div>
              </dl>

              <div className="bg-[#0E2F3B] px-5 py-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/70">Recommended next step</p>
                <p className="mt-2 text-[13px] leading-relaxed text-white/85">{next.guidance}</p>
                <div className="mt-4 space-y-2.5">
                  <NavLink
                    href={next.primary.href}
                    className="block w-full rounded-lg bg-white px-4 py-2.5 text-center text-sm font-semibold text-[#123B4A] transition-colors hover:bg-[#F0EDE6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {next.primary.label}
                  </NavLink>
                  <NavLink
                    href={next.secondary.href}
                    className="block w-full rounded-lg border border-white/30 px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {next.secondary.label}
                  </NavLink>
                </div>
              </div>
            </div>
            <p className="mt-3 text-center text-[11px] leading-relaxed text-[#646B70]">
              Session-only · nothing submitted · never scored by protected characteristics
              {signals > 0 && ` · ${signals} signal${signals === 1 ? "" : "s"} set`}
            </p>
          </aside>
        </div>
      </Container>
    </section>
  );
}
