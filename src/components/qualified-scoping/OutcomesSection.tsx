import React from "react";
import { Box, Crosshair, FileCheck2, ShieldCheck, type LucideIcon } from "lucide-react";
import { Container, SectionHeader } from "./shared";

const OUTCOMES: { title: string; description: string; icon: LucideIcon; tone: string }[] = [
  {
    title: "Evidence",
    description: "What can be inspected, under what scope and with what access and limitations.",
    icon: FileCheck2,
    tone: "bg-[#F1ECF7] text-[#6B4E9B]",
  },
  {
    title: "Control",
    description: "Governance, roles and decision rights — mapped, not assumed.",
    icon: ShieldCheck,
    tone: "bg-[#E8F4EC] text-[#2E7D4F]",
  },
  {
    title: "Response",
    description: "Whether action can be approved, reversed and audited — verified by Features.",
    icon: Crosshair,
    tone: "bg-[#FBEAEA] text-[#D63A3A]",
  },
  {
    title: "Operating model",
    description: "What's connected, hosted and operated — and by whom.",
    icon: Box,
    tone: "bg-[#E7F0F8] text-[#2F6FA8]",
  },
];

export default function OutcomesSection() {
  return (
    <section aria-labelledby="outcomes-title" className="bg-white py-14 sm:py-16">
      <Container>
        <SectionHeader
          id="outcomes-title"
          eyebrow="Outcomes"
          title="What enterprise evaluation examines"
          intro="Four evaluation topics a complex buyer works through — each verified against Features and the registry, not asserted here."
        />
        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {OUTCOMES.map(({ title, description, icon: Icon, tone }) => (
            <li key={title} className="flex flex-col rounded-xl border border-[#E4DED3] bg-white p-5">
              <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${tone}`}>
                <Icon aria-hidden="true" className="h-[18px] w-[18px]" />
              </span>
              <h3 className="mt-4 text-[15px] font-bold text-[#14191E]">{title}</h3>
              <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-[#646B70]">{description}</p>
              <a
                href="#discuss-requirements"
                className="mt-4 text-[13px] font-bold text-[#D63A3A] transition-colors hover:text-[#B92F2F]"
              >
                Examine requirements <span aria-hidden="true">→</span>
                <span className="sr-only"> for {title}</span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
