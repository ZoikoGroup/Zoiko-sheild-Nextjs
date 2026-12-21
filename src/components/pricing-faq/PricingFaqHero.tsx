"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";

/** Decorative node network drawn at the hero's edges. Coordinates are in a 360×340 box. */
const NODES: [number, number, number][] = [
  [40, 30, 3], [120, 70, 4], [70, 150, 3], [180, 130, 5], [30, 250, 3],
  [140, 220, 4], [230, 40, 3], [260, 200, 3], [90, 310, 4], [200, 300, 3],
  [300, 110, 2], [310, 270, 2],
];
const EDGES: [number, number][] = [
  [0, 1], [1, 2], [1, 3], [2, 3], [2, 4], [3, 5], [4, 5], [1, 6], [3, 6], [3, 7],
  [5, 7], [4, 8], [5, 8], [5, 9], [8, 9], [6, 10], [7, 10], [7, 11], [9, 11], [0, 2],
];

function Network({ className, flip = false }: { className: string; flip?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 340"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute top-0 h-full w-[360px] ${flip ? "-scale-x-100" : ""} ${className}`}
    >
      <defs>
        <radialGradient id="pf-node-glow">
          <stop offset="0%" stopColor="#5FE3E8" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#5FE3E8" stopOpacity="0" />
        </radialGradient>
      </defs>
      {EDGES.map(([a, b]) => {
        const from = NODES[a];
        const to = NODES[b];
        if (!from || !to) return null;
        return (
          <line
            key={`${a}-${b}`}
            x1={from[0]}
            y1={from[1]}
            x2={to[0]}
            y2={to[1]}
            stroke="#4FC9D0"
            strokeOpacity="0.35"
            strokeWidth="0.8"
          />
        );
      })}
      {NODES.map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r * 4} fill="url(#pf-node-glow)" opacity="0.45" />
          <circle cx={x} cy={y} r={r} fill="#A8F4F6" />
        </g>
      ))}
    </svg>
  );
}

export default function PricingFaqHero({ onSearch }: { onSearch: (query: string) => void }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch(query.trim());
  };

  return (
    <section
      aria-labelledby="pricing-faq-hero-title"
      className="relative overflow-hidden bg-[radial-gradient(ellipse_at_center,#0E3A48_0%,#0A2B37_55%,#071F29_100%)] text-white"
    >
      <Network className="left-0 opacity-80" />
      <Network className="right-0 opacity-80" flip />

      <div className="relative mx-auto max-w-[960px] px-5 sm:px-8 py-14 sm:py-16 text-center">
        <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#F2A79C]">Pricing FAQ</p>
        <h1
          id="pricing-faq-hero-title"
          className="mt-4 text-[30px] sm:text-[34px] lg:text-[42px] font-extrabold leading-[1.1] tracking-tight md:whitespace-nowrap"
        >
          Pricing questions, answered honestly
        </h1>
        <p className="mx-auto mt-4 max-w-[600px] text-base sm:text-[17px] leading-relaxed text-white/85">
          How pricing works, what drives cost, the difference between an estimate and a quote, and how plans,
          add-ons, billing and contracts fit together.
        </p>
        <p className="mx-auto mt-4 max-w-[620px] text-xs text-white/60">
          Answers explain approved processes — they are not a price list, binding quote or promise of a feature,
          trial or support level.
        </p>

        <form
          role="search"
          onSubmit={handleSubmit}
          className="mx-auto mt-7 flex max-w-[600px] items-center gap-2 rounded-xl bg-white p-2 shadow-[0_12px_40px_rgba(0,0,0,0.3)]"
        >
          <Search aria-hidden="true" className="ml-2 h-4 w-4 shrink-0 text-[#4B5563]" />
          <label htmlFor="pricing-faq-hero-search" className="sr-only">
            Search pricing questions
          </label>
          <input
            id="pricing-faq-hero-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pricing questions..."
            className="min-w-0 flex-1 rounded-lg border border-[#E2DCD2] px-3 py-2 text-sm text-[#14191E] placeholder:text-[#7A8085] focus:outline-none focus:ring-2 focus:ring-[#D63A3A]/30 focus:border-[#D63A3A]"
          />
          <button
            type="submit"
            className="shrink-0 rounded-lg bg-[#D63A3A] px-4 sm:px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#B92F2F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D63A3A]"
          >
            Search FAQs
          </button>
        </form>
      </div>
    </section>
  );
}
