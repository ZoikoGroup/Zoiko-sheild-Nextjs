import React from "react";

export {
  ArrowLink,
  BoundaryTable,
  ButtonLink,
  ChipGroup,
  Container,
  Eyebrow,
  RedDotList,
  SectionHeading,
  SelectField,
  buttonStyles,
  fieldControl,
  fieldHint,
  fieldLabel,
  focusRing,
} from "../government-regulated/shared";

/**
 * Horizontal numbered track. Steps flagged `gate` render filled (navy) to mark
 * decisions owned by the client / authorizing party.
 */
export function GateTrack({
  steps,
  label,
  gateNote = "decision gate",
}: {
  steps: readonly { title: string; body: string; gate?: boolean }[];
  label: string;
  gateNote?: string;
}) {
  const cols: Record<number, string> = { 5: "lg:grid-cols-5", 7: "lg:grid-cols-7" };
  const inset = `${50 / steps.length}%`;
  return (
    <ol aria-label={label} className={`relative grid grid-cols-2 gap-y-6 sm:grid-cols-4 ${cols[steps.length] ?? "lg:grid-cols-6"}`}>
      <span
        aria-hidden="true"
        className="absolute top-[15px] hidden h-px bg-[#D6D1C4] lg:block"
        style={{ left: inset, right: inset }}
      />
      {steps.map((s, i) => (
        <li key={s.title} className="relative flex flex-col items-center px-1 text-center">
          <span
            aria-hidden="true"
            className={`flex h-[30px] w-[30px] items-center justify-center rounded-full text-xs font-bold ${
              s.gate ? "bg-[#143A4A] text-white" : "border-2 border-[#D6D1C4] bg-white text-[#56554F]"
            }`}
          >
            {i + 1}
          </span>
          <h4 className="mt-3 text-[13.5px] font-semibold text-[#1B1B19]">
            <span className="sr-only">Step {i + 1}: </span>
            {s.title}
          </h4>
          <p className="mt-0.5 text-xs text-[#75726A]">
            {s.body}
            {s.gate && <span className="sr-only"> ({gateNote})</span>}
          </p>
        </li>
      ))}
    </ol>
  );
}
