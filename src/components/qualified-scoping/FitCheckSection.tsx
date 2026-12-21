"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { FIT_FACTORS } from "./data";
import { Container, SectionHeader } from "./shared";

export default function FitCheckSection() {
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (id: string) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const onlyStandard = selected.length > 0 && selected.every((id) => id === "standard" || id === "unsure");

  return (
    <section aria-labelledby="fit-check-title" className="bg-white py-14 sm:py-16">
      <Container>
        <SectionHeader
          id="fit-check-title"
          eyebrow="Fit check"
          title="Is Enterprise the right path?"
          intro="Select any complexity factors that apply. If your needs are standard, a published plan may fit — we won't push bespoke scoping on company size alone. Nothing here is a recommendation or a lead score."
        />

        <fieldset className="mt-8 rounded-xl border border-[#E4DED3] p-5 sm:p-6">
          <legend className="sr-only">Complexity factors</legend>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {FIT_FACTORS.map((f) => {
              const checked = selected.includes(f.id);
              return (
                <label
                  key={f.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-lg border px-4 py-3 transition-colors focus-within:ring-2 focus-within:ring-[#D63A3A]/30 ${
                    checked ? "border-[#123B4A] bg-[#F3F7F8]" : "border-[#E4DED3] hover:border-[#CFC7B9]"
                  }`}
                >
                  <input type="checkbox" checked={checked} onChange={() => toggle(f.id)} className="sr-only" />
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                      checked ? "border-[#123B4A] bg-[#123B4A] text-white" : "border-[#CFC7B9] bg-white"
                    }`}
                  >
                    {checked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-[#14191E]">{f.title}</span>
                    <span className="mt-0.5 block text-xs text-[#646B70]">{f.description}</span>
                  </span>
                </label>
              );
            })}
          </div>

          <p aria-live="polite" className="mt-4 min-h-[1.25rem] text-[13px] text-[#646B70]">
            {selected.length === 0 ? null : onlyStandard ? (
              <>
                Standard needs are often covered by a published plan —{" "}
                <Link href="/compare-plans" className="font-semibold text-[#D63A3A] hover:text-[#B92F2F]">
                  compare plans →
                </Link>
              </>
            ) : (
              <>
                {selected.length} factor{selected.length === 1 ? "" : "s"} selected. These frame a conversation — they
                don&apos;t decide one.{" "}
                <a href="#scope-brief" className="font-semibold text-[#D63A3A] hover:text-[#B92F2F]">
                  Sketch your scope →
                </a>
              </>
            )}
          </p>
        </fieldset>
      </Container>
    </section>
  );
}
