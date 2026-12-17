import React from "react";
import Link from "next/link";
import SectionEyebrow from "./SectionEyebrow";
import { TRUST_PROOF_CARDS, type TrustProofCard } from "./data";

function ProofBadge({ badge }: { badge: TrustProofCard["badge"] }) {
  const styles: Record<TrustProofCard["badge"], string> = {
    Public: "bg-[#E2F0E8] text-[#2F7D5B]",
    "Request access": "bg-[#E0EAF2] text-[#2F6690]",
    Restricted: "bg-[#F4EAD0] text-[#B07D16]",
    "Secure workflow": "bg-[#E0EAF2] text-[#2F6690]",
  };

  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-[20px] px-2 py-[2px] font-sans text-[11px] font-semibold leading-[17.05px] ${styles[badge]}`}
    >
      {badge}
    </span>
  );
}

export default function TrustProcurementSection() {
  return (
    <section className="w-full bg-[#F5F4EF] py-[58px]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-7">
        {/* Top 2-Column Split */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-11">
          <div className="flex flex-col items-start">
            <SectionEyebrow text="Trust & Procurement" />

            <h2 className="pt-[14px] font-sans text-[28px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#1B1B18] sm:text-[32px] lg:leading-[35.84px]">
              Proof you can inspect — with the access scope stated
            </h2>

            <p className="pt-3 font-sans text-[15px] font-normal leading-[23.25px] text-[#4C4A44]">
              Public material is distinct from access-controlled evidence,
              indicative scope, a formal offer and an executed agreement. Every
              proof shows its scope, owner and review date — no logo wall, no
              unsupported badges.
            </p>

            <p className="py-2.5 font-sans text-[15px] font-normal leading-[23.25px] text-[#4C4A44]">
              Supplier and procurement questionnaires route to a secure evidence
              workflow, never a general contact form.
            </p>

            <div className="pt-3.5">
              <Link
                href="/security-trust-center"
                className="inline-flex items-center justify-center rounded-[7px] border border-[#D6D1C4] bg-transparent px-5 py-3 font-sans text-[14.5px] font-semibold leading-[22.48px] text-[#1B1B18] transition-colors hover:bg-[#EAE7DF]"
              >
                Review Trust Center →
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-[14px] bg-[#DFE7EA] shadow-[0_8px_28px_rgba(18,36,38,0.06),0_1px_2px_rgba(18,36,38,0.05)] lg:h-[456px]">
            <img
              src="/images/enterprise-custom/trust-procurement-team.webp"
              alt="Enterprise procurement and security review team evaluating evidence and requirements"
              width={1000}
              height={1500}
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>

        {/* Bottom 3x2 Proof Cards */}
        <div className="grid grid-cols-1 gap-4 pt-9 md:grid-cols-2 lg:grid-cols-3">
          {TRUST_PROOF_CARDS.map((card) => (
            <div
              key={card.title}
              className="flex flex-col justify-between rounded-[12px] border border-[#E2DED3] bg-white px-5 py-[18px]"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-sans text-[15px] font-bold leading-[23.25px] text-[#1B1B18]">
                    {card.title}
                  </h3>
                  <ProofBadge badge={card.badge} />
                </div>

                <p className="pt-2 font-sans text-[12.5px] font-normal leading-[19.38px] text-[#4C4A44]">
                  {card.description}
                </p>
              </div>

              <div className="pt-3">
                <div className="border-t border-[#E2DED3] pt-2 font-sans text-[11.5px] font-normal leading-[17.83px] text-[#75726A]">
                  {card.ownerLine}
                </div>
                <div className="pt-2">
                  <Link
                    href={card.href}
                    className="inline-flex items-center font-sans text-[12.5px] font-semibold leading-[19.38px] text-[#D23B3B] transition-colors hover:text-[#B83030]"
                  >
                    {card.linkLabel}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
