import Link from 'next/link';

export function SecuritySolutionsHero() {
  return (
    <section
      className="w-full border-b border-[#E2DDD3] py-11 lg:py-[46px]"
      style={{
        background: 'linear-gradient(170deg, #FFFFFF 0%, #F5F4EF 100%)',
      }}
    >
      <div className="mx-auto max-w-[1152px] px-4 sm:px-6 lg:px-0">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_548px] lg:gap-12">
          <div>
            <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#D23B3B]">
              SMB &amp; Growth
            </p>
            <h1 className="mt-4 text-[30px] font-extrabold leading-[1.2] tracking-[-0.025em] text-[#1B1B18] sm:text-[39px] sm:leading-[46.8px]">
              Security planning for small and growing businesses
            </h1>
            <p className="mt-4 max-w-[464px] text-[16px] leading-[1.55] text-[#3A4249] sm:text-[17.5px] sm:leading-[27.13px]">
              Explore the requirements, operating considerations and plan options relevant to your
              organization. Confirm availability and included scope before committing.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#ECD9A8] bg-[#F8F1DF] px-3.5 py-1.5">
              <img
                src="/images/security-solutions/icon-guidance-pill.svg"
                alt=""
                width={14}
                height={14}
                className="h-3.5 w-3.5 shrink-0"
              />
              <span className="text-[12.5px] font-semibold leading-[19.38px] text-[#6E4E0D]">
                Guidance only · no plan, capability or price is confirmed here.
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                href="#fit-maturity"
                className="inline-flex items-center justify-center rounded-[10px] border border-transparent bg-[#D23B3B] px-6 py-[13px] text-[15px] font-semibold leading-[23.25px] text-white shadow-[0_2px_10px_rgba(210,59,59,0.3)] transition hover:bg-[#b83232]"
              >
                Explore suitable plans
              </Link>
              <Link
                href="/compare-plans"
                className="inline-flex items-center justify-center rounded-[10px] border border-[#D3CCBE] bg-white px-6 py-[13px] text-[15px] font-semibold leading-[23.25px] text-[#123C4C] transition hover:bg-[#FAF9F5]"
              >
                Compare Plans
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-[10px] border border-[#D3CCBE] bg-white px-6 py-[13px] text-[15px] font-semibold leading-[23.25px] text-[#123C4C] transition hover:bg-[#FAF9F5]"
              >
                Discuss requirements
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-[14px] border border-[#E2DDD3] bg-white shadow-[0_8px_26px_rgba(18,60,76,0.07),0_1px_2px_rgba(18,60,76,0.05)]">
            <div className="relative h-[300px] w-full bg-[#123C4C] sm:h-[380px] lg:h-[443px]">
              <img
                src="/images/security-solutions/hero-smb-team.webp"
                alt="A small growing-business team collaborating around a laptop in their office"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
