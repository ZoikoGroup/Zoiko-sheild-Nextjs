"use client";

import React, { useState } from "react";
import { computeTco, formatMoney, formatSigned, parseNum, type TcoInput } from "./tco";
import { Container, SectionHeading } from "./shared";

function AdjInput({ id, label, value, onChange, invalid }: { id: string; label: string; value: string; onChange: (v: string) => void; invalid: boolean }) {
  return (
    <div className="flex items-center gap-2">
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
        aria-invalid={invalid || undefined}
        className={`h-9 w-[76px] rounded-md border bg-[#F5F3EE] px-2.5 text-sm text-[#1B1B19] focus:outline-none focus:ring-2 ${
          invalid ? "border-[#D23C3C] focus:ring-[#D23C3C]/20" : "border-[#D6D1C4] focus:border-[#143A4A] focus:ring-[#143A4A]/15"
        }`}
      />
      <span aria-hidden="true" className="text-sm text-[#56554F]">
        %
      </span>
    </div>
  );
}

/** A valid adjustment is a number ≥ −100 (recurring can't go below zero). */
const parseAdj = (raw: string) => {
  const n = parseNum(raw);
  return n !== null && n >= -100 ? n : null;
};

export function SensitivitySection({ input }: { input: TcoInput }) {
  const [low, setLow] = useState("-15");
  const [high, setHigh] = useState("15");
  const money = (x: number) => formatMoney(x, input.currency);
  const base = computeTco(input);

  const rows = [
    { key: "low", name: "Low", raw: low, set: setLow },
    { key: "base", name: "Base", raw: "0", set: null },
    { key: "high", name: "High", raw: high, set: setHigh },
  ];

  return (
    <section aria-labelledby="tco-sens-title" className="bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="tco-sens-title"
          eyebrow="Scenario & Sensitivity"
          title="Low, base & high — assumption variants"
          wideTitle
          intro="Apply your own adjustment to recurring costs for a conservative and an optimistic view, using the same horizon and currency. These are alternative assumptions — not confidence intervals or forecasts — and editing them doesn't change your base model."
        />
        <div className="mt-8 overflow-x-auto rounded-xl border border-[#E3DCC9] bg-white">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <caption className="sr-only">Nominal TCO under low, base and high recurring-cost adjustments</caption>
            <thead>
              <tr className="bg-[#F5F3EE]">
                <th scope="col" className="w-[15%] bg-[#143A4A] px-5 py-4 text-[13px] font-semibold text-white">Scenario</th>
                <th scope="col" className="w-[28%] px-5 py-4 text-[13px] font-semibold text-[#1B1B19]">Recurring adjustment</th>
                <th scope="col" className="px-5 py-4 text-[13px] font-semibold text-[#1B1B19]">Nominal TCO</th>
                <th scope="col" className="px-5 py-4 text-[13px] font-semibold text-[#1B1B19]">Avg / year</th>
                <th scope="col" className="px-5 py-4 text-[13px] font-semibold text-[#1B1B19]">vs Base</th>
              </tr>
            </thead>
            <tbody className="text-[13.5px] text-[#3A3935]">
              {rows.map((row) => {
                const adj = parseAdj(row.raw);
                const r = adj !== null ? computeTco(input, adj) : null;
                const delta = r && base ? r.nominal - base.nominal : null;
                return (
                  <tr key={row.key} className="border-t border-[#ECE7DA]">
                    <th scope="row" className="px-5 py-3.5 font-semibold text-[#1B1B19]">
                      {row.name}
                    </th>
                    <td className="px-5 py-3">
                      {row.set ? (
                        <AdjInput
                          id={`tco-sens-${row.key}`}
                          label={`${row.name} recurring adjustment percent`}
                          value={row.raw}
                          onChange={row.set}
                          invalid={adj === null}
                        />
                      ) : (
                        <span className="text-[#75726A]">0% (your inputs)</span>
                      )}
                    </td>
                    {r ? (
                      <>
                        <td className="px-5 py-3.5 font-semibold tabular-nums text-[#1B1B19]">
                          {money(r.nominal)}
                          {r.unknown.length > 0 && <span className="ml-1 text-xs font-normal text-[#9A6B12]">partial</span>}
                        </td>
                        <td className="px-5 py-3.5 font-semibold tabular-nums text-[#1B1B19]">{money(r.avgAnnual)}</td>
                        <td
                          className={`px-5 py-3.5 font-semibold tabular-nums ${
                            delta === null || Math.round(delta) === 0 ? "text-[#1B1B19]" : delta < 0 ? "text-[#2E7D4F]" : "text-[#B3332E]"
                          }`}
                        >
                          {row.key === "base" || delta === null ? "—" : formatSigned(delta, input.currency)}
                        </td>
                      </>
                    ) : (
                      <td colSpan={3} className="px-5 py-3.5 text-xs text-[#75726A]">
                        {adj === null ? "Enter an adjustment of −100% or more" : "Complete the model above — no figure shown"}
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}
