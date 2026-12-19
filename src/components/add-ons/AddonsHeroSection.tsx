import Link from 'next/link';

export function AddonsHeroSection() {
  return (
    <section
      className="w-full border-b border-[#E2DDD3] py-11 lg:py-[46px]"
      style={{
        background: 'linear-gradient(170deg, #FFFFFF 0%, #F5F4EF 100%)',
      }}
    >
      <div className="mx-auto max-w-[1152px] px-4 sm:px-6 lg:px-0">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_525px] lg:gap-[46px]">
          <div>
            <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#D23B3B]">
              Add-ons
            </p>
            <h1 className="mt-4 text-[30px] font-extrabold leading-[1.2] tracking-[-0.025em] text-[#1B1B18] sm:text-[38px] sm:leading-[45.6px]">
              Extend your security program without hiding the dependencies
            </h1>
            <p className="mt-3.5 max-w-[458px] text-[15.5px] leading-[1.55] text-[#3A4249] sm:text-[16.5px] sm:leading-[25.58px]">
              Explore approved optional extensions by outcome, plan eligibility, prerequisite, data
              impact, deployment requirement and commercial state.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#ECD9A8] bg-[#F8F1DF] px-3.5 py-1.5">
              <img
                src="/images/add-ons/icon-catalog-pill.svg"
                alt=""
                width={14}
                height={14}
                className="h-3.5 w-3.5 shrink-0"
              />
              <span className="text-[12px] font-semibold leading-[18.6px] text-[#6E4E0D]">
                No add-on appears unless its public catalog record is current and approved.
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                href="#catalog-finder"
                className="inline-flex items-center justify-center rounded-[10px] border border-transparent bg-[#D23B3B] px-6 py-[13px] text-[15px] font-semibold leading-[23.25px] text-white shadow-[0_2px_10px_rgba(210,59,59,0.3)] transition hover:bg-[#b83232]"
              >
                Explore Add-ons
              </Link>
              <Link
                href="/compare-plans"
                className="inline-flex items-center justify-center rounded-[10px] border border-[#D3CCBE] bg-white px-6 py-[13px] text-[15px] font-semibold leading-[23.25px] text-[#123C4C] transition hover:bg-[#FAF9F5]"
              >
                Compare Plans
              </Link>
              <Link
                href="/cybersecurity-costs"
                className="inline-flex items-center justify-center rounded-[10px] border border-[#D3CCBE] bg-white px-6 py-[13px] text-[15px] font-semibold leading-[23.25px] text-[#123C4C] transition hover:bg-[#FAF9F5]"
              >
                Estimate Your Cost
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-[14px] border border-[#E2DDD3] bg-white shadow-[0_8px_26px_rgba(18,60,76,0.07),0_1px_2px_rgba(18,60,76,0.05)]">
            <div className="relative h-[280px] w-full bg-[#123C4C] sm:h-[360px] lg:h-[409px]">
              <img
                src="/images/add-ons/hero-addons-review.webp"
                alt="Two colleagues reviewing options together on a laptop before extending their security program"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
