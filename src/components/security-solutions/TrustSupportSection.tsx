import { TRUST_SUPPORT_CARDS } from './data';

export function TrustSupportSection() {
  return (
    <section className="w-full bg-[#F5F4EF] py-11">
      <div className="mx-auto max-w-[1152px] px-4 sm:px-6 lg:px-0">
        <div className="max-w-[625px]">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#D23B3B]">
            Trust &amp; support
          </p>
          <h2 className="mt-1.5 text-[24px] font-extrabold leading-[1.2] tracking-[-0.015em] text-[#1B1B18] sm:text-[26px] sm:leading-[31.2px]">
            Proof with provenance — or not shown
          </h2>
          <p className="mt-2 text-[14.5px] leading-[22.48px] text-[#5C6670]">
            Each trust item carries an evidence owner, scope, review date, permitted access and
            limitations. We don&apos;t imply SOC 2, ISO 27001, guaranteed compliance, 24/7 support or
            a specific SLA without current approved evidence.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {TRUST_SUPPORT_CARDS.map((card) => (
            <div
              key={card.id}
              className="flex flex-col rounded-[9px] border border-[#E2DDD3] bg-white px-[18px] py-[17px]"
            >
              <div className="flex items-center gap-2">
                <img src={card.icon} alt="" width={15} height={15} className="h-[15px] w-[15px]" />
                <h3 className="text-[14px] font-bold leading-[16.8px] tracking-[-0.015em] text-[#1B1B18]">
                  {card.title}
                </h3>
              </div>

              <p className="mt-2 text-[12px] leading-[18.6px] text-[#5C6670]">
                {card.description}
              </p>

              <dl className="mt-3.5 space-y-[5px]">
                {card.rows.map((row) => (
                  <div key={row.label} className="flex items-center justify-between gap-4">
                    <dt className="text-[11.5px] leading-[17.83px] text-[#5C6670]">
                      {row.label}
                    </dt>
                    <dd className="text-right text-[11.5px] font-semibold leading-[17.83px] text-[#33383D]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        <p className="mt-3.5 text-[12px] leading-[18.6px] text-[#5C6670]">
          Restricted documents stay behind authorized access. &ldquo;Pending approval&rdquo; means a
          claim isn&apos;t shown until its evidence is current and signed off.
        </p>
      </div>
    </section>
  );
}
