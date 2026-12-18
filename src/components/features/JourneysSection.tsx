import React from "react";
import Link from "next/link";
import { CircleDot, FileText } from "lucide-react";
import { capabilityById, capabilityHref } from "./data";
import { Container, SectionHeading, focusRing } from "./shared";

type StepKind = "step" | "evidence" | "decision";

interface Step {
  label: string;
  title: string;
  note?: string;
  kind?: StepKind;
  capId: string;
}

const JOURNEYS: { title: string; steps: Step[] }[] = [
  {
    title: "Signal to accountable response",
    steps: [
      { label: "Source", title: "Signal intake", capId: "FT-DR-01" },
      { label: "Relate", title: "Correlation", note: "correlation ≠ causality", capId: "FT-DR-02" },
      { label: "Analyze", title: "Investigation", capId: "FT-DR-03" },
      { label: "Evidence", title: "Linked records", note: "Provenance", kind: "evidence", capId: "FT-EV-03" },
      { label: "Decide", title: "Human decision", note: "Approval-required", kind: "decision", capId: "FT-DR-04" },
      { label: "Act", title: "Governed action", capId: "FT-AD-02" },
    ],
  },
  {
    title: "Control to inspectable assurance",
    steps: [
      { label: "Define", title: "Control", capId: "FT-CC-01" },
      { label: "Map", title: "Framework mapping", note: "mapping ≠ certification", capId: "FT-CC-02" },
      { label: "Test", title: "Control test", capId: "FT-CC-03" },
      { label: "Evidence", title: "Linked evidence", note: "Provenance", kind: "evidence", capId: "FT-EV-01" },
      { label: "Review", title: "Assessment", note: "Human reviewer", kind: "decision", capId: "FT-CC-04" },
      { label: "Package", title: "Audit workspace", capId: "FT-CC-06" },
    ],
  },
  {
    title: "AI question to accountable output",
    steps: [
      { label: "Purpose", title: "Intended use", capId: "FT-AI-01" },
      { label: "Ground", title: "Cited grounding", note: "Sources", kind: "evidence", capId: "FT-AI-01" },
      { label: "Tools", title: "Permissioned tools", capId: "FT-AI-02" },
      { label: "Authority", title: "Human review / override", note: "Decision right", kind: "decision", capId: "FT-AI-03" },
      { label: "Record", title: "History & fallback", capId: "FT-AI-04" },
    ],
  },
];

const STEP_STYLES: Record<StepKind, string> = {
  step: "border border-[#E3DCC9] bg-[#F5F3EE] hover:border-[#C9C1AE]",
  evidence: "border border-dashed border-[#2F5F8A] bg-[#F5F3EE] hover:bg-[#EEF2F5]",
  decision: "border border-[#D23C3C] bg-[#F7DEDC] hover:bg-[#F3D2CF]",
};

function StepCard({ step }: { step: Step }) {
  const kind = step.kind ?? "step";
  const cap = capabilityById(step.capId);
  const href = cap ? capabilityHref(cap) : "#feature-finder";
  const conditional = cap?.state !== "Current";

  return (
    <Link
      href={href}
      className={`block min-h-[84px] w-full rounded-lg px-3.5 py-3 transition-colors ${STEP_STYLES[kind]} ${focusRing}`}
    >
      <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[#77756F]">{step.label}</span>
      <span className={`mt-1 block text-sm font-semibold ${kind === "decision" ? "text-[#C8382F]" : "text-[#1B1B19]"}`}>
        {step.title}
      </span>
      {step.note && kind === "step" && (
        <span className="mt-1 block text-[11px] font-medium text-[#3A3935]">{step.note}</span>
      )}
      {step.note && kind === "evidence" && (
        <span className="mt-1 flex items-center gap-1 text-[11px] font-medium text-[#2F5F8A]">
          <FileText aria-hidden="true" className="h-3 w-3" />
          {step.note}
        </span>
      )}
      {step.note && kind === "decision" && (
        <span className="mt-1 flex items-center gap-1 text-[11px] font-medium text-[#C8382F]">
          <CircleDot aria-hidden="true" className="h-2.5 w-2.5" />
          {step.note}
        </span>
      )}
      {conditional && cap && (
        <span className="mt-1 block text-[10px] font-semibold uppercase tracking-wide text-[#4A5560]">
          {cap.state} step
        </span>
      )}
    </Link>
  );
}

function Connector() {
  return (
    <span aria-hidden="true" className="hidden items-center self-center lg:flex">
      <span className="h-px w-4 bg-[#C9C1AE]" />
      <span className="h-1.5 w-1.5 rounded-[1px] bg-[#C9C1AE]" />
    </span>
  );
}

export function JourneysSection() {
  return (
    <section aria-labelledby="features-journeys-title" className="bg-[#F5F3EE] py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="features-journeys-title"
          eyebrow="Outcome journeys"
          title="How capabilities connect into accountable workflows"
          intro="Every step links to a canonical capability. Human decision checkpoints and evidence boundaries use their own visual language — conditional steps never count as current workflow completeness."
          wideTitle
        />
        <div className="mt-8 space-y-4">
          {JOURNEYS.map((j) => {
            const allCurrent = j.steps.every((s) => capabilityById(s.capId)?.state === "Current");
            return (
              <article key={j.title} className="rounded-xl border border-[#E3DCC9] bg-white p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-base font-bold text-[#1B1B19]">{j.title}</h3>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      allCurrent ? "bg-[#E3F1E8] text-[#2E7D4F]" : "bg-[#E4E7EA] text-[#4A5560]"
                    }`}
                  >
                    {allCurrent ? "Current path" : "Includes conditional steps"}
                  </span>
                </div>
                <ol className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:flex lg:items-stretch lg:gap-0">
                  {j.steps.map((s, i) => (
                    <li key={s.title} className="flex lg:flex-1">
                      {i > 0 && <Connector />}
                      <StepCard step={s} />
                    </li>
                  ))}
                </ol>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
