import { describe, expect, it } from "vitest";
import { samplePackages } from "./sample-data";
import { chatPrompt, enforceNeverRule, fallbackReply, greeting, NEVER_RULE } from "./telegram-chat";

describe("telegram chat", () => {
  it("greets with a link to the enquiry form", () => {
    expect(greeting("https://example.com")).toContain("https://example.com/enquire");
  });

  it("gives the AI today's starting prices", () => {
    const prompt = chatPrompt(samplePackages);
    expect(prompt).toContain("Starter: starts from ₦50,000");
    expect(prompt).toContain("Never give a final price");
  });

  it("refuses a discount first, whatever the AI said", () => {
    const r = enforceNeverRule("Can I get a discount?", "Growth suits you.");
    expect(r.startsWith(NEVER_RULE)).toBe(true);
    expect(enforceNeverRule("I sell cakes", "Growth suits you.")).toBe("Growth suits you.");
  });

  it("falls back to the prices and the enquiry link", () => {
    const r = fallbackReply(samplePackages, "https://example.com");
    expect(r).toContain("Starter from ₦50,000");
    expect(r).toContain("https://example.com/enquire");
  });
});
