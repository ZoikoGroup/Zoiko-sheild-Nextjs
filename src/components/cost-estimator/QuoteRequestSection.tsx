"use client";

import React, { useState } from "react";
import Link from "next/link";
import { INQUIRY_INTENTS, type Persona } from "./data";
import { Container, SectionHeading, SelectField, buttonStyles, fieldControl, fieldHint, fieldLabel, focusRing } from "./shared";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface QuoteRequestSectionProps {
  persona: Persona;
  /** Plain-text scope summary (quantities & options only). */
  scopeSummary: string;
}

export function QuoteRequestSection({ persona, scopeSummary }: QuoteRequestSectionProps) {
  const [intent, setIntent] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [attachScope, setAttachScope] = useState(false);
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(false);
    if (!intent || !name.trim() || !email.trim()) {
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
    <section id="request-quote" aria-labelledby="ce-quote-title" className="scroll-mt-24 bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="ce-quote-title"
          eyebrow="Request a Scoped Quote"
          title="Turn your estimate into a conversation"
          intro="Contact is optional until you choose to inquire. We keep it minimal, and your scope summary is attached only with your explicit consent — a submission is a request for review, not an order or acceptance."
        />

        <form
          onSubmit={handleSubmit}
          noValidate
          aria-labelledby="ce-quote-title"
          className="mt-8 rounded-xl border border-[#E3DCC9] bg-white p-5 shadow-[0_8px_28px_rgba(18,36,38,0.07),0_1px_2px_rgba(18,36,38,0.05)] sm:p-7"
        >
          <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
            <SelectField id="ce-intent" label="Inquiry intent" required value={intent} placeholder="Select…" options={INQUIRY_INTENTS} onChange={setIntent} />
            <div>
              <label htmlFor="ce-email" className={fieldLabel}>
                Work email <span className="text-[#D23C3C]">*</span>
              </label>
              <input id="ce-email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className={fieldControl} />
            </div>
            <div>
              <label htmlFor="ce-name" className={fieldLabel}>
                Name <span className="text-[#D23C3C]">*</span>
              </label>
              <input id="ce-name" type="text" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={fieldControl} />
            </div>
            <div>
              <label htmlFor="ce-org" className={fieldLabel}>
                Organization <span className={fieldHint}>(optional)</span>
              </label>
              <input id="ce-org" type="text" autoComplete="organization" value={organization} onChange={(e) => setOrganization(e.target.value)} placeholder="Company name" className={fieldControl} />
            </div>

            <div className="space-y-3 md:col-span-2">
              <label className="flex cursor-pointer items-start gap-2.5 text-[13px] text-[#3A3935]">
                <input type="checkbox" checked={attachScope} onChange={(e) => setAttachScope(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-[#143A4A]" />
                <span>
                  Attach my selected scope summary (quantities &amp; options only — no sensitive data).{" "}
                  <Link href="#estimator" className={`rounded text-[#C8382F] underline-offset-2 hover:underline ${focusRing}`}>
                    Edit scope
                  </Link>
                </span>
              </label>
              {attachScope && (
                <pre className="ml-6 whitespace-pre-wrap rounded-lg border border-[#E3DCC9] bg-[#F5F3EE] px-4 py-3 font-mono text-xs leading-relaxed text-[#3A3935]">
                  {scopeSummary}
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
                A request, not an order. You&apos;ll see a reference only once it&apos;s durably recorded — no quote,
                turnaround or acceptance is promised.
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
                <strong>Inquiry prepared{organization.trim() ? ` for ${organization.trim()}` : ""}</strong> ({persona},
                intent: {intent}). {attachScope ? "Scope summary attached. " : "No scope summary attached. "}
                No reference is shown until a durable record exists, and no quote, turnaround or acceptance has been
                created.
              </p>
            )}
          </div>
        </form>
      </Container>
    </section>
  );
}
