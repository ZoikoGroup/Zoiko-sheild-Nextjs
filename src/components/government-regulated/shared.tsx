import React from "react";

export {
  ArrowLink,
  ButtonLink,
  Container,
  Eyebrow,
  SectionHeading,
  buttonStyles,
  focusRing,
} from "../compare-plans/shared";

/** Small red dot used for bulleted lists across the page. */
export function RedDotList({ items, className = "" }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={`space-y-2 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3A3935]">
          <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#D23C3C]" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Three-column table with a navy first header cell, shared by Buyer Fit and Governance. */
export function BoundaryTable({
  caption,
  headers,
  rows,
}: {
  caption: string;
  headers: readonly [string, string, string];
  rows: readonly (readonly [string, string, string])[];
}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-[#E3DCC9] bg-white shadow-[0_1px_2px_rgba(20,33,43,0.04)]">
      <table className="w-full min-w-[720px] border-collapse text-left">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="bg-[#F5F3EE]">
            <th scope="col" className="w-[25%] bg-[#143A4A] px-5 py-4 text-[13px] font-semibold text-white">
              {headers[0]}
            </th>
            <th scope="col" className="w-[40%] px-5 py-4 text-[13px] font-semibold text-[#1B1B19]">
              {headers[1]}
            </th>
            <th scope="col" className="px-5 py-4 text-[13px] font-semibold text-[#1B1B19]">
              {headers[2]}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([a, b, c]) => (
            <tr key={a} className="border-t border-[#ECE7DA]">
              <th scope="row" className="px-5 py-4 text-[13.5px] font-semibold text-[#1B1B19]">
                {a}
              </th>
              <td className="px-5 py-4 text-[13.5px] text-[#3A3935]">{b}</td>
              <td className="px-5 py-4 text-[13.5px] text-[#3A3935]">{c}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const fieldLabel = "mb-1.5 block text-[13px] font-semibold text-[#1B1B19]";
export const fieldHint = "font-normal text-[#75726A]";
export const fieldControl =
  "h-[41px] w-full rounded-lg border border-[#D6D1C4] bg-[#F5F3EE] px-3 text-sm text-[#1B1B19] placeholder:text-[#8A877E] focus:border-[#143A4A] focus:outline-none focus:ring-2 focus:ring-[#143A4A]/15";

export function SelectField({
  id,
  label,
  hint,
  value,
  options,
  onChange,
  required = false,
  placeholder,
}: {
  id: string;
  label: string;
  hint?: string;
  value: string;
  options: readonly string[];
  onChange: (v: string) => void;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className={fieldLabel}>
        {label}
        {required && <span className="text-[#D23C3C]"> *</span>}
        {hint && <span className={fieldHint}> ({hint})</span>}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          required={required}
          onChange={(e) => onChange(e.target.value)}
          className={`${fieldControl} appearance-none pr-9`}
        >
          {placeholder !== undefined && <option value="">{placeholder}</option>}
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <svg
          aria-hidden="true"
          viewBox="0 0 10 6"
          className="pointer-events-none absolute right-3 top-1/2 h-[6px] w-[10px] -translate-y-1/2 text-[#1B1B19]"
        >
          <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}

/** Toggle chip group (multi-select) rendered as pressed buttons. */
export function ChipGroup({
  label,
  hint,
  options,
  selected,
  onToggle,
}: {
  label: string;
  hint?: string;
  options: readonly string[];
  selected: string[];
  onToggle: (v: string) => void;
}) {
  return (
    <fieldset>
      <legend className={fieldLabel}>
        {label}
        {hint && <span className={fieldHint}> ({hint})</span>}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = selected.includes(o);
          return (
            <button
              key={o}
              type="button"
              aria-pressed={on}
              onClick={() => onToggle(o)}
              className={`rounded-full border px-3.5 py-2 text-[13px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D23C3C] ${
                on
                  ? "border-[#143A4A] bg-[#143A4A] text-white"
                  : "border-[#D6D1C4] bg-[#F5F3EE] text-[#3A3935] hover:border-[#143A4A]/50"
              }`}
            >
              {o}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
