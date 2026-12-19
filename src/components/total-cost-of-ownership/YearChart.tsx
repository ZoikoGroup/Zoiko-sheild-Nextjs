"use client";

import React, { useState } from "react";
import { formatMoney, type Currency, type TcoResult } from "./tco";

/**
 * Design colors. The pair stays separable for color-blind readers (protan ΔE ≈ 12), and identity is also
 * carried by stack position, the legend, the tooltip text and the data table.
 */
export const ONE_TIME_COLOR = "#CF5752";
export const RECURRING_COLOR = "#1B4D5C";

const W = 1000;
const H = 300;
const PAD = { top: 40, right: 16, bottom: 36, left: 64 };

function niceStep(max: number) {
  const raw = max / 3;
  const mag = 10 ** Math.floor(Math.log10(raw || 1));
  const n = raw / mag;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * mag;
}

const compact = (v: number, currency: Currency) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency, notation: "compact", maximumFractionDigits: 1 }).format(v);

/** Rectangle whose top corners are rounded (the data end); the baseline end stays square. */
function topRounded(x: number, y: number, w: number, h: number) {
  const r = Math.min(4, w / 2, h);
  return `M${x},${y + h} V${y + r} Q${x},${y} ${x + r},${y} H${x + w - r} Q${x + w},${y} ${x + w},${y + r} V${y + h} Z`;
}

export function YearChart({ result, currency }: { result: TcoResult; currency: Currency }) {
  const [active, setActive] = useState<number | null>(null);
  const money = (x: number) => formatMoney(x, currency);
  const { years } = result;

  const max = Math.max(...years.map((y) => y.total), 1);
  const step = niceStep(max);
  const yMax = Math.ceil(max / step) * step;
  const ticks: number[] = [];
  for (let t = 0; t <= yMax + step / 2; t += step) ticks.push(t);

  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - PAD.bottom;
  const y = (v: number) => PAD.top + (1 - v / yMax) * plotH;
  const slot = plotW / years.length;
  const barW = Math.min(140, slot * 0.5);
  const GAP = 2; // surface gap between stacked segments

  const activeRow = active !== null ? years[active] : undefined;
  const flipLeft = active !== null && active >= years.length / 2 && years.length > 1;

  return (
    <div>
      <div className="relative rounded-xl bg-[#F2F6F6] px-2 py-3 sm:px-4">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="block h-auto w-full"
          role="img"
          aria-label={`Year-by-year cost, stacked one-time and recurring: ${years.map((r) => `year ${r.year} ${money(r.total)}`).join(", ")}.`}
          onMouseLeave={() => setActive(null)}
        >
          {ticks.map((t) => (
            <g key={t}>
              <line x1={PAD.left} x2={W - PAD.right} y1={y(t)} y2={y(t)} stroke={t === 0 ? "#B9CACA" : "#E1E9E9"} strokeWidth={1} />
              <text x={PAD.left - 10} y={y(t)} dy="0.35em" textAnchor="end" fontSize={12} fill="#75726A">
                {compact(t, currency)}
              </text>
            </g>
          ))}
          {years.map((r, i) => {
            const cx = PAD.left + slot * (i + 0.5);
            const x = cx - barW / 2;
            const recTop = y(r.recurring);
            const recH = y(0) - recTop;
            const hasOne = r.oneTime > 0;
            const oneTop = y(r.total);
            const oneH = recTop - oneTop - GAP;
            const dim = active !== null && active !== i ? 0.45 : 1;
            return (
              <g key={r.year} opacity={dim}>
                {recH > 0.5 &&
                  (hasOne && oneH > 0.5 ? (
                    <rect x={x} y={recTop} width={barW} height={recH} fill={RECURRING_COLOR} />
                  ) : (
                    <path d={topRounded(x, recTop, barW, recH)} fill={RECURRING_COLOR} />
                  ))}
                {hasOne && oneH > 0.5 && <path d={topRounded(x, oneTop, barW, oneH)} fill={ONE_TIME_COLOR} />}
                <text x={cx} y={oneTop - 10} textAnchor="middle" fontSize={15} fontWeight={700} fill="#1B1B19">
                  {money(r.total)}
                </text>
                <text x={cx} y={H - PAD.bottom + 22} textAnchor="middle" fontSize={13} fill="#56554F">
                  Year {r.year}
                </text>
                <rect
                  x={PAD.left + slot * i}
                  y={PAD.top - 30}
                  width={slot}
                  height={plotH + 30}
                  fill="transparent"
                  tabIndex={0}
                  aria-label={`Year ${r.year}: total ${money(r.total)}, one-time ${money(r.oneTime)}, recurring ${money(r.recurring)}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  className="outline-none"
                />
              </g>
            );
          })}
        </svg>

        {activeRow && active !== null && (
          <div
            role="status"
            className={`pointer-events-none absolute top-0 z-10 whitespace-nowrap rounded-lg border border-[#E3DCC9] bg-white px-3 py-2 text-xs shadow-md ${
              flipLeft ? "-translate-x-full" : ""
            }`}
            style={{ left: `${((PAD.left + slot * (active + 0.5) + (flipLeft ? -(barW / 2 + 12) : barW / 2 + 12)) / W) * 100}%` }}
          >
            <p className="font-semibold text-[#1B1B19]">
              Year {activeRow.year} · {money(activeRow.total)}
            </p>
            {activeRow.oneTime > 0 && (
              <p className="mt-0.5 flex items-center gap-1.5 text-[#3A3935]">
                <span aria-hidden="true" className="h-2 w-2 rounded-sm" style={{ background: ONE_TIME_COLOR }} />
                One-time {money(activeRow.oneTime)}
              </p>
            )}
            <p className="mt-0.5 flex items-center gap-1.5 text-[#3A3935]">
              <span aria-hidden="true" className="h-2 w-2 rounded-sm" style={{ background: RECURRING_COLOR }} />
              Recurring {money(activeRow.recurring)}
            </p>
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-[#3A3935]">
          <li className="flex items-center gap-1.5">
            <span aria-hidden="true" className="h-3 w-3 rounded-sm" style={{ background: ONE_TIME_COLOR }} />
            One-time (year 1)
          </li>
          <li className="flex items-center gap-1.5">
            <span aria-hidden="true" className="h-3 w-3 rounded-sm" style={{ background: RECURRING_COLOR }} />
            Recurring
          </li>
        </ul>
        <details className="group w-full text-sm sm:w-auto [&[open]]:w-full">
          <summary className="ml-auto w-fit cursor-pointer rounded-lg bg-[#EAF1F3] px-3.5 py-2 text-[13px] font-semibold text-[#143A4A]">
            View as data table
          </summary>
          <div className="mt-3 overflow-x-auto rounded-lg border border-[#ECE7DA]">
            <table className="w-full border-collapse text-left text-[13px]">
              <caption className="sr-only">Year-by-year cost, nominal</caption>
              <thead className="bg-[#F5F3EE]">
                <tr>
                  <th scope="col" className="px-4 py-2 font-semibold">Year</th>
                  <th scope="col" className="px-4 py-2 text-right font-semibold">One-time</th>
                  <th scope="col" className="px-4 py-2 text-right font-semibold">Recurring</th>
                  <th scope="col" className="px-4 py-2 text-right font-semibold">Total</th>
                </tr>
              </thead>
              <tbody>
                {years.map((r) => (
                  <tr key={r.year} className="border-t border-[#ECE7DA]">
                    <th scope="row" className="px-4 py-1.5 font-normal">Year {r.year}</th>
                    <td className="px-4 py-1.5 text-right tabular-nums">{money(r.oneTime)}</td>
                    <td className="px-4 py-1.5 text-right tabular-nums">{money(r.recurring)}</td>
                    <td className="px-4 py-1.5 text-right font-semibold tabular-nums">{money(r.total)}</td>
                  </tr>
                ))}
                <tr className="border-t border-[#D6D1C4] bg-[#FBF9F4]">
                  <th scope="row" className="px-4 py-2 font-semibold">Nominal TCO</th>
                  <td className="px-4 py-2 text-right tabular-nums">{money(result.oneTimeTotal)}</td>
                  <td className="px-4 py-2 text-right tabular-nums">{money(result.recurringTotal)}</td>
                  <td className="px-4 py-2 text-right font-semibold tabular-nums">{money(result.nominal)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </details>
      </div>
    </div>
  );
}
