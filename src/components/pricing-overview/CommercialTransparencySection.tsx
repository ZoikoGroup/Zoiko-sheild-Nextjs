import React from "react";
import { Check, X } from "lucide-react";
import { ButtonLink, Container, SectionHeading } from "./shared";

const commitments = [
  { title: "Quote authority", body: "Only an approved quote or order form is binding. Everything else is indicative." },
  { title: "Currency", body: "We display supported currency only, and disclose it — never a hidden geo-switch." },
  { title: "Taxes", body: "Tax treatment is stated only where it's authoritative and applicable." },
  { title: "Billing cadence", body: "Monthly, annual, or multi-year — shown only when it's real." },
  { title: "Renewal", body: "Linked to authoritative terms and order form; never invented." },
  { title: "Minimums", body: "Disclosed only if a current minimum actually applies." },
  { title: "Implementation", body: "One-time versus recurring costs are separated where applicable." },
  {
    title: "Unit definitions",
    body: "Every public unit — per user, device, node, asset — has a plain-language definition.",
  },
];

const doList = [
  "Explain why scope-based pricing needs inputs.",
  'Show "Contact Sales" only when scope is genuinely custom.',
  "Give a real rationale for any recommended plan.",
  "Disclose every estimate assumption.",
  "Let you compare and estimate freely.",
  "Keep downscope and account routes findable.",
];

const neverList = [
  "Lead-gate the basic pricing model explanation.",
  'Use "Contact Sales" to conceal a standard price.',
  'Show fake "Most Popular" badges without basis.',
  "Use false precision or hidden fees.",
  "Run countdown timers or fake scarcity.",
  "Add retention friction to reducing scope.",
];

export function CommercialTransparencySection() {
  return (
    <section aria-labelledby="transparency-title" className="bg-[#EFE7DD] py-20 lg:py-24">
      <Container>
        <SectionHeading
          id="transparency-title"
          index="12"
          label="Commercial transparency"
          title="What we commit to showing you clearly"
          intro="When numbers exist, you'll always see the unit, cadence, currency, and tax or term context — and which quote authority is binding."
        />

        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {commitments.map((c) => (
            <li key={c.title} className="rounded-xl border border-[#EADFD3] bg-[#FDFBF7] p-5">
              <h3 className="font-hanken text-[15px] font-bold text-[#14212B]">{c.title}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#5F6B73]">{c.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-6 grid grid-cols-1 overflow-hidden rounded-xl border border-[#EADFD3] md:grid-cols-2">
          <div className="bg-[#E3F1EE] p-6 sm:p-7">
            <h3 className="flex items-center gap-2 font-hanken text-base font-bold text-[#1B5E54]">
              <Check aria-hidden="true" className="h-5 w-5" strokeWidth={2.5} />
              What we do
            </h3>
            <ul className="mt-4 space-y-3">
              {doList.map((d) => (
                <li key={d} className="flex items-start gap-2.5 text-sm text-[#14212B]">
                  <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#1F7A6D]" strokeWidth={2.5} />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-[#F8E4E2] p-6 sm:p-7">
            <h3 className="flex items-center gap-2 font-hanken text-base font-bold text-[#B0322A]">
              <X aria-hidden="true" className="h-5 w-5" strokeWidth={2.5} />
              What we never do
            </h3>
            <ul className="mt-4 space-y-3">
              {neverList.map((d) => (
                <li key={d} className="flex items-start gap-2.5 text-sm text-[#14212B]">
                  <X aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#D63F2D]" strokeWidth={2.5} />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ButtonLink href="/pricing-faq" variant="secondary" arrow className="mt-6">
          Read the Pricing FAQ
        </ButtonLink>
      </Container>
    </section>
  );
}
