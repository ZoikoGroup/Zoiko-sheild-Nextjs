import React from "react";
import { ArrowRight } from "lucide-react";
import { FAQ_ITEMS, TOP_QUESTION_IDS } from "./data";
import { Container, SectionHeader } from "./shared";

const TOP_ITEMS = TOP_QUESTION_IDS.map((id) => FAQ_ITEMS.find((item) => item.id === id)).filter(
  (item): item is (typeof FAQ_ITEMS)[number] => Boolean(item),
);

export default function QuickAnswersSection({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <section aria-labelledby="quick-answers-title" className="bg-[#F7F5F0] py-14 sm:py-16">
      <Container>
        <SectionHeader
          id="quick-answers-title"
          eyebrow="Quick answers"
          title="Top reviewed questions"
          intro="The questions buyers ask most — answer-first, with public facts kept distinct from customer-specific terms."
        />

        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TOP_ITEMS.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onOpen(item.id)}
                className="group flex h-full w-full flex-col rounded-xl border border-[#E4DED3] bg-white p-5 text-left transition-all hover:border-[#D63A3A]/40 hover:shadow-[0_8px_24px_rgba(20,25,30,0.06)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D63A3A]"
              >
                <span className="text-[15px] font-bold text-[#14191E]">{item.question}</span>
                <span className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[#646B70]">{item.answer}</span>
                <span className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#D63A3A]">
                  Open answer
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
