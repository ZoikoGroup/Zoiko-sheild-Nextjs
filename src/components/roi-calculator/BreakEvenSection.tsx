"use client";

import React, { useState } from "react";
import { formatMoney, type Currency, type RoiResult } from "./roi";
import { Container, SectionHeading } from "./shared";

const NEG = "#D23C3C";
const POS = "#2E7D4F";

const W = 1000;
const H = 300;
const PAD = { top: 16, right: 12, bottom: 34, left: 76 };

/** Bar path with a 4px rounded data end; the baseline end stays square. */
function barPath(x: number, w: number, y0: number, y1: number) {
  const h = Math.abs(y1 - y0);
  const r = Math.min(4, w / 2, h);
  if (h < 0.5) return "";
  if (y1 < y0) {
    // positive: grows up, rounded top
    return `M${x},${y0} V${y1 + r} Q${x},${y1} ${x + r},${y1} H${x + w - r} Q${x + w},${y1} ${x + w},${y1 + r} V${y0} Z`;
  }
  // negative: grows down, rounded bottom
  return `M${x},${y0} V${y1 - r} Q${x},${y1} ${x + r},${y1} H${x + w - r} Q${x + w},${y1} ${x + w},${y1 - r} V${y0} Z`;
}

function niceStep(range: number) {
  const raw = range / 4;
  const mag = 10 ** Math.floor(Math.log10(raw || 1));
  const n = raw / mag;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * mag;
}

export function BreakEvenSection({ result, currency }: { result: RoiResult | null; currency: Currency }) {
  const [active, setActive] = useState<number | null>(null);
  const money = (x: number) => formatMoney(x, currency);

  return (
    <section aria-labelledby="roi-be-title" className="bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="roi-be-title"
          eyebrow="Break-even"
          title="When cumulative net crosses zero"
          intro="Cumulative net value by month for the base scenario — one-time cost lands in month 1, then benefit less recurring cost accrues each month."
        />

        {!result ? (
          <p className="mt-8 rounded-xl border border-[#E3DCC9] bg-white px-5 py-4 text-sm text-[#56554F]">
            The timeline appears once every required input in the calculator is complete and valid.
          </p>
        ) : (
          (() => {
            const data = result.cumulative;
            const lo = Math.min(0, ...data);
            const hi = Math.max(0, ...data);
            const step = niceStep(hi - lo || 1);
            const yMin = Math.floor(lo / step) * step;
            const yMax = Math.ceil(hi / step) * step || step;
            const ticks: number[] = [];
            for (let t = yMin; t <= yMax + step / 2; t += step) ticks.push(t);
            const plotW = W - PAD.left - PAD.right;
            const plotH = H - PAD.top - PAD.bottom;
            const y = (v: number) => PAD.top + ((yMax - v) / (yMax - yMin || 1)) * plotH;
            const slot = plotW / data.length;
            const barW = Math.max(2, slot - 2); // 2px surface gap between bars
            const y0 = y(0);
            const labelEvery = data.length > 24 ? 3 : data.length > 12 ? 2 : 1;
            const activeVal = active !== null ? data[active] : undefined;

            return (
              <div className="mt-8 rounded-xl border border-[#E3DCC9] bg-white p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-[15px] font-bold text-[#1B1B19]" aria-live="polite">
                    {result.paybackMonth ? `Break-even: month ${result.paybackMonth}` : `Not reached within ${result.horizon} months`}
                  </p>
                  <ul className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-[#3A3935]">
                    <li className="flex items-center gap-1.5">
                      <span aria-hidden="true" className="h-2.5 w-2.5 rounded-sm" style={{ background: NEG }} />
                      Below zero (not yet recovered)
                    </li>
                    <li className="flex items-center gap-1.5">
                      <span aria-hidden="true" className="h-2.5 w-2.5 rounded-sm" style={{ background: POS }} />
                      At or above zero
                    </li>
                    <li className="flex items-center gap-1.5">
                      <span aria-hidden="true" className="w-4 border-t-2 border-dashed border-[#56554F]" />
                      Zero line
                    </li>
                  </ul>
                </div>

                <div className="relative mt-4">
                  <svg
                    viewBox={`0 0 ${W} ${H}`}
                    className="block h-auto w-full"
                    role="img"
                    aria-label={`Cumulative net value by month over ${result.horizon} months. ${
                      result.paybackMonth ? `Crosses zero in month ${result.paybackMonth}.` : "Does not cross zero within the horizon."
                    } Final cumulative net ${money(data[data.length - 1]!)}.`}
                    onMouseLeave={() => setActive(null)}
                  >
                    {ticks.map((t) => (
                      <g key={t}>
                        <line x1={PAD.left} x2={W - PAD.right} y1={y(t)} y2={y(t)} stroke="#EFEBE1" strokeWidth={1} />
                        <text x={PAD.left - 10} y={y(t)} dy="0.35em" textAnchor="end" fontSize={12} fill="#75726A">
                          {money(t)}
                        </text>
                      </g>
                    ))}
                    {data.map((v, i) => {
                      const x = PAD.left + i * slot + 1;
                      return (
                        <g key={i}>
                          <path d={barPath(x, barW, y0, y(v))} fill={v >= 0 ? POS : NEG} opacity={active === null || active === i ? 1 : 0.45} />
                          {(i + 1) % labelEvery === 0 || i === 0 ? (
                            <text x={x + barW / 2} y={H - PAD.bottom + 20} textAnchor="middle" fontSize={12} fill="#75726A">
                              M{i + 1}
                            </text>
                          ) : null}
                          {/* hit target: full column height, larger than the mark */}
                          <rect
                            x={PAD.left + i * slot}
                            y={PAD.top}
                            width={slot}
                            height={plotH}
                            fill="transparent"
                            tabIndex={0}
                            aria-label={`Month ${i + 1}: ${money(v)}`}
                            onMouseEnter={() => setActive(i)}
                            onFocus={() => setActive(i)}
                            onBlur={() => setActive(null)}
                            className="outline-none"
                          />
                        </g>
                      );
                    })}
                    <line x1={PAD.left} x2={W - PAD.right} y1={y0} y2={y0} stroke="#56554F" strokeWidth={1.5} strokeDasharray="6 4" />
                  </svg>

                  {active !== null && activeVal !== undefined && (
                    <div
                      role="status"
                      className="pointer-events-none absolute top-0 z-10 -translate-x-1/2 rounded-lg border border-[#E3DCC9] bg-white px-3 py-2 text-xs shadow-md"
                      style={{ left: `${((PAD.left + (active + 0.5) * slot) / W) * 100}%` }}
                    >
                      <p className="font-semibold text-[#1B1B19]">Month {active + 1}</p>
                      <p className="mt-0.5 flex items-center gap-1.5 text-[#3A3935]">
                        <span aria-hidden="true" className="h-2 w-2 rounded-sm" style={{ background: activeVal >= 0 ? POS : NEG }} />
                        Cumulative net {money(activeVal)}
                      </p>
                    </div>
                  )}
                </div>

                <details className="mt-4 text-sm">
                  <summary className="cursor-pointer font-semibold text-[#143A4A]">View as data table</summary>
                  <div className="mt-3 max-h-72 overflow-auto rounded-lg border border-[#ECE7DA]">
                    <table className="w-full border-collapse text-left text-[13px]">
                      <caption className="sr-only">Cumulative net value by month</caption>
                      <thead className="sticky top-0 bg-[#F5F3EE]">
                        <tr>
                          <th scope="col" className="px-4 py-2 font-semibold">Month</th>
                          <th scope="col" className="px-4 py-2 text-right font-semibold">Cumulative net</th>
                          <th scope="col" className="px-4 py-2 font-semibold">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.map((v, i) => (
                          <tr key={i} className="border-t border-[#ECE7DA]">
                            <th scope="row" className="px-4 py-1.5 font-normal">{i + 1}</th>
                            <td className="px-4 py-1.5 text-right tabular-nums">{money(v)}</td>
                            <td className="px-4 py-1.5 text-[#56554F]">{v >= 0 ? "At or above zero" : "Below zero"}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </details>
              </div>
            );
          })()
        )}
        <p className="mt-3 text-xs text-[#75726A]">Illustrative timeline from your assumptions — not a payback guarantee.</p>
      </Container>
    </section>
  );
}
