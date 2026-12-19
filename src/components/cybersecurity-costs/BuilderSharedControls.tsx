"use client";

import React from "react";

export function BuilderCard({
  stepNumber,
  title,
  subtitle,
  children,
}: {
  stepNumber: number;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-[14px] border border-[#E2DDD3] bg-white shadow-[0_1px_3px_rgba(18,60,76,0.04)]">
      <div
        className="flex items-center gap-[11px] border-b border-[#E2DDD3] px-5 py-[15px]"
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 1) 0%, rgba(252, 251, 248, 1) 100%)",
        }}
      >
        <div className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[7px] bg-[#123C4C] font-sans text-[12.5px] font-bold text-white">
          {stepNumber}
        </div>
        <div>
          <h3 className="font-sans text-[15.5px] font-bold leading-[18.6px] tracking-[-0.015em] text-[#1B1B18]">
            {title}
          </h3>
          <p className="pt-[1px] font-sans text-[12px] font-medium leading-[18.6px] text-[#5C6670]">
            {subtitle}
          </p>
        </div>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

export function ToggleSwitch({
  id,
  checked,
  onChange,
  label,
}: {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
}) {
  return (
    <label htmlFor={id} className="inline-flex cursor-pointer items-center gap-[9px]">
      <span className="relative inline-flex h-[22px] w-[40px] shrink-0 items-center">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="peer sr-only"
        />
        <span className="h-[22px] w-[40px] rounded-full bg-[#C9C4B8] transition-colors peer-checked:bg-[#123C4C]" />
        <span className="absolute left-[2px] top-[2px] h-[18px] w-[18px] rounded-full bg-white shadow transition-transform peer-checked:translate-x-[18px]" />
      </span>
      <span className="font-sans text-[12.5px] font-semibold leading-[19.38px] text-[#33383D]">
        {label}
      </span>
    </label>
  );
}

export function SelectInput({
  id,
  label,
  suffixHint,
  caption,
  value,
  options,
  onChange,
}: {
  id: string;
  label: string;
  suffixHint?: string;
  caption?: string;
  value: string;
  options: string[];
  onChange: (val: string) => void;
}) {
  return (
    <div className="flex flex-col gap-[5px]">
      <label
        htmlFor={id}
        className="font-sans text-[12.5px] font-semibold leading-[19.38px] text-[#33383D]"
      >
        {label}
        {suffixHint && (
          <span className="ml-1 font-sans text-[11px] font-normal text-[#5C6670]">
            {suffixHint}
          </span>
        )}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-[39px] w-full appearance-none rounded-[9px] border border-[#D3CCBE] bg-white pl-3 pr-8 font-sans text-[14px] font-normal text-[#1B1B18] focus:border-[#123C4C] focus:outline-none"
        >
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <img
          src="/images/cybersecurity-costs/icon-dropdown-chevron.svg"
          alt=""
          width={10}
          height={6}
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 h-[6px] w-[10px] -translate-y-1/2"
        />
      </div>
      {caption && (
        <p className="font-sans text-[11px] font-normal leading-[15.5px] text-[#5C6670]">
          {caption}
        </p>
      )}
    </div>
  );
}

export function NumberUnitInput({
  id,
  label,
  value,
  unitSuffix,
  helper,
  min = 0,
  max = 1000000,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  unitSuffix: string;
  helper?: string;
  min?: number;
  max?: number;
  onChange: (val: number) => void;
}) {
  return (
    <div className="flex flex-col gap-[5px]">
      <label
        htmlFor={id}
        className="font-sans text-[12.5px] font-semibold leading-[19.38px] text-[#33383D]"
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type="number"
          min={min}
          max={max}
          value={value}
          onChange={(e) => {
            const parsed = Number(e.target.value);
            onChange(Number.isFinite(parsed) ? Math.max(min, parsed) : min);
          }}
          className="h-[37px] w-full rounded-[9px] border border-[#D3CCBE] bg-white pl-[11px] pr-20 font-sans text-[14px] font-normal text-[#1B1B18] focus:border-[#123C4C] focus:outline-none"
        />
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 font-sans text-[11.5px] font-normal text-[#5C6670]">
          {unitSuffix}
        </span>
      </div>
      {helper && (
        <p className="font-sans text-[11px] font-normal leading-[15.5px] text-[#5C6670]">
          {helper}
        </p>
      )}
    </div>
  );
}
