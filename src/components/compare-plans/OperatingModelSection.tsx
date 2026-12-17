import React from "react";
import { Container, SectionHeading } from "./shared";

const COLUMNS = ["Platform / Self-Directed", "Managed Service", "Hybrid / Qualified"];

const ROWS: { dimension: string; values: [string, string, string] }[] = [
  {
    dimension: "Primary owner",
    values: [
      "Customer team operates the platform.",
      "Service team operates agreed functions with customer authority.",
      "Shared responsibility defined by scope.",
    ],
  },
  {
    dimension: "Accountability",
    values: [
      "Customer retains security / compliance accountability.",
      "Customer retains ultimate business / legal accountability; provider operates contracted scope.",
      "Explicit RACI.",
    ],
  },
  {
    dimension: "Capability visibility",
    values: ["Platform entitlements.", "Service deliverables + platform support.", "Both, contract-defined."],
  },
  {
    dimension: "Pricing basis",
    values: ["Plan / scope / usage as approved.", "Service scope / cadence / coverage as approved.", "Qualified quote."],
  },
];

export function OperatingModelSection() {
  return (
    <section aria-labelledby="operating-model-title" className="bg-[#F5F1EA] py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="operating-model-title"
          eyebrow="Operating model"
          title="Platform, managed, or hybrid — a separate dimension"
          intro="Operating model is compared with neutral language. Managed and platform paths are not ranked against each other; accountability and responsibility are stated explicitly."
        />

        <div className="mt-8 overflow-x-auto rounded-2xl border border-[#E6E1D6] bg-white shadow-[0_6px_20px_-14px_rgba(20,33,43,0.3)]">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <caption className="sr-only">Operating model comparison by dimension</caption>
            <thead>
              <tr className="bg-[#F5F3EE]">
                <th scope="col" className="w-[13%] bg-[#143A4A] px-5 py-4 text-sm font-bold text-white">
                  Dimension
                </th>
                {COLUMNS.map((c) => (
                  <th key={c} scope="col" className="px-5 py-4 text-sm font-bold text-[#1B1B19]">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.dimension} className="border-t border-[#ECE7DD] align-top">
                  <th scope="row" className="px-5 py-5 text-sm font-semibold text-[#1B1B19]">
                    {r.dimension}
                  </th>
                  {r.values.map((v, i) => (
                    <td key={i} className="px-5 py-5 text-sm leading-relaxed text-[#3A3935]">
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}
