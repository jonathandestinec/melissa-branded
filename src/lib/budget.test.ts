import { describe, expect, it } from "vitest";
import { bestPackageFor, budgetFlag } from "./budget";
import { samplePackages } from "./sample-data";

const [starter, growth, premium] = samplePackages;

describe("budgetFlag", () => {
  it("marks a budget under the starting price as below", () => {
    expect(budgetFlag(starter.startingPrice - 1, starter, samplePackages)).toBe("below");
  });
  it("marks the exact starting price as within", () => {
    expect(budgetFlag(growth.startingPrice, growth, samplePackages)).toBe("within");
  });
  it("marks a budget that reaches the next tier as above", () => {
    expect(budgetFlag(growth.startingPrice, starter, samplePackages)).toBe("above");
  });
  it("uses 1.5x for the top tier", () => {
    expect(budgetFlag(premium.startingPrice * 1.5, premium, samplePackages)).toBe("above");
  });
});

describe("bestPackageFor", () => {
  it("returns null below the cheapest package", () => {
    expect(bestPackageFor(starter.startingPrice - 1, samplePackages)).toBeNull();
  });
  it("returns the highest tier the budget reaches", () => {
    expect(bestPackageFor(growth.startingPrice + 1, samplePackages)?.slug).toBe("growth");
  });
});
