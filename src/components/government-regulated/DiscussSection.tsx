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
    b.sector !== NOT_SURE && b.sector,
    b.jurisdictions !== NOT_SURE && b.jurisdictions,
    b.deployment !== NOT_SURE && b.deployment,
    b.outcomes.length > 0 && b.outcomes.join(", "),
  ].filter(Boolean);
  return parts.length ? parts.join(" · ") : "all answers “Not sure”";
}

export function DiscussSection({ persona, brief }: DiscussSectionProps) {
  const [intent, setIntent] = useState("");
  const [role, setRole] = useState<string>("Prefer not to say");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [market, setMarket] = useState(NOT_SURE);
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
    <section
      id="discuss-requirements"
      aria-labelledby="gov-discuss-title"
      className="scroll-mt-24 bg-zoiko-beige py-16 sm:py-20"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <Eyebrow>Discuss Regulated Requirements</Eyebrow>
            <h2
              id="gov-discuss-title"
              className="mt-4 text-[30px] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#1B1B19] sm:text-4xl lg:text-[38px]"
            >
              Start a qualified conversation — safely
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#56554F]">
              A submission is a request for review, not an order, bid or award. We ask for the minimum to route you to
              the right specialist, and your requirements brief is attached only if you choose.
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#56554F]">
              Public-sector and regulated evaluations deserve clear boundaries: we never ask for classified, controlled
              or restricted information on this page.
            </p>
          </div>
          <figure className="relative mx-auto w-full max-w-[570px] lg:ml-auto">
            <div className="relative aspect-[564/450] overflow-hidden rounded-2xl shadow-[0_20px_45px_-24px_rgba(20,33,43,0.35)] ring-1 ring-black/5">
              <Image
                src="/images/government-regulated/discuss-joined-hands-collaboration.webp"
                alt="Colleagues joining hands in a show of collaboration across a shared review"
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
          aria-labelledby="gov-discuss-title"
          className="mt-10 rounded-xl border border-[#E3DCC9] bg-white p-5 shadow-[0_8px_28px_rgba(18,36,38,0.07),0_1px_2px_rgba(18,36,38,0.05)] sm:p-7"
        >
          <p className="flex items-start gap-2.5 rounded-lg border border-[#E7C3BF] bg-[#FBEFEE] px-4 py-3 text-[13px] leading-relaxed text-[#3A3935]">
            <ShieldAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#D23C3C]" />
            Please don&apos;t include classified, controlled, restricted or personal information, system identifiers,
            or tender documents. There are no attachments by design — restricted evidence is handled through an
            authorized route only.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
            <SelectField id="gov-intent" label="Inquiry intent" required value={intent} placeholder="Select…" options={INQUIRY_OPTIONS.intent} onChange={setIntent} />
            <SelectField id="gov-role" label="Role" hint="optional" value={role} options={INQUIRY_OPTIONS.role} onChange={setRole} />

            <div>
              <label htmlFor="gov-name" className={fieldLabel}>
                Name <span className="text-[#D23C3C]">*</span>
              </label>
              <input id="gov-name" type="text" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={fieldControl} />
            </div>
            <div>
              <label htmlFor="gov-email" className={fieldLabel}>
                Business email <span className="text-[#D23C3C]">*</span>
              </label>
              <input id="gov-email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@organization.gov" className={fieldControl} />
            </div>
            <div>
              <label htmlFor="gov-org" className={fieldLabel}>
                Organization <span className="text-[#D23C3C]">*</span>
              </label>
              <input id="gov-org" type="text" autoComplete="organization" required value={organization} onChange={(e) => setOrganization(e.target.value)} placeholder="Organization name" className={fieldControl} />
            </div>
            <SelectField id="gov-market" label="Requested market" hint="optional" value={market} options={INQUIRY_OPTIONS.market} onChange={setMarket} />

            <div className="md:col-span-2">
              <label htmlFor="gov-notes" className={fieldLabel}>
                What would you like to evaluate? <span className={fieldHint}>(optional — high-level only)</span>
              </label>
              <textarea
                id="gov-notes"
                rows={3}
                maxLength={1000}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="A short, high-level description of the requirements or question — no sensitive details."
                className={`${fieldControl} h-auto min-h-[80px] py-2.5`}
              />
            </div>

            <div className="space-y-3 md:col-span-2">
              <label className="flex cursor-pointer items-start gap-2.5 text-[13px] text-[#3A3935]">
                <input type="checkbox" checked={attachBrief} onChange={(e) => setAttachBrief(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-[#143A4A]" />
                <span>
                  Attach my requirements brief (normalized selections only — no raw data).{" "}
                  <Link href="#requirements-brief" className={`text-[#C8382F] underline-offset-2 hover:underline ${focusRing} rounded`}>
                    Edit brief
                  </Link>
                </span>
              </label>
              <label className="flex cursor-pointer items-start gap-2.5 text-[13px] text-[#3A3935]">
                <input type="checkbox" checked={acceptedPrivacy} onChange={(e) => setAcceptedPrivacy(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-[#143A4A]" />
                <span>
                  I&apos;ve read{" "}
                  <Link href="/privacy-notice" className={`underline underline-offset-2 hover:text-[#C8382F] ${focusRing} rounded`}>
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
                A request, not an order, bid or award. You&apos;ll see a reference only once it&apos;s durably recorded
                — no approval, certification or authorization is granted.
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
                {attachBrief && `Requirements brief attached (${briefSummary(brief)}). `}
                No reference is shown until a durable record exists, and nothing has been approved, certified or
                authorized.
              </p>
            )}
          </div>
        </form>
      </Container>
    </section>
  );
}
