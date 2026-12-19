import { TRUST_PROCUREMENT_CARDS } from './data';

export function TrustProcurementSection() {
  return (
    <section className="w-full border-y border-[#E2DDD3] bg-[#F0EDE6] py-10">
      <div className="mx-auto max-w-[1152px] px-4 sm:px-6 lg:px-0">
        <div className="max-w-[625px]">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#D23B3B]">
            Trust &amp; procurement
          </p>
          <h2 className="mt-1.5 text-[24px] font-extrabold leading-[1.2] tracking-[-0.015em] text-[#1B1B18] sm:text-[25px] sm:leading-[30px]">
            Extensions change scope — so they change proof too
          </h2>
          <p className="mt-2 text-[14.5px] leading-[22.48px] text-[#5C6670]">
            Every add-on&apos;s permission, data, AI and compliance impact routes to authoritative
            evidence, never answered from packaging copy.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {TRUST_PROCUREMENT_CARDS.map((card) => (
            <div
              key={card.id}
              className="flex flex-col rounded-[9px] border border-[#E2DDD3] bg-white px-[18px] py-[17px]"
            >
              <div
                className="flex h-[34px] w-[34px] items-center justify-center rounded-[9px]"
                style={{ backgroundColor: card.iconBg }}
              >
                <img
                  src={card.icon}
                  alt=""
                  width={17}
                  height={17}
                  className="h-[17px] w-[17px]"
                />
              </div>

              <h3 className="mt-2.5 text-[14.5px] font-bold leading-[17.4px] tracking-[-0.015em] text-[#1B1B18]">
                {card.title}
              </h3>

              <p className="mt-1.5 text-[12.5px] leading-[19.38px] text-[#5C6670]">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
