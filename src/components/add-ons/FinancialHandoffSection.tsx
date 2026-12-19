import Link from 'next/link';
import { FINANCIAL_HANDOFF_CARDS } from './data';

export function FinancialHandoffSection() {
  return (
    <section className="w-full bg-[#F5F4EF] py-10">
      <div className="mx-auto max-w-[1152px] px-4 sm:px-6 lg:px-0">
        <div className="max-w-[625px]">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#D23B3B]">
            Estimate · TCO · ROI handoff
          </p>
          <h2 className="mt-1.5 text-[24px] font-extrabold leading-[1.2] tracking-[-0.015em] text-[#1B1B18] sm:text-[25px] sm:leading-[30px]">
            See the financial impact separately
          </h2>
          <p className="mt-2 text-[14.5px] leading-[22.48px] text-[#5C6670]">
            Financial tools keep base-plan cost, add-on cost, usage, service and deployment impacts
            distinct — they&apos;re never merged into one undifferentiated number.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3.5 lg:grid-cols-3">
          {FINANCIAL_HANDOFF_CARDS.map((card) => (
            <Link
              key={card.id}
              href={card.href}
              className="group flex flex-col gap-1.5 rounded-[9px] border border-[#E2DDD3] bg-white px-[17px] py-4 transition hover:border-[#123C4C]/40"
            >
              <h3 className="text-[14px] font-bold leading-[16.8px] tracking-[-0.015em] text-[#1B1B18] group-hover:text-[#123C4C]">
                {card.title}
              </h3>
              <p className="flex-1 text-[12px] leading-[18.6px] text-[#5C6670]">
                {card.description}
              </p>
              <span className="mt-1 text-[12px] font-bold leading-[18.6px] text-[#D23B3B] group-hover:underline">
                {card.ctaLabel}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
