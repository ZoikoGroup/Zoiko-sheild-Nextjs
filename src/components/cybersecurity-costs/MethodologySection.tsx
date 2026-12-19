import React from "react";
import { SOURCE_STATUS_REGISTER } from "./data";

export default function MethodologySection() {
  return (
    <section id="methodology" className="w-full bg-[#F0EDE6] py-10">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <div>
          <span className="font-sans text-[11.5px] font-bold uppercase leading-[17.83px] tracking-[0.12em] text-[#D23B3B]">
            Section 11
          </span>
          <h2 className="pt-1 font-sans text-[23px] font-extrabold leading-[30px] tracking-[-0.015em] text-[#1B1B18] sm:text-[25px]">
            Methodology &amp; provenance
          </h2>
          <p className="max-w-[680px] pt-1.5 font-sans text-[14.5px] font-normal leading-[22.48px] text-[#5C6670]">
            How a figure is formed, where it comes from, and why some lines
            carry no number. If a source is unavailable or expired, the line
            fails closed to &ldquo;Requires quote.&rdquo;
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[18px] pt-5 lg:grid-cols-2">
          {/* Card 1: How lines are formed */}
          <div className="rounded-[12px] border border-[#E2DDD3] bg-white p-5">
            <div className="flex items-center gap-2">
              <img
                src="/images/cybersecurity-costs/icon-meth-lines.svg"
                alt=""
                width={15}
                height={15}
                className="h-[15px] w-[15px] shrink-0"
              />
              <h3 className="font-sans text-[13.5px] font-bold leading-[16.2px] tracking-[-0.015em] text-[#1B1B18]">
                How lines are formed
              </h3>
            </div>

            <ul className="space-y-2.5 pt-3 font-sans text-[12.5px] leading-[19.38px] text-[#3A4249]">
              <li>
                <strong className="font-bold">Known line subtotal</strong> ={" "}
                <code className="rounded-[4px] bg-[#F0EDE6] px-1.5 py-0.5 font-mono text-[11.5px] text-[#123C4C]">
                  your unit rate × eligible quantity × billing periods
                </code>
                , applied only to valid, eligible lines.
              </li>
              <li>
                <strong className="font-bold">One-time total</strong> = sum of
                selected setup, onboarding and migration charges.
              </li>
              <li>
                <strong className="font-bold">Recurring total</strong> = sum of
                authorized recurring charges over the selected term and
                cadence.
              </li>
              <li>
                <strong className="font-bold">Grand total</strong> shown only
                when all required lines are priced; otherwise{" "}
                <code className="rounded-[4px] bg-[#F0EDE6] px-1.5 py-0.5 font-mono text-[11.5px] text-[#123C4C]">
                  known subtotal + items requiring quote
                </code>
                .
              </li>
              <li>
                <strong className="font-bold">Usage-dependent</strong> lines
                show a range only with an approved consumption model — otherwise
                &ldquo;Requires quote.&rdquo;
              </li>
              <li>
                <strong className="font-bold">Unknown / expired</strong> rate
                → fails closed to &ldquo;Requires quote.&rdquo; No cached legacy
                rate is used.
              </li>
              <li>
                <strong className="font-bold">Rounding</strong>: decimal
                arithmetic; rounded only for display at currency precision.
              </li>
            </ul>
          </div>

          {/* Card 2: Source & status register */}
          <div className="rounded-[12px] border border-[#E2DDD3] bg-white p-5">
            <div className="flex items-center gap-2">
              <img
                src="/images/cybersecurity-costs/icon-meth-register.svg"
                alt=""
                width={15}
                height={15}
                className="h-[15px] w-[15px] shrink-0"
              />
              <h3 className="font-sans text-[13.5px] font-bold leading-[16.2px] tracking-[-0.015em] text-[#1B1B18]">
                Source &amp; status register
              </h3>
            </div>

            <div className="pt-2.5">
              {SOURCE_STATUS_REGISTER.map((row, idx) => (
                <div
                  key={row.label}
                  className={`flex items-center justify-between gap-3 py-2 font-sans text-[12px] leading-[18.6px] ${
                    idx < SOURCE_STATUS_REGISTER.length - 1
                      ? "border-b border-[#E2DDD3]"
                      : ""
                  }`}
                >
                  <span className="text-[#1B1B18]">{row.label}</span>
                  <span className="flex items-center gap-2 text-[#5C6670]">
                    <span>{row.status}</span>
                    {row.badge && (
                      <span className="rounded-[5px] bg-[#F8F1DF] px-[7px] py-[2px] font-sans text-[10px] font-bold text-[#7A5600]">
                        {row.badge}
                      </span>
                    )}
                  </span>
                </div>
              ))}
            </div>

            <p className="pt-3 font-sans text-[11.5px] font-normal leading-[17.83px] text-[#5C6670]">
              <strong className="font-bold text-[#5C6670]">
                Excluded here:
              </strong>{" "}
              binding price, jurisdiction taxes, FX conversion, discounts,
              contract terms, certification and availability guarantees. These
              require a quote and formal approval.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
