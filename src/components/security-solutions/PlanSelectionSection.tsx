import Link from 'next/link';
import {
  CAPABILITY_LABELS,
  DECISION_GROUPS,
  READINESS_STEPS,
} from './data';

export function PlanSelectionSection() {
  return (
    <>
      {/* Band 1: Plan selection guidance & How a capability is labeled (#F5F4EF) */}
      <section className="w-full bg-[#F5F4EF] py-11">
        <div className="mx-auto max-w-[1152px] px-4 sm:px-6 lg:px-0">
          <div className="max-w-[625px]">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#D23B3B]">
              Plan selection guidance
            </p>
            <h2 className="mt-1.5 text-[24px] font-extrabold leading-[1.2] tracking-[-0.015em] text-[#1B1B18] sm:text-[26px] sm:leading-[31.2px]">
              How to choose — not which to buy
            </h2>
            <p className="mt-2 text-[14.5px] leading-[22.48px] text-[#5C6670]">
              We group by the job you&apos;re doing, then send you to Compare Plans, where
              entitlements, prerequisites and versions are registry-authoritative. No plan is
              recommended based on your company size alone, and no price appears here.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {DECISION_GROUPS.map((group) => (
              <div
                key={group.id}
                className={`flex flex-col rounded-[14px] bg-white p-5 ${
                  group.featured
                    ? 'border border-[#123C4C] shadow-[0_8px_26px_rgba(18,60,76,0.07),0_1px_2px_rgba(18,60,76,0.05)]'
                    : 'border border-[#E2DDD3]'
                }`}
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#D23B3B]">
                  {group.eyebrow}
                </p>
                <h3 className="mt-1 text-[17px] font-extrabold leading-[20.4px] tracking-[-0.015em] text-[#1B1B18]">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-[12.5px] leading-[19.38px] text-[#5C6670]">
                  {group.description}
                </p>

                <ul className="mt-4 flex-1 space-y-[7px]">
                  {group.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <img
                        src="/images/security-solutions/icon-check.svg"
                        alt=""
                        width={15}
                        height={15}
                        className="mt-0.5 h-[15px] w-[15px] shrink-0"
                      />
                      <span className="text-[12.5px] leading-[19.38px] text-[#3A4249]">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5">
                  <Link
                    href={group.ctaHref}
                    className={`inline-flex w-full items-center justify-center rounded-[8px] px-4 py-[9px] text-[13.5px] font-semibold leading-[20.92px] transition ${
                      group.featured
                        ? 'border border-transparent bg-[#D23B3B] text-white shadow-[0_2px_10px_rgba(210,59,59,0.3)] hover:bg-[#b83232]'
                        : 'border border-[#D3CCBE] bg-white text-[#123C4C] hover:bg-[#FAF9F5]'
                    }`}
                  >
                    {group.ctaLabel}
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-4 text-[12px] leading-[18.6px] text-[#5C6670]">
            These groupings describe the decision, not product tiers. Actual plan names, inclusions
            and prerequisites are shown — and confirmed — on Compare Plans.
          </p>

          <div className="mt-7">
            <h3 className="text-[16px] font-bold leading-[19.2px] tracking-[-0.015em] text-[#1B1B18]">
              How a capability is labeled
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {CAPABILITY_LABELS.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start gap-[11px] rounded-[9px] border border-[#E2DDD3] bg-white px-[15px] py-[13px]"
                >
                  <div className="pt-0.5">
                    <span
                      className="inline-flex rounded-[5px] px-[7px] py-[2px] text-[9.5px] font-bold leading-[14.73px] tracking-[0.03em]"
                      style={{ backgroundColor: item.badge.bg, color: item.badge.text }}
                    >
                      {item.badge.label}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-bold leading-[19.38px] text-[#1B1B18]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[11.5px] leading-[17.83px] text-[#5C6670]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: Getting started readiness check (#F0EDE6) */}
      <section className="w-full border-y border-[#E2DDD3] bg-[#F0EDE6] py-11">
        <div className="mx-auto max-w-[1152px] px-4 sm:px-6 lg:px-0">
          <div className="max-w-[625px]">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#D23B3B]">
              Getting started
            </p>
            <h2 className="mt-1.5 text-[24px] font-extrabold leading-[1.2] tracking-[-0.015em] text-[#1B1B18] sm:text-[26px] sm:leading-[31.2px]">
              A readiness check, at your pace
            </h2>
            <p className="mt-2 text-[14.5px] leading-[22.48px] text-[#5C6670]">
              A short self-assessment to help you prepare. Nothing here provisions an account,
              connects a system, scans or changes anything — it&apos;s guidance you work through
              yourself.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {READINESS_STEPS.map((step) => (
              <div
                key={step.stepNumber}
                className="flex flex-col rounded-[9px] border border-[#E2DDD3] bg-white p-[18px]"
              >
                <div className="flex h-[30px] w-[30px] items-center justify-center rounded-[8px] bg-[#123C4C] text-[13px] font-bold text-white">
                  {step.stepNumber}
                </div>
                <h3 className="mt-3 text-[14.5px] font-bold leading-[17.4px] tracking-[-0.015em] text-[#1B1B18]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-[12px] leading-[18.6px] text-[#5C6670]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-[9px] rounded-[9px] border border-[#ECD9A8] bg-[#F8F1DF] px-[15px] py-[11px]">
            <img
              src="/images/security-solutions/icon-readiness-warning.svg"
              alt=""
              width={15}
              height={15}
              className="h-[15px] w-[15px] shrink-0"
            />
            <p className="text-[12px] leading-[18.6px] text-[#6E4E0D]">
              Readiness here is a{' '}
              <strong className="font-bold">self-assessment, not a certification</strong>. Completing
              it doesn&apos;t create an account or confirm eligibility.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
