"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { INQUIRY_OPTIONS, NOT_SURE, type BriefState, type Persona } from "./data";
import { Container, Eyebrow, SelectField, buttonStyles, fieldControl, fieldHint, fieldLabel, focusRing } from "./shared";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface DiscussSectionProps {
  persona: Persona;
  brief: BriefState;
}

function briefSummary(b: BriefState) {
  const parts = [
    b.team !== NOT_SURE && b.team,
    b.triggers.length > 0 && b.triggers.join(", "),
    b.priorities.length > 0 && b.priorities.join(", "),
    b.transition !== NOT_SURE && b.transition,
  ].filter(Boolean);
  return parts.length ? parts.join(" · ") : "all answers “Not sure”";
}

export function DiscussSection({ persona, brief }: DiscussSectionProps) {
  const [intent, setIntent] = useState("");
  const [role, setRole] = useState<string>("Prefer not to say");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [market, setMarket] = useState<string>(NOT_SURE);
  const [notes, setNotes] = useState("");
  const [attachBrief, setAttachBrief] = useState(false);
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [optUpdates, setOptUpdates] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(false);
    if (!intent || !name.trim() || !email.trim() || !organization.trim()) {
      setError("Please complete all required fields marked with *.");
      return;
    }
    if (!EMAIL_RE.test(email.trim())) {
      setError("Please enter a valid business email address.");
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
    <section id="discuss-requirements" aria-labelledby="mm-discuss-title" className="scroll-mt-24 bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <Eyebrow>Discuss Requirements</Eyebrow>
            <h2
              id="mm-discuss-title"
              className="mt-4 text-[30px] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#1B1B19] sm:text-4xl lg:text-[38px]"
            >
              Start a conversation when you&apos;re ready
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#56554F]">
              A submission is a request for review, not an order, access grant or activation. We ask for the minimum to
              route you to the right specialist, and your scope brief is attached only if you choose.
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#56554F]">
              Explore and compare first — there&apos;s no lead gate before the brief or the plan comparison.
            </p>
          </div>
          <figure className="relative mx-auto w-full max-w-[570px] lg:ml-auto">
            <div className="relative aspect-[564/450] overflow-hidden rounded-2xl shadow-[0_20px_45px_-24px_rgba(20,33,43,0.35)] ring-1 ring-black/5">
              <Image
                src="/images/mid-market/discuss-team-meeting-table.webp"
                alt="Team members taking notes around a sunlit wooden table while reviewing scope and priorities"
                fill
                sizes="(min-width: 1024px) 570px, 100vw"
                className="object-cover"
              />
            </div>
          </figure>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          aria-labelledby="mm-discuss-title"
          className="mt-10 rounded-xl border border-[#E3DCC9] bg-white p-5 shadow-[0_8px_28px_rgba(18,36,38,0.07),0_1px_2px_rgba(18,36,38,0.05)] sm:p-7"
        >
          <p className="flex items-start gap-2.5 rounded-lg border border-[#E7C3BF] bg-[#FBEFEE] px-4 py-3 text-[13px] leading-relaxed text-[#3A3935]">
            <ShieldAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#D23C3C]" />
            Please don&apos;t include asset inventories, logs, credentials or confidential telemetry. There are no
            attachments by design, and a submission grants no access, order or activation.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
            <SelectField id="mm-intent" label="Inquiry intent" required value={intent} placeholder="Select…" options={INQUIRY_OPTIONS.intent} onChange={setIntent} />
            <SelectField id="mm-role" label="Role" hint="optional" value={role} options={INQUIRY_OPTIONS.role} onChange={setRole} />

            <div>
              <label htmlFor="mm-name" className={fieldLabel}>
                Name <span className="text-[#D23C3C]">*</span>
              </label>
              <input id="mm-name" type="text" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={fieldControl} />
            </div>
            <div>
              <label htmlFor="mm-email" className={fieldLabel}>
                Business email <span className="text-[#D23C3C]">*</span>
              </label>
              <input id="mm-email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className={fieldControl} />
            </div>
            <div>
              <label htmlFor="mm-org" className={fieldLabel}>
                Organization <span className="text-[#D23C3C]">*</span>
              </label>
              <input id="mm-org" type="text" autoComplete="organization" required value={organization} onChange={(e) => setOrganization(e.target.value)} placeholder="Company name" className={fieldControl} />
            </div>
            <SelectField id="mm-market" label="Requested market" hint="optional" value={market} options={INQUIRY_OPTIONS.market} onChange={setMarket} />

            <div className="md:col-span-2">
              <label htmlFor="mm-notes" className={fieldLabel}>
                What would you like to discuss? <span className={fieldHint}>(optional — high-level only)</span>
              </label>
              <textarea
                id="mm-notes"
                rows={3}
                maxLength={1000}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="A short, high-level description of your growth needs or question — no sensitive details."
                className={`${fieldControl} h-auto min-h-[80px] py-2.5`}
              />
            </div>

            <div className="space-y-3 md:col-span-2">
              <label className="flex cursor-pointer items-start gap-2.5 text-[13px] text-[#3A3935]">
                <input type="checkbox" checked={attachBrief} onChange={(e) => setAttachBrief(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-[#143A4A]" />
                <span>
                  Attach my scope brief (normalized selections only — no estate data).{" "}
                  <Link href="#growth-brief" className={`rounded text-[#C8382F] underline-offset-2 hover:underline ${focusRing}`}>
                    Edit brief
                  </Link>
                </span>
              </label>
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
              <label className="flex cursor-pointer items-start gap-2.5 text-[13px] text-[#3A3935]">
                <input type="checkbox" checked={optUpdates} onChange={(e) => setOptUpdates(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-[#143A4A]" />
                <span>
                  Send me occasional product updates. <span className="text-[#75726A]">Optional.</span>
                </span>
              </label>
            </div>

            <div className="flex flex-col items-start gap-3.5 border-t border-[#E3DCC9] pt-5 sm:flex-row sm:items-center md:col-span-2">
              <button type="submit" className={`shrink-0 rounded-lg px-5 py-3 text-[15px] font-semibold ${buttonStyles.red} ${focusRing}`}>
                Send inquiry
              </button>
              <p className="text-xs leading-relaxed text-[#75726A]">
                A request, not an order. You&apos;ll see a reference only once it&apos;s durably recorded — no access,
                activation or quote is created.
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
                <strong>Inquiry prepared for {organization.trim()}</strong> ({persona}, intent: {intent}).{" "}
                {attachBrief && `Scope brief attached (${briefSummary(brief)}). `}
                No reference is shown until a durable record exists, and no access, activation or quote has been
                created.
              </p>
            )}
          </div>
        </form>
      </Container>
    </section>
  );
}
