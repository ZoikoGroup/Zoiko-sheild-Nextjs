"use client";

import React, { useState } from "react";
import SectionEyebrow from "./SectionEyebrow";
import type { BuyerIdentity, ScopeBriefState } from "./data";

interface DiscussRequirementsSectionProps {
  buyerIdentity: BuyerIdentity;
  scopeBrief: ScopeBriefState;
  attachBrief: boolean;
  onToggleAttachBrief: (checked: boolean) => void;
}

export default function DiscussRequirementsSection({
  buyerIdentity,
  scopeBrief,
  attachBrief,
  onToggleAttachBrief,
}: DiscussRequirementsSectionProps) {
  const [intent, setIntent] = useState("");
  const [role, setRole] = useState("Prefer not to say");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [country, setCountry] = useState("Not sure");
  const [notes, setNotes] = useState("");
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [optUpdates, setOptUpdates] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!intent || !name.trim() || !email.trim() || !organization.trim()) {
      setError("Please complete all required fields marked with *.");
      setSubmitted(false);
      return;
    }
    if (!acceptedPrivacy) {
      setError(
        "Please confirm that you have read how your information is used."
      );
      setSubmitted(false);
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <section id="discuss-requirements" className="w-full bg-[#F5F4EF] py-[58px]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-7">
        <SectionEyebrow text="Discuss Enterprise Requirements" />

        <h2 className="pt-[14px] font-sans text-[28px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#1B1B18] sm:text-[34px] lg:text-[38px] lg:leading-[42.56px]">
          Start a qualified conversation
        </h2>

        <p className="max-w-[760px] pt-[6px] font-sans text-[16px] font-normal leading-[24.8px] text-[#4C4A44]">
          A submission is a request for review — not an order, an offer or a
          quote. We ask for the minimum needed to route you to the right human
          owner, and your scope brief is attached only if you choose.
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-[26px] rounded-[12px] border border-[#E2DED3] bg-white p-5 shadow-[0_8px_28px_rgba(18,36,38,0.06),0_1px_2px_rgba(18,36,38,0.05)] sm:p-7"
        >
          <div className="grid grid-cols-1 gap-x-[22px] gap-y-[18px] md:grid-cols-2">
            {/* Inquiry intent * */}
            <div className="flex flex-col">
              <label
                htmlFor="inquiry-intent"
                className="pb-[6px] font-sans text-[13px] font-semibold leading-[20.15px] text-[#1B1B18]"
              >
                Inquiry intent <span className="text-[#D23B3B]">*</span>
              </label>
              <div className="relative">
                <select
                  id="inquiry-intent"
                  value={intent}
                  onChange={(e) => setIntent(e.target.value)}
                  className="h-[41px] w-full appearance-none rounded-[8px] border border-[#D6D1C4] bg-[#F5F4EF] pl-3 pr-9 font-sans text-[14px] text-[#1B1B18] focus:border-[#123C4C] focus:outline-none"
                >
                  <option value="">Select…</option>
                  <option value="Enterprise architecture & deployment review">
                    Enterprise architecture &amp; deployment review
                  </option>
                  <option value="Multi-entity / multi-region scoping">
                    Multi-entity / multi-region scoping
                  </option>
                  <option value="Assurance & Trust Center evidence request">
                    Assurance &amp; Trust Center evidence request
                  </option>
                  <option value="Optional security extensions & pricing">
                    Optional security extensions &amp; pricing
                  </option>
                  <option value="Existing customer expansion / change">
                    Existing customer expansion / change
                  </option>
                </select>
                <img
                  src="/images/enterprise-custom/icon-dropdown-chevron.svg"
                  alt=""
                  width={10}
                  height={6}
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-1/2 h-[6px] w-[10px] -translate-y-1/2"
                />
              </div>
            </div>

            {/* Role / contact preference */}
            <div className="flex flex-col">
              <label
                htmlFor="inquiry-role"
                className="pb-[6px] font-sans text-[13px] font-semibold leading-[20.15px] text-[#1B1B18]"
              >
                Role / contact preference{" "}
                <span className="font-normal text-[#75726A]">(optional)</span>
              </label>
              <div className="relative">
                <select
                  id="inquiry-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="h-[41px] w-full appearance-none rounded-[8px] border border-[#D6D1C4] bg-[#F5F4EF] pl-3 pr-9 font-sans text-[14px] text-[#1B1B18] focus:border-[#123C4C] focus:outline-none"
                >
                  <option value="Prefer not to say">Prefer not to say</option>
                  <option value="CISO / Security Leadership">
                    CISO / Security Leadership
                  </option>
                  <option value="Security / Cloud Architecture">
                    Security / Cloud Architecture
                  </option>
                  <option value="Procurement / Legal">
                    Procurement / Legal
                  </option>
                  <option value="Compliance / Audit">Compliance / Audit</option>
                </select>
                <img
                  src="/images/enterprise-custom/icon-dropdown-chevron.svg"
                  alt=""
                  width={10}
                  height={6}
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-1/2 h-[6px] w-[10px] -translate-y-1/2"
                />
              </div>
            </div>

            {/* Name * */}
            <div className="flex flex-col">
              <label
                htmlFor="inquiry-name"
                className="pb-[6px] font-sans text-[13px] font-semibold leading-[20.15px] text-[#1B1B18]"
              >
                Name <span className="text-[#D23B3B]">*</span>
              </label>
              <input
                id="inquiry-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="h-[41px] w-full rounded-[8px] border border-[#D6D1C4] bg-[#F5F4EF] px-3 font-sans text-[14px] text-[#1B1B18] placeholder:text-[#757575] focus:border-[#123C4C] focus:outline-none"
              />
            </div>

            {/* Business email * */}
            <div className="flex flex-col">
              <label
                htmlFor="inquiry-email"
                className="pb-[6px] font-sans text-[13px] font-semibold leading-[20.15px] text-[#1B1B18]"
              >
                Business email <span className="text-[#D23B3B]">*</span>
              </label>
              <input
                id="inquiry-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="h-[41px] w-full rounded-[8px] border border-[#D6D1C4] bg-[#F5F4EF] px-3 font-sans text-[14px] text-[#1B1B18] placeholder:text-[#757575] focus:border-[#123C4C] focus:outline-none"
              />
            </div>

            {/* Organization * */}
            <div className="flex flex-col">
              <label
                htmlFor="inquiry-org"
                className="pb-[6px] font-sans text-[13px] font-semibold leading-[20.15px] text-[#1B1B18]"
              >
                Organization <span className="text-[#D23B3B]">*</span>
              </label>
              <input
                id="inquiry-org"
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="Company name"
                className="h-[41px] w-full rounded-[8px] border border-[#D6D1C4] bg-[#F5F4EF] px-3 font-sans text-[14px] text-[#1B1B18] placeholder:text-[#757575] focus:border-[#123C4C] focus:outline-none"
              />
            </div>

            {/* Country / market */}
            <div className="flex flex-col">
              <label
                htmlFor="inquiry-country"
                className="pb-[6px] font-sans text-[13px] font-semibold leading-[20.15px] text-[#1B1B18]"
              >
                Country / market{" "}
                <span className="font-normal text-[#75726A]">(optional)</span>
              </label>
              <div className="relative">
                <select
                  id="inquiry-country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="h-[41px] w-full appearance-none rounded-[8px] border border-[#D6D1C4] bg-[#F5F4EF] pl-3 pr-9 font-sans text-[14px] text-[#1B1B18] focus:border-[#123C4C] focus:outline-none"
                >
                  <option value="Not sure">Not sure</option>
                  <option value="United States">United States</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="European Union">European Union</option>
                  <option value="APAC">APAC</option>
                  <option value="Middle East">Middle East</option>
                  <option value="Global">Global</option>
                </select>
                <img
                  src="/images/enterprise-custom/icon-dropdown-chevron.svg"
                  alt=""
                  width={10}
                  height={6}
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-1/2 h-[6px] w-[10px] -translate-y-1/2"
                />
              </div>
            </div>

            {/* Discussion textarea */}
            <div className="flex flex-col md:col-span-2">
              <label
                htmlFor="inquiry-notes"
                className="pb-[6px] font-sans text-[13px] font-semibold leading-[20.15px] text-[#1B1B18]"
              >
                What would you like to discuss?{" "}
                <span className="font-normal text-[#75726A]">
                  (optional — no credentials, logs or sensitive data)
                </span>
              </label>
              <textarea
                id="inquiry-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="A short description of your requirements or question."
                className="min-h-[80px] w-full rounded-[8px] border border-[#D6D1C4] bg-[#F5F4EF] px-3 py-2.5 font-sans text-[14px] text-[#1B1B18] placeholder:text-[#757575] focus:border-[#123C4C] focus:outline-none"
              />
            </div>

            {/* Checkboxes */}
            <div className="space-y-2.5 md:col-span-2">
              <label className="flex cursor-pointer items-start gap-2.5">
                <input
                  type="checkbox"
                  checked={attachBrief}
                  onChange={(e) => onToggleAttachBrief(e.target.checked)}
                  className="mt-[2px] h-[17px] w-[17px] shrink-0 rounded border border-[#D6D1C4] accent-[#123C4C]"
                />
                <span className="font-sans text-[13px] font-normal leading-[20.15px] text-[#4C4A44]">
                  Attach my scope brief (normalized selections only — no raw
                  data).
                </span>
              </label>

              <label className="flex cursor-pointer items-start gap-2.5">
                <input
                  type="checkbox"
                  checked={acceptedPrivacy}
                  onChange={(e) => setAcceptedPrivacy(e.target.checked)}
                  className="mt-[2px] h-[17px] w-[17px] shrink-0 rounded border border-[#D6D1C4] accent-[#123C4C]"
                />
                <span className="font-sans text-[13px] font-normal leading-[20.15px] text-[#4C4A44]">
                  I&apos;ve read how my information is used.{" "}
                  <span className="text-[#75726A]">Required.</span>
                </span>
              </label>

              <label className="flex cursor-pointer items-start gap-2.5">
                <input
                  type="checkbox"
                  checked={optUpdates}
                  onChange={(e) => setOptUpdates(e.target.checked)}
                  className="mt-[2px] h-[17px] w-[17px] shrink-0 rounded border border-[#D6D1C4] accent-[#123C4C]"
                />
                <span className="font-sans text-[13px] font-normal leading-[20.15px] text-[#4C4A44]">
                  Send me occasional product updates.{" "}
                  <span className="text-[#75726A]">Optional.</span>
                </span>
              </label>
            </div>

            {/* Submit Row */}
            <div className="flex flex-col items-start gap-[14px] border-t border-[#E2DED3] pt-4 sm:flex-row sm:items-center md:col-span-2">
              <button
                type="submit"
                className="inline-flex shrink-0 items-center justify-center rounded-[7px] bg-[#D23B3B] px-5 py-3 font-sans text-[14.5px] font-semibold leading-[22.48px] text-white transition-colors hover:bg-[#B83030]"
              >
                Send inquiry
              </button>
              <p className="font-sans text-[12px] font-normal leading-[18.6px] text-[#75726A]">
                Submission is a request, not an order. You&apos;ll see a
                reference only once your request is durably recorded — no fake
                ticket, no implied SLA.
              </p>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-4 rounded-[8px] border border-[#D23B3B] bg-[#FBF2EF] px-4 py-3 font-sans text-[13px] text-[#B83030]"
            >
              {error}
            </div>
          )}

          {submitted && (
            <div
              role="status"
              className="mt-4 rounded-[8px] border border-[#2F7D5B]/30 bg-[#E2F0E8] px-4 py-3 font-sans text-[13px] leading-[20px] text-[#2F7D5B]"
            >
              <strong>Inquiry prepared for {organization}</strong> ({buyerIdentity}
              , intent: {intent}).{" "}
              {attachBrief &&
                `Normalized scope brief attached (${scopeBrief.orgSizeBand}, ${scopeBrief.entityCountBand}, ${
                  scopeBrief.intendedMarkets.length > 0
                    ? scopeBrief.intendedMarkets.join(", ")
                    : "no markets specified"
                }). `}
              No synthetic ticket reference is generated until a durable
              backend submission is recorded.
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
