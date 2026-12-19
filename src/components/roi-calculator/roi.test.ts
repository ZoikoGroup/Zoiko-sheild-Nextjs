import { describe, expect, it } from "vitest";
import { ILLUSTRATIVE_INPUT, computeRoi, rampFactor, summarize, validate, type RoiInput } from "./roi";

const input = (over: Partial<RoiInput>): RoiInput => ({ ...ILLUSTRATIVE_INPUT, ...over });

describe("computeRoi — figures from the design", () => {
  it("base scenario", () => {
    const r = computeRoi(ILLUSTRATIVE_INPUT)!;
    expect(r.baselineLaborMonthly).toBe(10_000);
    expect(r.monthlyBenefit).toBe(1_600);
    expect(r.totalBenefit).toBe(19_200);
    expect(r.totalCost).toBe(14_000);
    expect(r.netValue).toBe(5_200);
    expect(r.roiPct!).toBeCloseTo(37.14, 2);
    expect(r.paybackMonth).toBe(4);
    expect(r.cumulative.slice(0, 4)).toEqual([-1_400, -800, -200, 400]);
  });

  it("low scenario never pays back", () => {
    const r = computeRoi(input({ timeSavedPct: "10", adoptionPct: "50" }))!;
    expect(r.netValue).toBe(-8_000);
    expect(r.roiPct!).toBeCloseTo(-57.1, 1);
    expect(r.paybackMonth).toBeNull();
  });

  it("high scenario", () => {
    const r = computeRoi(input({ timeSavedPct: "30", adoptionPct: "95" }))!;
    expect(r.netValue).toBe(20_200);
    expect(r.roiPct!).toBeCloseTo(144.3, 1);
    expect(r.paybackMonth).toBe(2);
  });
});

describe("computeRoi — honesty rules", () => {
  it("returns no result for a blank field instead of treating it as zero", () => {
    expect(computeRoi(input({ hourlyCost: "" }))).toBeNull();
    expect(validate(input({ hourlyCost: "" }))[0]!.key).toBe("hourlyCost");
  });

  it("rejects negatives, out-of-range percentages and non-numbers", () => {
    expect(computeRoi(input({ eventsPerMonth: "-1" }))).toBeNull();
    expect(computeRoi(input({ adoptionPct: "120" }))).toBeNull();
    expect(computeRoi(input({ hoursPerEvent: "abc" }))).toBeNull();
    expect(computeRoi(input({ rampMonths: "1.5" }))).toBeNull();
  });

  it("allows an explicit zero", () => {
    const r = computeRoi(input({ timeSavedPct: "0" }))!;
    expect(r.totalBenefit).toBe(0);
    expect(r.paybackMonth).toBeNull();
  });

  it("leaves ROI undefined when total cost is zero", () => {
    const r = computeRoi(input({ recurringCost: "0", oneTimeCost: "0", internalCost: "0" }))!;
    expect(r.roiPct).toBeNull();
  });

  it("keeps the avoided-loss scenario out of the base ROI", () => {
    const base = computeRoi(ILLUSTRATIVE_INPUT)!;
    const withRisk = computeRoi(input({ riskEnabled: true, annualLossExposure: "100000", assumedReductionPct: "10" }))!;
    expect(withRisk.avoidedLoss).toBe(10_000);
    expect(withRisk.netValue).toBe(base.netValue);
    expect(withRisk.roiPct).toBe(base.roiPct);
  });

  it("requires risk inputs only when the risk scenario is on", () => {
    expect(computeRoi(input({ riskEnabled: true }))).toBeNull();
    expect(computeRoi(input({ riskEnabled: false }))).not.toBeNull();
  });
});

describe("ramp", () => {
  it("ramps linearly to full adoption", () => {
    expect(rampFactor(1, 0)).toBe(1);
    expect(rampFactor(1, 4)).toBe(0.25);
    expect(rampFactor(6, 4)).toBe(1);
    const r = computeRoi(input({ rampMonths: "2" }))!;
    expect(r.totalBenefit).toBe(1_600 * 0.5 + 1_600 * 11);
  });
});

describe("summarize", () => {
  it("states when no result could be calculated", () => {
    expect(summarize(input({ hourlyCost: "" }), null)).toMatch(/not calculated/);
  });
});
