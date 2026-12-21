"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, CheckCircle2, ChevronDown, Shield } from "lucide-react";

const HIGHLIGHTS = [
  "Explore threat detection and investigation",
  "See governed AI and controlled response",
  "Discover verifiable evidence for assurance",
];

const NEXT_STEPS = [
  "Submit your request",
  "Connect with our team",
  "Experience ZoikoShield",
];

const COUNTRIES = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "France",
  "Netherlands",
  "Ireland",
  "India",
  "Singapore",
  "United Arab Emirates",
  "Other",
];

const INTERESTS = [
  "Threat detection & investigation",
  "Governed AI & controlled response",
  "Compliance & audit evidence",
  "Managed defense services",
  "Executive risk reporting",
  "Something else",
];

type FormFields = {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  country: string;
  interest: string;
  details: string;
  updates: boolean;
};

type FieldErrors = Partial<Record<keyof FormFields, string>>;

const INITIAL_FORM: FormFields = {
  firstName: "",
  lastName: "",
  email: "",
  company: "",
  country: "",
  interest: "",
  details: "",
  updates: false,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputBase =
  "w-full bg-white text-[#111827] text-sm px-3.5 py-2.5 h-[38px] rounded-md border focus:outline-none focus:ring-2 focus:ring-[#A51C1C]/40 focus:border-[#A51C1C] transition-colors";

function validate(form: FormFields): FieldErrors {
  const errors: FieldErrors = {};
  if (!form.firstName.trim()) errors.firstName = "First name is required.";
  if (!form.lastName.trim()) errors.lastName = "Last name is required.";
  if (!form.email.trim()) errors.email = "Work email is required.";
  else if (!EMAIL_PATTERN.test(form.email.trim()))
    errors.email = "Enter a valid email address.";
  if (!form.company.trim()) errors.company = "Company is required.";
  if (!form.country) errors.country = "Select a country or region.";
  return errors;
}

function Label({
  htmlFor,
  required,
  children,
}: {
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="block text-[13px] font-semibold text-[#111827] mb-2"
    >
      {children}
      {required && (
        <span className="text-[#C53030] ml-1" aria-hidden="true">
          *
        </span>
      )}
    </label>
  );
}

export default function SeeZoikoshieldInAction() {
  const [form, setForm] = useState<FormFields>(INITIAL_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [showDetails, setShowDetails] = useState(false);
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

    // TODO(backend): no demo-request API exists yet. POST `form` to it here once available.
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setShowDetails(false);
    setSubmitted(false);
  };

  const fieldClass = (key: keyof FormFields) =>
    `${inputBase} ${errors[key] ? "border-[#C53030]" : "border-[#D1D5DB]"}`;

  const errorProps = (key: keyof FormFields) => ({
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `demo-${key}-error` : undefined,
  });

  const errorText = (key: keyof FormFields) =>
    errors[key] ? (
      <p id={`demo-${key}-error`} className="mt-1 text-[11px] text-[#C53030]">
        {errors[key]}
      </p>
    ) : null;

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0C3A4D] via-[#0A2C3C] to-[#06202D] text-white font-sans antialiased">
      {/* Faint shield watermark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 260 320"
        fill="none"
        className="pointer-events-none absolute left-[30%] bottom-[-80px] w-[260px] h-[320px] text-white/[0.06] hidden lg:block"
      >
        <path
          d="M130 6 L250 52 V150 C250 228 196 284 130 314 C64 284 10 228 10 150 V52 Z"
          stroke="currentColor"
          strokeWidth="10"
        />
        <path
          d="M130 30 L228 68 V152 C228 216 184 264 130 290 C76 264 32 216 32 152 V68 Z"
          stroke="currentColor"
          strokeWidth="4"
        />
      </svg>

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-[72px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left column */}
        <div className="lg:col-span-6 lg:pt-6">
          <p className="flex items-center gap-3 text-[11px] sm:text-xs font-bold tracking-[0.14em] uppercase text-white/90 mb-5">
            <span className="inline-block w-6 h-[2px] bg-[#D9412E]" />
            Enterprise Cybersecurity Platform
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight leading-[1.08] mb-6">
            See ZoikoShield <br className="hidden sm:block" />
            in action.
          </h1>

          <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-[400px] mb-8">
            Discover how ZoikoShield can support your security and assurance
            priorities.
          </p>

          <ul className="space-y-4 pb-9 border-b border-white/15 max-w-[440px]">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-center gap-3.5">
                <span className="w-[26px] h-[26px] rounded-full border-[1.5px] border-[#D9412E] text-[#D9412E] flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                </span>
                <span className="text-sm sm:text-base text-white/90">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <h2 className="text-xl sm:text-[22px] font-bold mt-9 mb-6">
            What happens next?
          </h2>

          <ol className="space-y-4">
            {NEXT_STEPS.map((step, i) => (
              <li key={step} className="flex items-center gap-4">
                <span className="w-[30px] h-[30px] rounded-full border-[1.5px] border-[#D9412E] text-[#F0A79B] text-[11px] font-bold flex items-center justify-center shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-sm sm:text-base text-white/90">
                  {step}
                </span>
              </li>
            ))}
          </ol>

          <Link
            href="/trust-center"
            className="inline-flex items-center gap-2.5 mt-12 text-sm sm:text-base font-medium text-white underline underline-offset-4 decoration-white/60 hover:decoration-white transition-colors"
          >
            <Shield className="w-4 h-4" />
            Explore our Trust Center
          </Link>
        </div>

        {/* Right column: form card */}
        <div className="lg:col-span-6 bg-white text-[#111827] rounded-2xl p-6 sm:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
          <h3 className="text-2xl sm:text-[26px] font-extrabold tracking-tight mb-1.5">
            Request your tailored demo
          </h3>
          <p className="text-sm text-[#4B5563] mb-7">
            Tell us a little about your organization.
          </p>

          {submitted ? (
            <div
              role="status"
              className="rounded-xl border border-[#D1D5DB] p-6 text-center space-y-3"
            >
              <CheckCircle2 className="w-10 h-10 text-[#2C6E63] mx-auto" />
              <h4 className="text-base font-bold">
                Thanks, {form.firstName.trim()}.
              </h4>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                Your demo request has been received. Our team will contact you
                at{" "}
                <span className="font-semibold text-[#111827]">
                  {form.email.trim()}
                </span>{" "}
                to arrange a time.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="text-sm font-bold text-[#A51C1C] hover:text-[#8A1717] transition-colors"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="demo-firstName" required>
                    First name
                  </Label>
                  <input
                    id="demo-firstName"
                    type="text"
                    autoComplete="given-name"
                    value={form.firstName}
                    onChange={(e) => update("firstName", e.target.value)}
                    {...errorProps("firstName")}
                    className={fieldClass("firstName")}
                  />
                  {errorText("firstName")}
                </div>
                <div>
                  <Label htmlFor="demo-lastName" required>
                    Last name
                  </Label>
                  <input
                    id="demo-lastName"
                    type="text"
                    autoComplete="family-name"
                    value={form.lastName}
                    onChange={(e) => update("lastName", e.target.value)}
                    {...errorProps("lastName")}
                    className={fieldClass("lastName")}
                  />
                  {errorText("lastName")}
                </div>
              </div>

              <div>
                <Label htmlFor="demo-email" required>
                  Work email
                </Label>
                <input
                  id="demo-email"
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
                <Label htmlFor="demo-company" required>
                  Company
                </Label>
                <input
                  id="demo-company"
                  type="text"
                  autoComplete="organization"
                  value={form.company}
                  onChange={(e) => update("company", e.target.value)}
                  {...errorProps("company")}
                  className={fieldClass("company")}
                />
                {errorText("company")}
              </div>

              <div>
                <Label htmlFor="demo-country" required>
                  Country or region
                </Label>
                <div className="relative">
                  <ChevronDown className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#111827]" />
                  <select
                    id="demo-country"
                    autoComplete="country-name"
                    value={form.country}
                    onChange={(e) => update("country", e.target.value)}
                    {...errorProps("country")}
                    className={`${fieldClass("country")} appearance-none pl-6 py-0 ${form.country ? "" : "text-[#374151]"}`}
                  >
                    <option value="">Select country or region</option>
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                {errorText("country")}
              </div>

              <div>
                <Label htmlFor="demo-interest">Primary interest (optional)</Label>
                <div className="relative">
                  <ChevronDown className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#111827]" />
                  <select
                    id="demo-interest"
                    value={form.interest}
                    onChange={(e) => update("interest", e.target.value)}
                    className={`${inputBase} border-[#D1D5DB] appearance-none pl-6 py-0 ${form.interest ? "" : "text-[#374151]"}`}
                  >
                    <option value="">Select your priority</option>
                    {INTERESTS.map((i) => (
                      <option key={i} value={i}>
                        {i}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => setShowDetails((v) => !v)}
                  aria-expanded={showDetails}
                  aria-controls="demo-details"
                  className="text-[13px] font-bold text-[#A51C1C] hover:text-[#8A1717] transition-colors"
                >
                  {showDetails ? "− Hide context" : "+ Add context (optional)"}
                </button>
                {showDetails && (
                  <div className="mt-2">
                    <label htmlFor="demo-details" className="sr-only">
                      Additional context
                    </label>
                    <textarea
                      id="demo-details"
                      rows={4}
                      maxLength={1000}
                      value={form.details}
                      onChange={(e) => update("details", e.target.value)}
                      placeholder="Team size, tools you use today, or what you'd like the demo to focus on."
                      className={`${inputBase} h-auto border-[#D1D5DB] resize-y`}
                    />
                  </div>
                )}
                <p className="mt-2 text-xs text-[#4B5563]">
                  Please do not include passwords or sensitive incident data.
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  id="demo-updates"
                  checked={form.updates}
                  onChange={(e) => update("updates", e.target.checked)}
                  className="w-4 h-4 rounded-sm border-[#6B7280] accent-[#A51C1C]"
                />
                <label
                  htmlFor="demo-updates"
                  className="text-[13px] font-semibold text-[#111827]"
                >
                  Send me occasional ZoikoShield product updates (optional).
                </label>
              </div>

              <p className="text-xs text-[#4B5563]">
                We use your information to respond to your request.{" "}
                <Link
                  href="/privacy-notice"
                  className="text-[#A51C1C] font-semibold underline underline-offset-2"
                >
                  Privacy Notice.
                </Link>
              </p>

              <button
                type="submit"
                className="w-full bg-[#A51C1C] hover:bg-[#8A1717] text-white text-base font-bold py-3.5 rounded-md transition-colors shadow-sm"
              >
                Request My Demo
              </button>

              <p className="text-center text-xs text-[#4B5563]">
                No purchase obligation.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
