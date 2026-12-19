import Link from 'next/link';
import { OUTCOME_PATHWAYS } from './data';

export function OutcomePathwaysSection() {
  return (
    <section
      id="outcome-pathways"
      className="w-full border-y border-[#E2DDD3] bg-[#F0EDE6] py-11"
    >
      <div className="mx-auto max-w-[1152px] px-4 sm:px-6 lg:px-0">
        <div className="max-w-[625px]">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#D23B3B]">
            Outcome pathways
          </p>
          <h2 className="mt-1.5 text-[24px] font-extrabold leading-[1.2] tracking-[-0.015em] text-[#1B1B18] sm:text-[26px] sm:leading-[31.2px]">
            What growing teams usually need first
          </h2>
          <p className="mt-2 text-[14.5px] leading-[22.48px] text-[#5C6670]">
            These are common outcome areas, grouped by the job to be done. Each links to the
            capability detail, where availability and inclusion are confirmed against the registry —
            nothing here is a guarantee of what&apos;s in your plan.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {OUTCOME_PATHWAYS.map((card) => (
            <div
              key={card.id}
              className="flex flex-col rounded-[9px] border border-[#E2DDD3] bg-white px-[19px] py-[18px]"
            >
              <div
                className="flex h-9 w-9 items-center justify-center rounded-[9px]"
                style={{ backgroundColor: card.iconBg }}
              >
                <img src={card.icon} alt="" width={18} height={18} className="h-[18px] w-[18px]" />
              </div>

              <div className="mt-2.5 flex min-h-[41px] flex-wrap items-start gap-2">
                <h3 className="text-[15px] font-bold leading-[18.75px] tracking-[-0.01em] text-[#1B1B18]">
                  {card.title}
                </h3>
                <span
                  className="inline-flex rounded-[5px] px-[7px] py-[2px] text-[9.5px] font-bold leading-[14.73px] tracking-[0.03em]"
                  style={{ backgroundColor: card.badge.bg, color: card.badge.text }}
                >
                  {card.badge.label}
                </span>
              </div>

              <p className="mt-2 flex-1 text-[12.5px] leading-[19.38px] text-[#5C6670]">
                {card.description}
              </p>

              <Link
                href={card.href}
                className="mt-3 inline-flex items-center gap-1 text-[12px] font-bold leading-[18.6px] text-[#D23B3B] hover:underline"
              >
                See capability detail →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
