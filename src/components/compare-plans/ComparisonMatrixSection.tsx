"use client";

import React, { Fragment, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Clock3,
  FlaskConical,
  HelpCircle,
  Info,
  Minus,
  Plus,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { useComparePlans } from "./ComparePlansContext";
import { PLAN_BY_ID, type CellState, type MatrixRow, type PlanId } from "./data";
import { Container, SectionHeading, buttonStyles, focusRing } from "./shared";

const STATE: Record<CellState, { label: string; icon: LucideIcon; pill: string; dot: string }> = {
  included: { label: "Included", icon: Check, pill: "bg-[#E2F1E7] text-[#2E7D4F]", dot: "bg-[#2E7D4F]" },
  limited: { label: "Limited", icon: Clock3, pill: "bg-[#F8EBCB] text-[#9A6612]", dot: "bg-[#B9811B]" },
  addon: { label: "Add-on", icon: Plus, pill: "bg-[#E0EBF5] text-[#2D5F8F]", dot: "bg-[#2D5F8F]" },
  custom: { label: "Custom", icon: Sparkles, pill: "bg-[#EEE6F6] text-[#7A4FA0]", dot: "bg-[#7A4FA0]" },
  depends: { label: "Depends", icon: Info, pill: "bg-[#ECECEA] text-[#55544F]", dot: "bg-[#6A6963]" },
  preview: { label: "Preview", icon: FlaskConical, pill: "bg-[#DFF1F1] text-[#1E6E70]", dot: "bg-[#1E6E70]" },
  unavailable: { label: "Not available", icon: Minus, pill: "bg-[#EFEBE3] text-[#7D776B]", dot: "bg-[#D8D2C6]" },
  unknown: { label: "Unknown", icon: HelpCircle, pill: "bg-[#FBE3E1] text-[#B8302F]", dot: "bg-[#B8302F]" },
};

const LEGEND: CellState[] = ["included", "limited", "addon", "custom", "depends", "preview", "unavailable", "unknown"];

function StatusPill({ state }: { state: CellState }) {
  const s = STATE[state];
  const Icon = s.icon;
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${s.pill}`}>
      <Icon aria-hidden="true" className="h-3 w-3" strokeWidth={2.5} />
      {s.label}
    </span>
  );
}

const rowDiffers = (row: MatrixRow, plans: PlanId[]) => {
  const [head, ...rest] = plans;
  if (!head) return false;
  const [state, note] = row.cells[head];
  return rest.some((p) => row.cells[p][0] !== state || row.cells[p][1] !== note);
};

export function ComparisonMatrixSection() {
  const { selected, matrix } = useComparePlans();
  const [mode, setMode] = useState<"key" | "all">("key");
  const [highlight, setHighlight] = useState(false);
  const [open, setOpen] = useState<Set<string>>(() => new Set());

  const groups = useMemo(
    () =>
      matrix
        .map((g) => ({ ...g, rows: mode === "all" ? g.rows : g.rows.filter((r) => rowDiffers(r, selected)) }))
        .filter((g) => g.rows.length > 0),
    [matrix, mode, selected],
  );

  const shownRows = groups.reduce((n, g) => n + g.rows.length, 0);
  const totalRows = matrix.reduce((n, g) => n + g.rows.length, 0);

  const toggleRow = (id: string) =>
    setOpen((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const plans = selected.map((id) => PLAN_BY_ID[id]);
  const colSpan = plans.length + 1;

  return (
    <section
      id="comparison-matrix"
      tabIndex={-1}
      aria-labelledby="matrix-title"
      className="bg-[#F5F3EE] py-16 outline-none sm:py-20"
    >
      <Container>
        <SectionHeading
          id="matrix-title"
          eyebrow="Comparison matrix"
          title="Side-by-side, source-controlled"
          intro="Every row renders from current entitlement records — not marketing copy. Cells use eight explicit states so limits, dependencies, and custom scope stay truthful rather than compressed into checkmarks."
        />

        {/* Controls */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <div
              role="group"
              aria-label="Rows to show"
              className="inline-flex rounded-full border border-[#DCD6CA] bg-white p-1"
            >
              {(
                [
                  ["key", "Key differences"],
                  ["all", "Show all"],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={mode === value}
                  onClick={() => setMode(value)}
                  className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${focusRing} ${
                    mode === value ? "bg-[#143A4A] text-white" : "text-[#3A3935] hover:text-[#143A4A]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={highlight}
              onClick={() => setHighlight((h) => !h)}
              className={`inline-flex items-center gap-2.5 rounded-full text-sm font-medium text-[#3A3935] ${focusRing}`}
            >
              <span
                aria-hidden="true"
                className={`relative h-5 w-9 rounded-full transition-colors ${highlight ? "bg-[#D23C3C]" : "bg-[#DCD6CA]"}`}
              >
                <span
                  className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform ${
                    highlight ? "translate-x-[18px]" : "translate-x-0.5"
                  }`}
                />
              </span>
              Highlight differences
            </button>
          </div>

          <ul aria-label="Cell state legend" className="flex flex-wrap gap-x-4 gap-y-2">
            {LEGEND.map((s) => (
              <li key={s} className="flex items-center gap-1.5 text-xs text-[#6A6963]">
                <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-sm ${STATE[s].dot}`} />
                {STATE[s].label}
              </li>
            ))}
          </ul>
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {shownRows} of {totalRows} rows for {plans.map((p) => p.name).join(", ")}.
        </p>

        {/* Matrix */}
        <div className="mt-5 overflow-x-auto rounded-2xl border border-[#E6E1D6] bg-white shadow-[0_10px_30px_-18px_rgba(20,33,43,0.35)]">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <caption className="sr-only">
              Plan comparison: capabilities and entitlements by selected plan. Use the Details buttons to expand limits
              and sources.
            </caption>
            <thead>
              <tr className="border-b-2 border-[#E3DCC9]">
                <th scope="col" className="w-[30%] px-5 pb-5 pt-16 align-bottom text-[15px] font-bold text-[#1B1B19]">
                  Capability / entitlement
                </th>
                {plans.map((p) => (
                  <th
                    key={p.id}
                    scope="col"
                    className="border-l border-[#ECE7DD] px-5 pb-5 pt-16 align-bottom font-normal first-of-type:border-l-0"
                  >
                    <span className="block text-[15px] font-bold text-[#1B1B19]">{p.name}</span>
                    <span className="mt-1 block text-xs text-[#7A7972]">{p.shortMode}</span>
                    <Link
                      href={p.cta.href}
                      className={`mt-3 inline-flex rounded-md px-3.5 py-1.5 text-[13px] font-semibold ${focusRing} ${buttonStyles.red}`}
                    >
                      {p.matrixCta}
                      <span className="sr-only"> — {p.name}</span>
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>

            {groups.length === 0 && (
              <tbody>
                <tr>
                  <td colSpan={colSpan} className="px-5 py-10 text-center text-sm text-[#56554F]">
                    The selected paths match on every row.{" "}
                    <button
                      type="button"
                      onClick={() => setMode("all")}
                      className={`font-semibold text-[#C8382F] underline ${focusRing}`}
                    >
                      Show all rows
                    </button>
                  </td>
                </tr>
              </tbody>
            )}

            {groups.map((g) => (
              <tbody key={g.id}>
                {g.title && (
                  <tr className="bg-[#143A4A]">
                    <th scope="colgroup" colSpan={colSpan} className="px-5 py-3">
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-xs font-bold uppercase tracking-[0.14em] text-white">{g.title}</span>
                        {g.link && (
                          <Link
                            href={g.link.href}
                            className={`inline-flex items-center gap-1 rounded text-xs font-medium text-white/75 hover:text-white ${focusRing}`}
                          >
                            {g.link.label}
                            <ArrowRight aria-hidden="true" className="h-3 w-3" />
                          </Link>
                        )}
                      </div>
                    </th>
                  </tr>
                )}

                {g.rows.map((row) => {
                  const isOpen = open.has(row.id);
                  const differs = rowDiffers(row, selected);
                  const detailId = `matrix-detail-${row.id}`;
                  return (
                    <Fragment key={row.id}>
                      <tr
                        className={`border-b border-[#ECE7DD] align-top transition-colors ${
                          highlight && differs ? "bg-[#FFF7E6]" : ""
                        }`}
                      >
                        <th scope="row" className="px-5 py-5 font-normal">
                          <span className="text-[15px] font-semibold text-[#1B1B19]">
                            {row.label}
                            {row.footnote && (
                              <a
                                href={`#footnote-${row.footnote}`}
                                aria-label={`Footnote ${row.footnote}`}
                                className={`ml-1.5 rounded text-xs font-bold text-[#D23C3C] hover:underline ${focusRing}`}
                              >
                                [{row.footnote}]
                              </a>
                            )}
                          </span>
                          <span className="mt-1 block text-[13px] text-[#7A7972]">{row.sub}</span>
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={detailId}
                            onClick={() => toggleRow(row.id)}
                            className={`mt-2 inline-flex items-center gap-1 rounded text-xs font-semibold text-[#2D5F8F] hover:text-[#143A4A] ${focusRing}`}
                          >
                            Details<span className="sr-only">: {row.label}</span>
                            <ChevronRight
                              aria-hidden="true"
                              className={`h-3.5 w-3.5 transition-transform ${isOpen ? "rotate-90" : ""}`}
                            />
                          </button>
                        </th>
                        {plans.map((p) => {
                          const [state, note] = row.cells[p.id];
                          return (
                            <td key={p.id} className="border-l border-[#ECE7DD] px-5 py-5">
                              <StatusPill state={state} />
                              <span className="mt-1.5 block text-[13px] text-[#6A6963]">{note}</span>
                            </td>
                          );
                        })}
                      </tr>
                      <tr id={detailId} hidden={!isOpen} className="border-b border-[#ECE7DD]">
                        <td colSpan={colSpan} className="px-5 py-3">
                          <div className="rounded-lg bg-[#F5F3EE] px-4 py-3">
                            <p className="text-[13px] leading-relaxed text-[#3A3935]">{row.detail}</p>
                            <dl className="mt-2 grid gap-x-6 gap-y-1 text-[13px] sm:grid-cols-2">
                              {plans.map((p) => (
                                <div key={p.id} className="flex gap-1.5">
                                  <dt className="font-semibold text-[#1B1B19]">{p.name}:</dt>
                                  <dd className="text-[#56554F]">
                                    {STATE[row.cells[p.id][0]].label} — {row.cells[p.id][1]}
                                  </dd>
                                </div>
                              ))}
                            </dl>
                          </div>
                        </td>
                      </tr>
                    </Fragment>
                  );
                })}
              </tbody>
            ))}
          </table>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-[#7A7972]">
          Where authoritative data is missing it renders as <strong className="text-[#3A3935]">Unknown / unpublished</strong>{" "}
          and is never assumed. On a registry conflict the affected fact fails closed and is flagged as a release blocker.
        </p>
      </Container>
    </section>
  );
}
