"use client";

import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import { MATRIX, type Cell, type MatrixGroup, type PlanId, PLANS } from "./data";

export interface BuyerContext {
  region: string;
  currency: string;
  buyer: string;
  existing: string;
  operating: string;
}

export const MIN_SELECTED = 2;
export const MAX_SELECTED = 4;

interface ComparePlansState {
  context: BuyerContext;
  setContextField: (field: keyof BuyerContext, value: string) => void;
  selected: PlanId[];
  togglePlan: (id: PlanId) => void;
  ensureSelected: (id: PlanId) => void;
  /** Matrix with context-dependent facts resolved. */
  matrix: MatrixGroup[];
  /** Non-sensitive context carried forward to pricing tools, e.g. "plans=starter,growth&region=us". */
  carryQuery: string;
}

const Ctx = createContext<ComparePlansState | null>(null);

const DEFAULT_CONTEXT: BuyerContext = {
  region: "us",
  currency: "usd",
  buyer: "enterprise",
  existing: "no",
  operating: "not-sure",
};

/** Keep the selection in registry order so matrix columns are stable. */
const order = (ids: PlanId[]) => PLANS.map((p) => p.id).filter((id) => ids.includes(id));

/**
 * Context only ever moves a fact toward qualification — it never silently upgrades a cell.
 */
function resolveMatrix(context: BuyerContext): MatrixGroup[] {
  const overrides: Partial<Record<string, Partial<Record<PlanId, Cell>>>> = {};

  if (context.region !== "us") {
    overrides["commercial-availability"] = { starter: ["depends", "Confirm for market"] };
    overrides["self-service"] = { starter: ["depends", "Confirm for market"] };
    overrides["price-basis"] = { starter: ["depends", "Per unit · market pricing"] };
  }
  if (context.buyer === "government") {
    overrides["regions"] = {
      starter: ["depends", "Qualification required"],
      growth: ["depends", "Qualification required"],
      enterprise: ["depends", "Qualification required"],
      managed: ["depends", "Qualification required"],
    };
  }

  return MATRIX.map((g) => ({
    ...g,
    rows: g.rows.map((r) => (overrides[r.id] ? { ...r, cells: { ...r.cells, ...overrides[r.id] } } : r)),
  }));
}

export function ComparePlansProvider({ children }: { children: React.ReactNode }) {
  const [context, setContext] = useState<BuyerContext>(DEFAULT_CONTEXT);
  const [selected, setSelected] = useState<PlanId[]>(["starter", "growth", "enterprise"]);

  const setContextField = useCallback((field: keyof BuyerContext, value: string) => {
    setContext((c) => ({ ...c, [field]: value }));
  }, []);

  const togglePlan = useCallback((id: PlanId) => {
    setSelected((s) => {
      if (s.includes(id)) return s.length <= MIN_SELECTED ? s : s.filter((x) => x !== id);
      return s.length >= MAX_SELECTED ? s : order([...s, id]);
    });
  }, []);

  const ensureSelected = useCallback((id: PlanId) => {
    setSelected((s) => (s.includes(id) || s.length >= MAX_SELECTED ? s : order([...s, id])));
  }, []);

  const matrix = useMemo(() => resolveMatrix(context), [context]);

  const carryQuery = useMemo(() => {
    const p = new URLSearchParams({
      plans: selected.join(","),
      region: context.region,
      currency: context.currency,
      buyer: context.buyer,
      operating: context.operating,
    });
    return p.toString();
  }, [selected, context]);

  const value = useMemo(
    () => ({ context, setContextField, selected, togglePlan, ensureSelected, matrix, carryQuery }),
    [context, setContextField, selected, togglePlan, ensureSelected, matrix, carryQuery],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useComparePlans() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useComparePlans must be used inside <ComparePlansProvider>");
  return v;
}

/** Scroll to a section id, respecting reduced-motion preferences. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  el.focus({ preventScroll: true });
}
