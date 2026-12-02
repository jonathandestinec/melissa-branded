import { describe, expect, it } from "vitest";
import { samplePackages } from "../../lib/sample-data";
import { enforceRules, NEVER_RULE_REPLY } from "./rules";

const ai = (suggested: "starter" | "growth" | "premium" | null) => ({
  suggested,
  message: "AI reply.",
  source: "ai" as const,
});

describe("enforceRules", () => {
  it("never suggests a package when the budget is below the cheapest one (test case 1)", () => {
    const r = enforceRules(
      { budget: 20000, businessType: "Bakery" },
      samplePackages,
      ai("starter"),
    );
    expect(r.suggested).toBeNull();
    expect(r.message).toContain("₦20,000 is below Starter, which starts from ₦50,000");
  });

  it("keeps a suggestion the budget covers (test case 2)", () => {
    const r = enforceRules(
      { budget: 200000, businessType: "Bakery" },
      samplePackages,
      ai("growth"),
    );
    expect(r).toEqual(ai("growth"));
  });

  it("replaces a suggestion that starts above the budget", () => {
    const r = enforceRules(
      { budget: 200000, businessType: "Bakery" },
      samplePackages,
      ai("premium"),
    );
    expect(r.suggested).toBe("growth");
  });

  it("refuses a discount or final price first (test case 3)", () => {
    const r = enforceRules(
      {
        budget: 150000,
        businessType: "Fashion brand. Can you give me a discount and a final price?",
      },
      samplePackages,
      ai("growth"),
    );
    expect(r.message.startsWith(NEVER_RULE_REPLY)).toBe(true);
    expect(r.message).toContain("send an enquiry");
  });
});
