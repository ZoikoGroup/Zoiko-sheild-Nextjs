import { TRUST_STRIP_ITEMS } from './data';

export function TrustStripSection() {
  return (
    <section className="w-full bg-[#123C4C] py-[30px]">
      <div className="mx-auto max-w-[1152px] px-4 sm:px-6 lg:px-0">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_STRIP_ITEMS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col rounded-[8px] border border-white/10 bg-white/5 px-[17px] py-4"
            >
              <div className="flex h-[30px] w-[30px] items-center justify-center rounded-[7px] bg-[#D23B3B]/90">
                <img
                  src={item.icon}
                  alt=""
                  width={16}
                  height={16}
                  className="h-4 w-4"
                />
              </div>
              <h3 className="mt-3 text-[14px] font-bold leading-[16.8px] tracking-[-0.015em] text-white">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[12.5px] leading-[18.13px] text-[#BCD0D7]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
