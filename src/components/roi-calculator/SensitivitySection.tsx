"use client";

import React, { useState } from "react";
import { computeRoi, formatMoney, formatPct, type RoiInput } from "./roi";
import { Container, SectionHeading } from "./shared";

interface Alt {
  timeSavedPct: string;
  adoptionPct: string;
}

function AltInput({ id, label, value, onChange }: { id: string; label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="relative w-[84px]">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        type="text"
        inputMode="decimal"
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 w-full rounded-md border border-[#D6D1C4] bg-[#F5F3EE] pl-2.5 pr-6 text-sm text-[#1B1B19] focus:border-[#143A4A] focus:outline-none focus:ring-2 focus:ring-[#143A4A]/15"
      />
      <span aria-hidden="true" className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#75726A]">
        %
      </span>
    </div>
  );
}

export function SensitivitySection({ input }: { input: RoiInput }) {
  const [low, setLow] = useState<Alt>({ timeSavedPct: "10", adoptionPct: "50" });
  const [high, setHigh] = useState<Alt>({ timeSavedPct: "30", adoptionPct: "95" });
  const money = (x: number) => formatMoney(x, input.currency);

  const rows = [
    { key: "low", name: "Low", alt: low, set: setLow, editable: true },
    { key: "base", name: "Base", alt: { timeSavedPct: input.timeSavedPct, adoptionPct: input.adoptionPct }, set: null, editable: false },
    { key: "high", name: "High", alt: high, set: setHigh, editable: true },
  ] as const;

  return (
    <section aria-labelledby="roi-sens-title" className="bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="roi-sens-title"
          eyebrow="Sensitivity"
          title="Low, base & high — your alternative assumptions"
          intro="Stress-test the two most uncertain inputs. These are alternative scenarios you choose, not a probability range or a certainty claim."
        />
        <div className="mt-8 overflow-x-auto rounded-xl border border-[#E3DCC9] bg-white">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <caption className="sr-only">Net value, ROI and payback under low, base and high assumptions</caption>
            <thead>
              <tr className="bg-[#F5F3EE]">
                <th scope="col" className="bg-[#143A4A] px-5 py-4 text-[13px] font-semibold text-white">Scenario</th>
                <th scope="col" className="px-5 py-4 text-[13px] font-semibold text-[#1B1B19]">Time saved</th>
                <th scope="col" className="px-5 py-4 text-[13px] font-semibold text-[#1B1B19]">Adoption</th>
                <th scope="col" className="px-5 py-4 text-right text-[13px] font-semibold text-[#1B1B19]">Net value</th>
                <th scope="col" className="px-5 py-4 text-right text-[13px] font-semibold text-[#1B1B19]">ROI</th>
                <th scope="col" className="px-5 py-4 text-right text-[13px] font-semibold text-[#1B1B19]">Payback</th>
              </tr>
            </thead>
            <tbody className="text-[13.5px] text-[#3A3935]">
              {rows.map((row) => {
                const r = computeRoi({ ...input, ...row.alt });
                return (
                  <tr key={row.key} className={`border-t border-[#ECE7DA] ${row.key === "base" ? "bg-[#FBF9F4]" : ""}`}>
                    <th scope="row" className="px-5 py-3.5 font-semibold text-[#1B1B19]">
                      {row.name}
                      {row.key === "base" && <span className="ml-2 text-xs font-normal text-[#75726A]">from calculator</span>}
                    </th>
                    {(["timeSavedPct", "adoptionPct"] as const).map((k) => (
                      <td key={k} className="px-5 py-3">
                        {row.set ? (
                          <AltInput
                            id={`sens-${row.key}-${k}`}
                            label={`${row.name} ${k === "timeSavedPct" ? "time saved" : "adoption"} percent`}
                            value={row.alt[k]}
                            onChange={(val) => row.set({ ...row.alt, [k]: val })}
                          />
                        ) : (
                          <span>{row.alt[k] || "—"}%</span>
                        )}
                      </td>
                    ))}
                    {r ? (
                      <>
                        <td className={`px-5 py-3.5 text-right font-semibold tabular-nums ${r.netValue < 0 ? "text-[#B3332E]" : "text-[#1B1B19]"}`}>
                          {money(r.netValue)}
                        </td>
                        <td className="px-5 py-3.5 text-right tabular-nums">{r.roiPct === null ? "—" : formatPct(r.roiPct)}</td>
                        <td className="px-5 py-3.5 text-right">{r.paybackMonth ? `Month ${r.paybackMonth}` : "Not reached"}</td>
                      </>
                    ) : (
                      <td colSpan={3} className="px-5 py-3.5 text-right text-xs text-[#75726A]">
                        Incomplete or invalid inputs — no figure shown
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-[#75726A]">
          Base reflects the calculator. Editing low or high changes only that row; all other inputs come from your scenario.
        </p>
      </Container>
    </section>
  );
}
