"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, CheckCircle2, Clock, ShieldCheck } from "lucide-react";
import { TOPICS } from "./data";
import { Container, SectionHeader } from "./shared";

type FormFields = {
  name: string;
  email: string;
  organization: string;
  topic: string;
  question: string;
  consent: boolean;
};

type FieldErrors = Partial<Record<keyof FormFields, string>>;

const INITIAL_FORM: FormFields = {
  name: "",
  email: "",
  organization: "",
  topic: TOPICS[0] ?? "",
  question: "",
  consent: false,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(form: FormFields): FieldErrors {
  const errors: FieldErrors = {};
  if (!form.name.trim()) errors.name = "Name is required.";
  if (!form.email.trim()) errors.email = "Work email is required.";
  else if (!EMAIL_PATTERN.test(form.email.trim())) errors.email = "Enter a valid email address.";
  if (!form.question.trim()) errors.question = "Please enter your question.";
  if (!form.consent) errors.consent = "Consent is required so we can reply.";
  return errors;
}

const ASSURANCES = [
  {
    icon: ShieldCheck,
    title: "No lead gate first",
    body: "Every answer above is readable without a form. This is only for a precise, documented reply.",
  },
  {
    icon: Clock,
    title: "No promised SLA",
    body: "We won't state a response time unless an approved service commitment applies to you.",
  },
  {
    icon: Check,
    title: "Existing customer?",
    body: "For contract-specific changes, your account team is the fastest, authenticated route.",
  },
];

const inputBase =
  "w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#14191E] focus:outline-none focus:ring-2 focus:ring-[#D63A3A]/30 focus:border-[#D63A3A]";

export default function AskQuestionSection() {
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

    // TODO(backend): no pricing-question API exists yet. POST `form` to it here once available.
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
  };

  const fieldClass = (key: keyof FormFields) =>
    `${inputBase} ${errors[key] ? "border-[#C53030]" : "border-[#D9D2C6]"}`;

  const errorProps = (key: keyof FormFields) => ({
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `ask-${key}-error` : undefined,
  });

  const errorText = (key: keyof FormFields) =>
    errors[key] ? (
      <p id={`ask-${key}-error`} className="mt-1 text-[11px] text-[#C53030]">
        {errors[key]}
      </p>
    ) : null;

  const labelClass = "mb-2 block text-[13px] font-semibold text-[#14191E]";

  return (
    <section id="ask-a-question" aria-labelledby="ask-question-title" className="scroll-mt-20 bg-[#F7F5F0] py-14 sm:py-16">
      <Container>
        <SectionHeader
          id="ask-question-title"
          eyebrow="Ask a question"
          title="Didn't find it? Ask for a precise answer"
          intro="Get a documented response through an approved channel. We ask only what's needed — and never promise a response time without an approved service commitment."
        />

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-xl border border-[#E4DED3] bg-white p-5 sm:p-6">
            {submitted ? (
              <div role="status" className="py-8 text-center">
                <CheckCircle2 aria-hidden="true" className="mx-auto h-10 w-10 text-[#2E7D4F]" />
                <h3 className="mt-3 text-base font-bold text-[#14191E]">Thanks, {form.name.trim()}.</h3>
                <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[#646B70]">
                  Your question has been received and routed to the team that owns the answer. We&apos;ll reply to{" "}
                  <span className="font-semibold text-[#14191E]">{form.email.trim()}</span> through an approved channel.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-4 text-sm font-bold text-[#D63A3A] transition-colors hover:text-[#B92F2F]"
                >
                  Ask another question
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="ask-name" className={labelClass}>
                      Name
                    </label>
                    <input
                      id="ask-name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      {...errorProps("name")}
                      className={fieldClass("name")}
                    />
                    {errorText("name")}
                  </div>
                  <div>
                    <label htmlFor="ask-email" className={labelClass}>
                      Work email
                    </label>
                    <input
                      id="ask-email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      {...errorProps("email")}
                      className={fieldClass("email")}
                    />
                    {errorText("email")}
                  </div>
                  <div>
                    <label htmlFor="ask-organization" className={labelClass}>
                      Organization
                    </label>
                    <input
                      id="ask-organization"
                      type="text"
                      autoComplete="organization"
                      value={form.organization}
                      onChange={(e) => update("organization", e.target.value)}
                      className={fieldClass("organization")}
                    />
                  </div>
                  <div>
                    <label htmlFor="ask-topic" className={labelClass}>
                      Topic
                    </label>
                    <select
                      id="ask-topic"
                      value={form.topic}
                      onChange={(e) => update("topic", e.target.value)}
                      className={fieldClass("topic")}
                    >
                      {TOPICS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="ask-question" className={labelClass}>
                    Your question
                  </label>
                  <textarea
                    id="ask-question"
                    rows={3}
                    maxLength={2000}
                    value={form.question}
                    onChange={(e) => update("question", e.target.value)}
                    {...errorProps("question")}
                    className={`${fieldClass("question")} resize-y`}
                  />
                  {errorText("question")}
                </div>

                <div className="rounded-lg bg-[#F0ECE5] px-4 py-3">
                  <div className="flex items-start gap-3">
                    <input
                      id="ask-consent"
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) => update("consent", e.target.checked)}
                      {...errorProps("consent")}
                      className="mt-0.5 h-4 w-4 shrink-0 accent-[#D63A3A]"
                    />
                    <label htmlFor="ask-consent" className="text-xs leading-relaxed text-[#3D4349]">
                      I consent to being contacted about this question. My question and contact details are processed
                      under the{" "}
                      <Link href="/privacy-notice" className="font-semibold underline underline-offset-2">
                        privacy notice
                      </Link>
                      ; no financial or sensitive data is required.
                    </label>
                  </div>
                  {errorText("consent")}
                </div>

                <button
                  type="submit"
                  className="rounded-lg bg-[#D63A3A] px-6 py-3 text-[15px] font-semibold text-white shadow-[0_6px_16px_rgba(214,58,58,0.3)] transition-colors hover:bg-[#B92F2F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D63A3A]"
                >
                  Submit question
                </button>
              </form>
            )}
          </div>

          <ul className="space-y-3">
            {ASSURANCES.map(({ icon: Icon, title, body }) => (
              <li key={title} className="rounded-xl border border-[#E4DED3] bg-white p-5">
                <p className="flex items-center gap-2.5 text-sm font-bold text-[#14191E]">
                  <Icon aria-hidden="true" className="h-4 w-4 text-[#123B4A]" />
                  {title}
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-[#646B70]">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
