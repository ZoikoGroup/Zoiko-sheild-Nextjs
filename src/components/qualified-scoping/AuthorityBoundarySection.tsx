import React from "react";
import { Check, X } from "lucide-react";
import { BOUNDARY_DOES, BOUNDARY_DOES_NOT } from "./data";
import { Container, SectionHeader } from "./shared";

export default function AuthorityBoundarySection() {
  return (
    <section aria-labelledby="authority-boundary-title" className="bg-[#F0EDE6] py-14 sm:py-16">
      <Container>
        <SectionHeader
          id="authority-boundary-title"
          eyebrow="Architecture & authority boundary"
          title="What this page does — and does not — do"
          intro="A conceptual responsibility boundary, not a product architecture. This public page provisions nothing and authorizes nothing."
        />
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-dashed border-[#D9D2C6] bg-white p-5 sm:p-6">
            <h3 className="flex items-center gap-2.5 text-[15px] font-bold text-[#14191E]">
              This public page
              <span className="rounded bg-[#EFEFEF] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[#5F6B73]">
                Does not
              </span>
            </h3>
            <ul className="mt-4 space-y-2.5">
              {BOUNDARY_DOES_NOT.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[13px] text-[#3D4349]">
                  <X aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#7A8085]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-[#E4DED3] bg-white p-5 sm:p-6">
            <h3 className="flex items-center gap-2.5 text-[15px] font-bold text-[#14191E]">
              Qualified review
              <span className="rounded bg-[#E8F4EC] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[#2E7D4F]">
                Does
              </span>
            </h3>
            <ul className="mt-4 space-y-2.5">
              {BOUNDARY_DOES.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[13px] text-[#3D4349]">
                  <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D4F]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
