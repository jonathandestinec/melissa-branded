import { describe, expect, it } from "vitest";
import { tooManyRequests } from "./rate-limit";

describe("tooManyRequests", () => {
  it("allows 10 questions a minute, then blocks until the minute has passed", () => {
    const start = 1_000_000;
    for (let i = 0; i < 10; i++) expect(tooManyRequests("1.2.3.4", start + i)).toBe(false);
    expect(tooManyRequests("1.2.3.4", start + 20)).toBe(true);
    expect(tooManyRequests("5.6.7.8", start + 20)).toBe(false);
    expect(tooManyRequests("1.2.3.4", start + 61_000)).toBe(false);
  });
});
