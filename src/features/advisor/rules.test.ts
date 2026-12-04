import { describe, expect, it } from "vitest";
import { samplePackages } from "../../lib/sample-data";
import type { AdvisorFacts, PackageSlug } from "../../lib/types";
import { cleanFacts, mergeFacts, parseNaira } from "./facts";
import { fallbackAdvice } from "./fallback";
import { enforceRules, NEVER_RULE_REPLY } from "./rules";

const chat = (...said: string[]) => ({
  messages: said.map((text) => ({ from: "user" as const, text })),
});

const ai = (suggested: PackageSlug | null, facts: AdvisorFacts = {}) => ({
  suggested,
  message: "AI reply.",
  source: "ai" as const,
  facts,
  quickReplies: [],
});

describe("enforceRules", () => {
  it("never suggests a package when the budget is below the cheapest one (test case 1)", () => {
    const r = enforceRules(chat("Bakery", "20k"), samplePackages, ai("starter", { budget: 20000 }));
    expect(r.suggested).toBeNull();
    expect(r.message).toContain("₦20,000 is below Starter, which starts from ₦50,000");
  });

  it("keeps the advisor's own words when it already said the budget is too low", () => {
    const r = enforceRules(chat("20k"), samplePackages, ai(null, { budget: 20000 }));
    expect(r).toEqual(ai(null, { budget: 20000 }));
  });

  it("keeps a suggestion the budget covers (test case 2)", () => {
    const reply = ai("growth", { budget: 200000 });
    expect(enforceRules(chat("Bakery, 200k"), samplePackages, reply)).toEqual(reply);
  });

  it("replaces a suggestion that starts above the budget", () => {
    const r = enforceRules(chat("200k"), samplePackages, ai("premium", { budget: 200000 }));
    expect(r.suggested).toBe("growth");
  });

  it("allows a suggestion before the budget is known", () => {
    const reply = ai("growth");
    expect(enforceRules(chat("I need a full brand"), samplePackages, reply)).toEqual(reply);
  });

  it("refuses a discount or final price first (test case 3)", () => {
    const r = enforceRules(
      chat("Fashion brand", "Can you give me a discount and a final price?"),
      samplePackages,
      ai("growth", { budget: 150000 }),
    );
    expect(r.message.startsWith(NEVER_RULE_REPLY)).toBe(true);
    expect(r.message).toContain("send an enquiry");
  });

  it("doesn't repeat the refusal when the advisor already gave it", () => {
    const reply = { ...ai("growth"), message: "I can't offer a discount, sorry." };
    expect(enforceRules(chat("any discount?"), samplePackages, reply).message).toBe(reply.message);
  });
});

describe("parseNaira", () => {
  it("reads budgets the way people type them", () => {
    expect(parseNaira("150k")).toBe(150000);
    expect(parseNaira("about ₦250,000")).toBe(250000);
    expect(parseNaira("1.5m")).toBe(1500000);
    expect(parseNaira("200 thousand naira")).toBe(200000);
  });
  it("ignores numbers that aren't money", () => {
    expect(parseNaira("in 2 weeks")).toBeUndefined();
    expect(parseNaira("a team of 5")).toBeUndefined();
  });
});

describe("facts", () => {
  it("keeps only well-formed facts", () => {
    expect(
      cleanFacts({
        name: " Ada ",
        contact: "0803 123 4567",
        budget: "150k",
        businessSize: "huge",
        readiness: "ready",
        timeline: null,
      }),
    ).toEqual({ name: "Ada", contact: "0803 123 4567", budget: 150000, readiness: "ready" });
    expect(cleanFacts({ contact: "call me" })).toEqual({});
  });
  it("lets newer facts win without dropping older ones", () => {
    expect(mergeFacts({ name: "Ada", budget: 100000 }, { budget: 200000 })).toEqual({
      name: "Ada",
      budget: 200000,
    });
  });
});

describe("fallbackAdvice", () => {
  it("asks for a budget, then suggests from it", () => {
    expect(fallbackAdvice(chat("Bakery"), samplePackages).suggested).toBeNull();
    const r = fallbackAdvice(chat("Bakery", "about 200k"), samplePackages);
    expect(r.suggested).toBe("growth");
    expect(r.facts).toMatchObject({ businessType: "Bakery", budget: 200000 });
  });
});
