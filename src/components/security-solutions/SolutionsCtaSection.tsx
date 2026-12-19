import Link from 'next/link';

export function SolutionsCtaSection() {
  return (
    <section className="w-full bg-[#F5F4EF] pb-11 pt-2">
      <div className="mx-auto max-w-[1152px] px-4 sm:px-6 lg:px-0">
        <div
          className="rounded-[14px] px-6 py-10 text-center sm:px-[42px]"
          style={{
            background: 'linear-gradient(140deg, #123C4C 0%, #0D2D3A 100%)',
          }}
        >
          <h2 className="text-[24px] font-extrabold leading-[1.2] tracking-[-0.015em] text-white sm:text-[26px] sm:leading-[31.2px]">
            Pick the path that fits where you are
          </h2>
          <p className="mx-auto mt-2.5 max-w-[530px] text-[15px] leading-[23.25px] text-[#CFE0E6]">
            Compare verified plans, model your costs, or — if you&apos;re already with us — manage
            your account. Nothing here commits you to anything.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/compare-plans"
              className="inline-flex items-center justify-center rounded-[10px] border border-transparent bg-[#D23B3B] px-6 py-[13px] text-[15px] font-semibold leading-[23.25px] text-white shadow-[0_2px_10px_rgba(210,59,59,0.3)] transition hover:bg-[#b83232]"
            >
              Compare Plans
            </Link>
            <Link
              href="/cybersecurity-costs"
              className="inline-flex items-center justify-center rounded-[10px] border border-white/30 px-6 py-[13px] text-[15px] font-semibold leading-[23.25px] text-white transition hover:bg-white/10"
            >
              Estimate your cost
            </Link>
            <Link
              href="/sign-in"
              className="inline-flex items-center justify-center rounded-[10px] border border-white/30 px-6 py-[13px] text-[15px] font-semibold leading-[23.25px] text-white transition hover:bg-white/10"
            >
              Existing customer
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
