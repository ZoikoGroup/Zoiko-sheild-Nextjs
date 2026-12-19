'use client';

import { useState } from 'react';
import { FAQ_ITEMS } from './data';

export function SolutionsFaqSection() {
  const [query, setQuery] = useState('');
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const normalizedQuery = query.trim().toLowerCase();
  const filteredFaqs = normalizedQuery
    ? FAQ_ITEMS.filter(
        (item) =>
          item.question.toLowerCase().includes(normalizedQuery) ||
          item.answer.toLowerCase().includes(normalizedQuery),
      )
    : FAQ_ITEMS;

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section className="w-full bg-[#F5F4EF] py-11">
      <div className="mx-auto max-w-[820px] px-4 sm:px-6">
        <div className="max-w-[625px]">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#D23B3B]">FAQ</p>
          <h2 className="mt-1.5 text-[24px] font-extrabold leading-[1.2] tracking-[-0.015em] text-[#1B1B18] sm:text-[26px] sm:leading-[31.2px]">
            Straight answers for growing businesses
          </h2>
        </div>

        <div className="mt-6 flex justify-center">
          <label className="flex w-full max-w-[420px] items-center gap-2.5 rounded-[9px] border border-[#D3CCBE] bg-white px-3.5 py-2.5 focus-within:border-[#123C4C]">
            <img
              src="/images/security-solutions/icon-faq-search.svg"
              alt=""
              width={15}
              height={16}
              className="h-4 w-[15px] shrink-0"
            />
            <span className="sr-only">Search questions</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search questions…"
              className="w-full bg-transparent text-[14px] text-[#1B1B18] placeholder-[#757575] focus:outline-none"
            />
          </label>
        </div>

        <div className="mt-[18px]">
          {filteredFaqs.length === 0 ? (
            <p className="border-y border-[#E2DDD3] py-6 text-center text-[13.5px] text-[#5C6670]">
              No matching questions found for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <div className="divide-y divide-[#E2DDD3] border-b border-[#E2DDD3]">
              {filteredFaqs.map((item) => {
                const isOpen = Boolean(openIds[item.id]);
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left transition hover:text-[#123C4C]"
                    >
                      <span className="text-[15px] font-semibold text-[#1B1B18]">
                        {item.question}
                      </span>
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
          )}
        </div>
      </div>
    </section>
  );
}
