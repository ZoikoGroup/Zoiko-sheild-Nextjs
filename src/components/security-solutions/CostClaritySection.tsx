import Link from 'next/link';
import { COST_DRIVERS } from './data';

export function CostClaritySection() {
  return (
    <section className="w-full border-y border-[#E2DDD3] bg-[#F0EDE6] py-11">
      <div className="mx-auto max-w-[1152px] px-4 sm:px-6 lg:px-0">
        <div className="max-w-[625px]">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#D23B3B]">
            Cost clarity
          </p>
          <h2 className="mt-1.5 text-[24px] font-extrabold leading-[1.2] tracking-[-0.015em] text-[#1B1B18] sm:text-[26px] sm:leading-[31.2px]">
            What shapes cost — without a number on this page
          </h2>
          <p className="mt-2 text-[14.5px] leading-[22.48px] text-[#5C6670]">
            Understanding the drivers helps you budget before you ask for a quote. For indicative
            figures and modeling, use the pricing tools, which reuse approved, versioned
            assumptions.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COST_DRIVERS.map((driver) => (
            <div
              key={driver.id}
              className="flex items-start gap-[13px] rounded-[9px] border border-[#E2DDD3] bg-white px-4 py-[15px]"
            >
              <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[8px] bg-[#F0EDE6]">
                <img src={driver.icon} alt="" width={17} height={17} className="h-[17px] w-[17px]" />
              </div>
              <div className="min-w-0">
                <h3 className="text-[13.5px] font-bold leading-[16.2px] tracking-[-0.015em] text-[#1B1B18]">
                  {driver.title}
                </h3>
                <p className="mt-1 text-[12px] leading-[18.6px] text-[#5C6670]">
                  {driver.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Link
            href="/cybersecurity-costs"
            className="inline-flex items-center justify-center rounded-[8px] border border-transparent bg-[#123C4C] px-4 py-[9px] text-[13.5px] font-semibold leading-[20.92px] text-white transition hover:bg-[#0e303d]"
          >
            Estimate Your Cost
          </Link>
          <Link
            href="/how-pricing-works"
            className="inline-flex items-center justify-center rounded-[8px] border border-[#D3CCBE] bg-white px-4 py-[9px] text-[13.5px] font-semibold leading-[20.92px] text-[#123C4C] transition hover:bg-[#FAF9F5]"
          >
            ROI Calculator
          </Link>
          <Link
            href="/pricing"
            className="inline-flex items-center justify-center rounded-[8px] border border-[#D3CCBE] bg-white px-4 py-[9px] text-[13.5px] font-semibold leading-[20.92px] text-[#123C4C] transition hover:bg-[#FAF9F5]"
          >
            Total Cost of Ownership
          </Link>
        </div>

        <p className="mt-3.5 text-[12px] leading-[18.6px] text-[#5C6670]">
          No price, saving, payback or discount eligibility is stated here. The tools produce
          indicative figures from inputs you control.
        </p>
      </div>
    </section>
  );
}
