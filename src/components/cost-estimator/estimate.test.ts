import { describe, expect, it } from "vitest";
import { DEFAULT_INPUT, clampQty, computeEstimate, summarize, type EstimateInput } from "./estimate";

const input = (over: Partial<EstimateInput>): EstimateInput => ({ ...DEFAULT_INPUT, ...over });

describe("computeEstimate", () => {
  it("shows drivers but never an amount when sample rates are off", () => {
    const est = computeEstimate(input({}));
    expect(est.priced).toBe(false);
    expect(est.recurringTotal).toBeNull();
    expect(est.oneTimeTotal).toBeNull();
    expect(est.rateVersion).toBe("None wired");
    expect(est.lines.filter((l) => l.status === "priced")).toHaveLength(0);
    // Starter allows 50 endpoints / 25 identities; default 80 / 40.
    expect(est.lines.map((l) => l.detail)).toContain("30 billable (allow 50)");
    expect(est.lines.map((l) => l.detail)).toContain("15 billable (allow 25)");
  });

  it("prices only with explicit sample rates in USD", () => {
    const est = computeEstimate(input({ sampleRates: true }));
    expect(est.priced).toBe(true);
    // 400 base + 30 × 6 + 15 × 3
    expect(est.recurringTotal).toBe(625);
    expect(est.oneTimeTotal).toBe(0);
  });

  it("does not convert currency — another currency stays pending", () => {
    const est = computeEstimate(input({ sampleRates: true, currency: "EUR" }));
    expect(est.priced).toBe(false);
    expect(est.recurringTotal).toBeNull();
    expect(est.notice).toMatch(/USD only/);
  });

  it("treats the annual view as a 12× monthly projection", () => {
    const est = computeEstimate(input({ sampleRates: true, interval: "annual" }));
    expect(est.recurringTotal).toBe(625 * 12);
  });

  it("never counts a quote-only item as zero", () => {
    const est = computeEstimate(input({ sampleRates: true, addOns: ["managed-response"], services: ["onboarding", "custom-integration"] }));
    expect(est.quoteItems).toEqual(["Managed response", "Custom integration"]);
    expect(est.lines.find((l) => l.label === "Managed response")).toMatchObject({ amount: null, status: "quote-required" });
    expect(est.recurringTotal).toBe(625);
    expect(est.oneTimeTotal).toBe(1200);
  });

  it("disables numeric output for the quote-only Enterprise plan", () => {
    const est = computeEstimate(input({ sampleRates: true, plan: "enterprise" }));
    expect(est.priced).toBe(false);
    expect(est.recurringTotal).toBeNull();
    expect(est.quoteItems).toContain("Enterprise plan");
  });

  it("marks usage within the allowance as included, not billable", () => {
    const est = computeEstimate(input({ endpoints: 10, identities: 5 }));
    expect(est.lines.filter((l) => l.status === "included")).toHaveLength(2);
  });
});

describe("clampQty", () => {
  it("normalizes bad quantities", () => {
    expect(clampQty(-5)).toBe(0);
    expect(clampQty(Number.NaN)).toBe(0);
    expect(clampQty(12.9)).toBe(12);
  });
});

describe("summarize", () => {
  it("labels the summary as not a quote and omits amounts when unpriced", () => {
    const text = summarize(DEFAULT_INPUT, computeEstimate(DEFAULT_INPUT));
    expect(text).toMatch(/not a quote/);
    expect(text).not.toMatch(/\$/);
  });
});
