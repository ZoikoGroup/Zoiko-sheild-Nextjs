"use client";

import React, { useState } from "react";
import Link from "next/link";
import { INQUIRY_CATEGORIES, type Persona } from "./data";
import { Container, SectionHeading, SelectField, buttonStyles, fieldControl, fieldHint, fieldLabel, focusRing } from "./shared";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface DiscussSectionProps {
  persona: Persona;
  /** Plain-text assumption ledger (figures only). */
  scenarioSummary: string;
}

export function DiscussSection({ persona, scenarioSummary }: DiscussSectionProps) {
  const [category, setCategory] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [attach, setAttach] = useState(false);
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(false);
    if (!category || !name.trim() || !email.trim()) {
      setError("Please complete all required fields marked with *.");
      return;
    }
    if (!EMAIL_RE.test(email.trim())) {
      setError("Please enter a valid work email address.");
      return;
    }
    if (!acceptedPrivacy) {
      setError("Please confirm that you have read how your information is used.");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <section id="discuss-scenario" aria-labelledby="roi-discuss-title" className="scroll-mt-24 bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="roi-discuss-title"
          eyebrow="Discuss Your Scenario"
          title="Take your scenario to a specialist"
          intro="Optional. The calculator never requires contact details; your assumptions are attached only if you choose to — figures only, no identifiers or sensitive data."
        />

        <form
          onSubmit={handleSubmit}
          noValidate
          aria-labelledby="roi-discuss-title"
          className="mt-8 rounded-xl border border-[#E3DCC9] bg-white p-5 shadow-[0_8px_28px_rgba(18,36,38,0.07),0_1px_2px_rgba(18,36,38,0.05)] sm:p-7"
        >
          <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
            <SelectField id="roi-category" label="Inquiry category" required value={category} placeholder="Select…" options={INQUIRY_CATEGORIES} onChange={setCategory} />
            <div>
              <label htmlFor="roi-email" className={fieldLabel}>
                Work email <span className="text-[#D23C3C]">*</span>
              </label>
              <input id="roi-email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className={fieldControl} />
            </div>
            <div>
              <label htmlFor="roi-name" className={fieldLabel}>
                Name <span className="text-[#D23C3C]">*</span>
              </label>
              <input id="roi-name" type="text" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={fieldControl} />
            </div>
            <div>
              <label htmlFor="roi-company" className={fieldLabel}>
                Company <span className={fieldHint}>(optional)</span>
              </label>
              <input id="roi-company" type="text" autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company name" className={fieldControl} />
            </div>

            <div className="space-y-3 md:col-span-2">
              <label className="flex cursor-pointer items-start gap-2.5 text-[13px] text-[#3A3935]">
                <input type="checkbox" checked={attach} onChange={(e) => setAttach(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-[#143A4A]" />
                <span>
                  Attach my scenario assumptions (figures only — no identifiers or sensitive data).{" "}
                  <Link href="#calculator" className={`rounded text-[#C8382F] underline-offset-2 hover:underline ${focusRing}`}>
                    Edit scenario
                  </Link>
                </span>
              </label>
              {attach && (
                <pre className="ml-6 whitespace-pre-wrap rounded-lg border border-[#E3DCC9] bg-[#F5F3EE] px-4 py-3 font-mono text-xs leading-relaxed text-[#3A3935]">
                  {scenarioSummary}
                </pre>
              )}
              <label className="flex cursor-pointer items-start gap-2.5 text-[13px] text-[#3A3935]">
                <input type="checkbox" checked={acceptedPrivacy} onChange={(e) => setAcceptedPrivacy(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-[#143A4A]" />
                <span>
                  I&apos;ve read{" "}
                  <Link href="/privacy-notice" className={`rounded underline underline-offset-2 hover:text-[#C8382F] ${focusRing}`}>
                    how my information is used
                  </Link>
                  . <span className="text-[#75726A]">Required.</span>
                </span>
              </label>
            </div>

            <div className="flex flex-col items-start gap-3.5 border-t border-[#E3DCC9] pt-5 sm:flex-row sm:items-center md:col-span-2">
              <button type="submit" className={`shrink-0 rounded-lg px-5 py-3 text-[15px] font-semibold ${buttonStyles.red} ${focusRing}`}>
                Send inquiry
              </button>
              <p className="text-xs leading-relaxed text-[#75726A]">
                A request, not an order. You&apos;ll see a reference only once it&apos;s durably recorded — no quote, saving
                or turnaround is promised.
              </p>
            </div>
          </div>

          <div aria-live="polite">
            {error && (
              <p role="alert" className="mt-4 rounded-lg border border-[#D23C3C] bg-[#FBEFEE] px-4 py-3 text-[13px] text-[#B3332E]">
                {error}
              </p>
            )}
            {submitted && (
              <p role="status" className="mt-4 rounded-lg border border-[#2E7D4F]/30 bg-[#E2F0E6] px-4 py-3 text-[13px] leading-relaxed text-[#2E7D4F]">
                <strong>Inquiry prepared{company.trim() ? ` for ${company.trim()}` : ""}</strong> ({persona}, category:{" "}
                {category}). {attach ? "Scenario assumptions attached. " : "No scenario assumptions attached. "}
                No reference is shown until a durable record exists, and no quote, saving or turnaround has been promised.
              </p>
            )}
          </div>
        </form>
      </Container>
    </section>
  );
}
