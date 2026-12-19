import React from "react";
import { METHODOLOGY } from "./data";
import { Container, SectionHeading } from "./shared";

export function MethodologySection() {
  return (
    <section aria-labelledby="tco-method-title" className="bg-zoiko-beige py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="tco-method-title"
          eyebrow="Methodology"
          title="Every total traces to a formula"
          intro="Nominal and present-value totals are kept separate and never mixed. Figures round for display only; missing values are unknown, never zero."
        />
        <div className="mt-8 overflow-x-auto rounded-xl border border-[#E3DCC9] bg-white">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <caption className="sr-only">TCO measures and their formulas</caption>
            <thead>
              <tr className="bg-[#F5F3EE]">
                <th scope="col" className="w-[21%] bg-[#143A4A] px-5 py-4 text-[13px] font-semibold text-white">Measure</th>
                <th scope="col" className="px-5 py-4 text-[13px] font-semibold text-[#1B1B19]">Formula</th>
              </tr>
            </thead>
            <tbody>
              {METHODOLOGY.map(([measure, formula]) => (
                <tr key={measure} className="border-t border-[#ECE7DA]">
                  <th scope="row" className="px-5 py-4 text-[13.5px] font-semibold text-[#1B1B19]">{measure}</th>
                  <td className="px-5 py-4 text-[12.5px] text-[#56554F]">{formula}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}
