import Link from 'next/link';

export function AddonsCtaSection() {
  return (
    <section className="w-full bg-[#F5F4EF] py-10">
      <div className="mx-auto max-w-[1152px] px-4 sm:px-6 lg:px-0">
        <div
          className="rounded-[14px] px-6 py-[38px] text-center sm:px-10"
          style={{
            background: 'linear-gradient(140deg, #123C4C 0%, #0D2D3A 100%)',
          }}
        >
          <h2 className="text-[24px] font-extrabold leading-[1.2] tracking-[-0.015em] text-white sm:text-[25px] sm:leading-[30px]">
            Extend deliberately — with the dependencies in view
          </h2>
          <p className="mx-auto mt-2.5 max-w-[511px] text-[15px] leading-[23.25px] text-[#CFE0E6]">
            Compare your plan, estimate the impact, or talk to a specialist about a qualified
            extension. Nothing activates without eligibility, impact review and your authorization.
          </p>

          <div className="mt-[22px] flex flex-wrap items-center justify-center gap-[13px]">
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
              Estimate impact
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-[10px] border border-white/30 px-6 py-[13px] text-[15px] font-semibold leading-[23.25px] text-white transition hover:bg-white/10"
            >
              Talk to Sales
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
