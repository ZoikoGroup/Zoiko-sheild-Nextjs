'use client';

import { useState } from 'react';
import { ADDONS_FAQ_ITEMS } from './data';

export function AddonsFaqSection() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section className="w-full border-y border-[#E2DDD3] bg-[#F0EDE6] py-10">
      <div className="mx-auto max-w-[820px] px-4 sm:px-6">
        <div className="max-w-[625px]">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#D23B3B]">FAQ</p>
          <h2 className="mt-1.5 text-[24px] font-extrabold leading-[1.2] tracking-[-0.015em] text-[#1B1B18] sm:text-[25px] sm:leading-[30px]">
            Direct questions about add-ons
          </h2>
        </div>

        <div className="mt-[22px] divide-y divide-[#E2DDD3] border-b border-[#E2DDD3]">
          {ADDONS_FAQ_ITEMS.map((item) => {
            const isOpen = Boolean(openIds[item.id]);
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left transition hover:text-[#123C4C]"
                >
                  <span className="text-[15px] font-semibold text-[#1B1B18]">{item.question}</span>
                  <span
                    aria-hidden="true"
                    className="flex h-6 w-6 shrink-0 items-center justify-center text-[18px] font-normal text-[#5C6670]"
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <div className="pb-4 pr-8 text-[13.5px] leading-[21px] text-[#5C6670]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
