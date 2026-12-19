import Link from 'next/link';
import { GROWTH_LIFECYCLE_CARDS } from './data';

export function GrowthLifecycleSection() {
  return (
    <section className="w-full border-y border-[#E2DDD3] bg-[#F0EDE6] py-11">
      <div className="mx-auto max-w-[1152px] px-4 sm:px-6 lg:px-0">
        <div className="max-w-[625px]">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#D23B3B]">
            Growth lifecycle
          </p>
          <h2 className="mt-1.5 text-[24px] font-extrabold leading-[1.2] tracking-[-0.015em] text-[#1B1B18] sm:text-[26px] sm:leading-[31.2px]">
            Grow, adjust or move on — on your terms
          </h2>
          <p className="mt-2 text-[14.5px] leading-[22.48px] text-[#5C6670]">
            Already a customer? Expansion, renewal preparation, reduction and transition run through
            your authenticated account, with your existing agreement&apos;s authority preserved. We
            don&apos;t infer automatic entitlement changes or offer self-service cancellation here.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GROWTH_LIFECYCLE_CARDS.map((card) => (
            <div
              key={card.id}
              className="flex flex-col rounded-[9px] border border-[#E2DDD3] bg-white p-4"
            >
              <div
                className="flex h-8 w-8 items-center justify-center rounded-[8px]"
                style={{ backgroundColor: card.iconBg }}
              >
                <img src={card.icon} alt="" width={16} height={16} className="h-4 w-4" />
              </div>
              <h3 className="mt-2.5 text-[14px] font-bold leading-[16.8px] tracking-[-0.015em] text-[#1B1B18]">
                {card.title}
              </h3>
              <p className="mt-1.5 text-[11.5px] leading-[17.83px] text-[#5C6670]">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-[9px] border border-[#DDD0EA] bg-[#F0EBF5] px-4 py-[13px]">
          <div className="flex items-center gap-[11px]">
            <div className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[8px] bg-[#6B4E8F]">
              <img
                src="/images/security-solutions/icon-account-info.svg"
                alt=""
                width={16}
                height={16}
                className="h-4 w-4"
              />
            </div>
            <p className="text-[12.5px] leading-[19.38px] text-[#4A3368]">
              Account changes are authenticated requests, kept separate from marketing inquiries.
              Sign in for contract-aware options.
            </p>
          </div>
          <Link
            href="/sign-in"
            className="text-[12.5px] font-bold leading-[19.38px] text-[#6B4E8F] hover:underline"
          >
            Sign in to your account →
          </Link>
        </div>
      </div>
    </section>
  );
}
