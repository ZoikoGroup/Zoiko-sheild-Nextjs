import { describe, expect, it } from "vitest";
import { ILLUSTRATIVE_INPUT, computeTco, formatSigned, summarize, validate, type TcoInput } from "./tco";

const input = (over: Partial<TcoInput>): TcoInput => ({ ...ILLUSTRATIVE_INPUT, ...over });

describe("computeTco — figures from the design", () => {
  it("base 3-year model", () => {
    const r = computeTco(ILLUSTRATIVE_INPUT)!;
    expect(r.oneTimeTotal).toBe(17_000);
    expect(r.recurringTotal).toBe(171_000);
    expect(r.nominal).toBe(188_000);
    expect(Math.round(r.avgAnnual)).toBe(62_667);
    expect(r.years.map((y) => y.total)).toEqual([74_000, 57_000, 57_000]);
    expect(r.unknown).toEqual([]);
    expect(r.presentValue).toBeNull();
    expect(r.baseline).toBeNull();
  });

  it("low / high recurring adjustments", () => {
    const low = computeTco(ILLUSTRATIVE_INPUT, -15)!;
    const high = computeTco(ILLUSTRATIVE_INPUT, 15)!;
    expect(low.nominal).toBeCloseTo(162_350, 6);
    expect(Math.round(low.avgAnnual)).toBe(54_117);
    expect(high.nominal).toBeCloseTo(213_650, 6);
    expect(Math.round(high.avgAnnual)).toBe(71_217);
    expect(formatSigned(low.nominal - 188_000, "USD")).toBe("−$25,650");
    expect(formatSigned(high.nominal - 188_000, "USD")).toBe("+$25,650");
  });
});

describe("honesty rules", () => {
  it("blank cost lines are unknown, not zero, and flag the total as partial", () => {
    const r = computeTco(input({ usage: "", training: " " }))!;
    expect(r.unknown).toEqual(["usage", "training"]);
    expect(r.nominal).toBe(186_000);
  });

  it("no result when every cost line is unknown", () => {
    const blank = Object.fromEntries(
      ["subscription", "usage", "staffing", "support", "upkeep", "implementation", "migration", "training", "integrationSetup"].map((k) => [k, ""]),
    );
    expect(computeTco(input(blank))).toBeNull();
  });

  it("invalid values produce no result", () => {
    expect(computeTco(input({ staffing: "-1" }))).toBeNull();
    expect(computeTco(input({ staffing: "abc" }))).toBeNull();
    expect(validate(input({ taxMode: "Enter a rate", taxRatePct: "" }))[0]?.key).toBe("taxRatePct");
    expect(validate(input({ escalationEnabled: true, escalationPct: "150" }))[0]?.key).toBe("escalationPct");
  });

  it("present value is separate and nominal is unchanged", () => {
    const r = computeTco(input({ pvEnabled: true, discountPct: "10" }))!;
    expect(r.nominal).toBe(188_000);
    expect(r.presentValue!).toBeCloseTo(74_000 / 1.1 + 57_000 / 1.21 + 57_000 / 1.331, 6);
  });

  it("escalation compounds recurring only; tax applies to recurring", () => {
    const r = computeTco(input({ escalationEnabled: true, escalationPct: "10" }))!;
    expect(r.years.map((y) => Math.round(y.recurring))).toEqual([57_000, 62_700, 68_970]);
    expect(r.years[0]!.oneTime).toBe(17_000);
    const t = computeTco(input({ taxMode: "Enter a rate", taxRatePct: "10" }))!;
    expect(t.recurringTotal).toBeCloseTo(188_100, 6);
    expect(t.oneTimeTotal).toBe(17_000);
  });

  it("baseline delta is descriptive; % only when baseline > 0", () => {
    const r = computeTco(input({ baselineEnabled: true, baselineAnnual: "70000" }))!;
    expect(r.baseline!.nominal).toBe(210_000);
    expect(r.baseline!.delta).toBe(22_000);
    expect(r.baseline!.deltaPct!).toBeCloseTo(10.476, 2);
    const z = computeTco(input({ baselineEnabled: true, baselineAnnual: "0" }))!;
    expect(z.baseline!.deltaPct).toBeNull();
  });

  it("summary lists unknown lines and never calls a difference a saving", () => {
    const s = summarize(input({ usage: "" }), computeTco(input({ usage: "" })));
    expect(s).toContain("Unknown (excluded, not zero): Usage");
    expect(s).toContain("(partial)");
    const b = summarize(input({ baselineEnabled: true, baselineAnnual: "70000" }), computeTco(input({ baselineEnabled: true, baselineAnnual: "70000" })));
    expect(b).toContain("not a saving");
  });
});
