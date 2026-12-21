"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import {
  INQUIRY_INTENTS,
  INQUIRY_MARKETS,
  INQUIRY_ROLES,
  countSetSignals,
  formatBriefSummary,
  type ScopeBrief,
} from "./data";
import { Container, SectionHeader, btnPrimary } from "./shared";

type FormFields = {
  intent: string;
  role: string;
  name: string;
  email: string;
  organization: string;
  market: string;
  notes: string;
  attachBrief: boolean;
  privacyAck: boolean;
  updatesOptIn: boolean;
};

type FieldErrors = Partial<Record<keyof FormFields, string>>;

const INITIAL_FORM: FormFields = {
  intent: INQUIRY_INTENTS[0] ?? "",
  role: INQUIRY_ROLES[0] ?? "",
  name: "",
  email: "",
  organization: "",
  market: INQUIRY_MARKETS[0] ?? "",
  notes: "",
  attachBrief: false,
  privacyAck: false,
  updatesOptIn: false,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(form: FormFields): FieldErrors {
  const errors: FieldErrors = {};
  if (!form.name.trim()) errors.name = "Name is required.";
  if (!form.email.trim()) errors.email = "Email is required.";
  else if (!EMAIL_PATTERN.test(form.email.trim())) errors.email = "Enter a valid email address.";
  if (!form.organization.trim()) errors.organization = "Organization is required.";
  if (!form.privacyAck) errors.privacyAck = "Please acknowledge the privacy notice to send your request.";
  return errors;
}

type InquiryPayload = FormFields & { scopeBriefSummary?: string };

// TODO(backend): no enterprise-inquiry API exists yet. POST the payload to it here once available.
function submitInquiry(_payload: InquiryPayload): void {}

const inputBase =
  "w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#14191E] focus:outline-none focus:ring-2 focus:ring-[#D63A3A]/30 focus:border-[#D63A3A]";
const labelClass = "mb-2 block text-[13px] font-semibold text-[#14191E]";
const optionalTag = <span className="font-normal text-[#7A8085]"> · optional</span>;
const requiredTag = (
  <span className="text-[#D63A3A]" aria-hidden="true">
    {" "}*
  </span>
);

export default function DiscussRequirementsSection({ brief }: { brief: ScopeBrief }) {
  const [form, setForm] = useState<FormFields>(INITIAL_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const update = <K extends keyof FormFields>(key: K, value: FormFields[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // The band-only brief summary is included only when the buyer explicitly opts in.
    submitInquiry({ ...form, scopeBriefSummary: form.attachBrief ? formatBriefSummary(brief) : undefined });
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
  };

  const fieldClass = (key: keyof FormFields) => `${inputBase} ${errors[key] ? "border-[#C53030]" : "border-[#D9D2C6]"}`;

  const errorProps = (key: keyof FormFields) => ({
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `qs-${key}-error` : undefined,
  });

  const errorText = (key: keyof FormFields) =>
    errors[key] ? (
      <p id={`qs-${key}-error`} className="mt-1 text-[11px] text-[#C53030]">
        {errors[key]}
      </p>
    ) : null;

  const signals = countSetSignals(brief);

  return (
    <section
      id="discuss-requirements"
      aria-labelledby="discuss-requirements-title"
      className="scroll-mt-20 bg-white py-14 sm:py-16"
    >
      <Container className="max-w-[860px]">
        <SectionHeader
          id="discuss-requirements-title"
          eyebrow="Discuss requirements"
          title="Start a qualified conversation"
          intro="A request for review — not an order. We ask only what's needed, never require a corporate domain by default, and don't promise a response time without an approved service policy. Attach your scope summary only if you choose."
        />

        <div className="mt-8 rounded-xl border border-[#E4DED3] bg-white p-5 sm:p-6">
          {submitted ? (
            <div role="status" className="py-8 text-center">
              <CheckCircle2 aria-hidden="true" className="mx-auto h-10 w-10 text-[#2E7D4F]" />
              <h3 className="mt-3 text-base font-bold text-[#14191E]">Thanks, {form.name.trim()}.</h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#646B70]">
                Your inquiry has been received as a request for review — not an order or an accepted engagement. A
                specialist will route it to the right owner and reply to{" "}
                <span className="font-semibold text-[#14191E]">{form.email.trim()}</span>.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-4 text-sm font-bold text-[#D63A3A] transition-colors hover:text-[#B92F2F]"
              >
                Start another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="qs-intent" className={labelClass}>
                    Intent{requiredTag}
                  </label>
                  <select
                    id="qs-intent"
                    required
                    value={form.intent}
                    onChange={(e) => update("intent", e.target.value)}
                    className={fieldClass("intent")}
                  >
                    {INQUIRY_INTENTS.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="qs-role" className={labelClass}>
                    Role{optionalTag}
                  </label>
                  <select
                    id="qs-role"
                    value={form.role}
                    onChange={(e) => update("role", e.target.value)}
                    className={fieldClass("role")}
                  >
                    {INQUIRY_ROLES.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="qs-name" className={labelClass}>
                    Name{requiredTag}
                  </label>
                  <input
                    id="qs-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    {...errorProps("name")}
                    className={fieldClass("name")}
                  />
                  {errorText("name")}
                </div>
                <div>
                  <label htmlFor="qs-email" className={labelClass}>
                    Business email{requiredTag}
                  </label>
                  <input
                    id="qs-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    {...errorProps("email")}
                    className={fieldClass("email")}
                  />
                  {errorText("email")}
                </div>
                <div>
                  <label htmlFor="qs-organization" className={labelClass}>
                    Organization{requiredTag}
                  </label>
                  <input
                    id="qs-organization"
                    type="text"
                    required
                    autoComplete="organization"
                    value={form.organization}
                    onChange={(e) => update("organization", e.target.value)}
                    {...errorProps("organization")}
                    className={fieldClass("organization")}
                  />
                  {errorText("organization")}
                </div>
                <div>
                  <label htmlFor="qs-market" className={labelClass}>
                    Country / market{optionalTag}
                  </label>
                  <select
                    id="qs-market"
                    value={form.market}
                    onChange={(e) => update("market", e.target.value)}
                    className={fieldClass("market")}
                  >
                    {INQUIRY_MARKETS.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="qs-notes" className={labelClass}>
                  Anything to add{optionalTag}
                </label>
                <textarea
                  id="qs-notes"
                  rows={3}
                  maxLength={2000}
                  value={form.notes}
                  onChange={(e) => update("notes", e.target.value)}
                  className={`${fieldClass("notes")} resize-y`}
                />
              </div>

              <div className="rounded-lg bg-[#F0EDE6] px-4 py-3">
                <div className="flex items-start gap-3">
                  <input
                    id="qs-attach"
                    type="checkbox"
                    checked={form.attachBrief}
                    onChange={(e) => update("attachBrief", e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[#D63A3A]"
                  />
                  <label htmlFor="qs-attach" className="text-xs leading-relaxed text-[#3D4349]">
                    Attach my scope-brief summary (normalized bands only — no sensitive data). Off by default.
                    {form.attachBrief && (
                      <span className="mt-1 block text-[#646B70]">
                        {signals > 0
                          ? `${signals} scope signal${signals === 1 ? "" : "s"} plus account state will be attached.`
                          : "Your brief is empty — only the account state will be attached."}{" "}
                        <a href="#scope-brief" className="font-semibold underline underline-offset-2">
                          Edit brief
                        </a>
                      </span>
                    )}
                  </label>
                </div>
              </div>

              <div className="rounded-lg bg-[#F0EDE6] px-4 py-3">
                <div className="flex items-start gap-3">
                  <input
                    id="qs-privacyAck"
                    type="checkbox"
                    required
                    checked={form.privacyAck}
                    onChange={(e) => update("privacyAck", e.target.checked)}
                    {...errorProps("privacyAck")}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[#D63A3A]"
                  />
                  <label htmlFor="qs-privacyAck" className="text-xs leading-relaxed text-[#3D4349]">
                    I acknowledge the privacy notice for handling this request.{" "}
                    <Link href="/privacy-notice" className="font-semibold underline underline-offset-2">
                      Privacy
                    </Link>
                  </label>
                </div>
                {errorText("privacyAck")}
              </div>

              <div className="rounded-lg bg-[#F0EDE6] px-4 py-3">
                <div className="flex items-start gap-3">
                  <input
                    id="qs-updates"
                    type="checkbox"
                    checked={form.updatesOptIn}
                    onChange={(e) => update("updatesOptIn", e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[#D63A3A]"
                  />
                  <label htmlFor="qs-updates" className="text-xs leading-relaxed text-[#3D4349]">
                    Optional: keep me informed about related updates. (Unchecked — never bundled with your request.)
                  </label>
                </div>
              </div>

              <button type="submit" className={btnPrimary}>
                Send inquiry
              </button>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}
