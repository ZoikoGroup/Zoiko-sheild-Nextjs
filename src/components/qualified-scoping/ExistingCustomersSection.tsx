import React from "react";
import Link from "next/link";
import { ArrowRightToLine, Minus, Plus, RefreshCw, User, type LucideIcon } from "lucide-react";
import { Container, SectionHeader } from "./shared";

const PATHS: { title: string; description: string; icon: LucideIcon; tone: string }[] = [
  {
    title: "Expand",
    description: "Add scope as an account-aware review, subject to eligibility.",
    icon: Plus,
    tone: "bg-[#E8F4EC] text-[#2E7D4F]",
  },
  {
    title: "Reduce",
    description: "Adjust scope through the authorized process and impact review.",
    icon: Minus,
    tone: "bg-[#FBF0D9] text-[#B7791F]",
  },
  {
    title: "Renew",
    description: "Renewal follows your contract, prepared with your account team.",
    icon: RefreshCw,
    tone: "bg-[#E7F0F8] text-[#2F6FA8]",
  },
  {
    title: "Transition",
    description: "Plan an orderly change or exit without service interruption.",
    icon: ArrowRightToLine,
    tone: "bg-[#EDEAE4] text-[#5F6B73]",
  },
];

export default function ExistingCustomersSection() {
  return (
    <section aria-labelledby="existing-customers-title" className="bg-[#F0EDE6] py-14 sm:py-16">
      <Container>
        <SectionHeader
          id="existing-customers-title"
          eyebrow="Existing customers"
          title="Expand, reduce or transition — authenticated"
          intro="Scope changes for current customers run through the authenticated account path, with your agreement's authority preserved and an impact review. No contract details are shown publicly."
        />

        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PATHS.map(({ title, description, icon: Icon, tone }) => (
            <li key={title} className="rounded-xl border border-[#E4DED3] bg-white p-5">
              <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${tone}`}>
                <Icon aria-hidden="true" className="h-[18px] w-[18px]" />
              </span>
              <h3 className="mt-4 text-[15px] font-bold text-[#14191E]">{title}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#646B70]">{description}</p>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-col gap-3 rounded-xl border border-[#DCCFEA] bg-[#F1ECF7] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-3 text-[13px] text-[#3D4349]">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#6B4E9B] text-white">
              <User aria-hidden="true" className="h-4 w-4" />
            </span>
            Account changes are authenticated requests, kept separate from new-business inquiries.
          </p>
          <Link
            href="/sign-in"
            className="shrink-0 text-[13px] font-bold text-[#6B4E9B] transition-colors hover:text-[#523A7A]"
          >
            Sign in to your account <span aria-hidden="true">→</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
