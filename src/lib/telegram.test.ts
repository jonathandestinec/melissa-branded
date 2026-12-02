import { afterEach, describe, expect, it, vi } from "vitest";

// "server-only" throws outside a Next.js server build, so stub it for tests.
vi.mock("server-only", () => ({}));

import { samplePackages } from "./sample-data";
import { buildAlertText, MAX_MESSAGE_LENGTH, sendEnquiryAlert } from "./telegram";
import type { EnquiryInput } from "./types";

const [starter, growth, premium] = samplePackages;

const enquiry: EnquiryInput = {
  name: "Ada Obi",
  contact: "+2348012345678",
  business: "Ada's Bakery",
  packageSlug: "growth",
  budget: 160000,
  message: "I need a logo and flyers for my bakery.",
  readiness: "enquiry",
};

describe("buildAlertText", () => {
  it("leads with a red circle when the client is ready to pay", () => {
    const line1 = buildAlertText({ ...enquiry, readiness: "ready" }, growth, "within").split(
      "\n",
    )[0];
    expect(line1).toBe("🔴 READY TO PAY · Growth · budget fits");
  });

  it("leads with a green circle when the client has the budget but needs advice", () => {
    const line1 = buildAlertText({ ...enquiry, readiness: "needs_advice" }, growth, "within").split(
      "\n",
    )[0];
    expect(line1).toBe("🟢 NEEDS ADVICE, CALL SOON · Growth · budget fits");
  });

  it("leads with a yellow circle for a plain enquiry", () => {
    expect(buildAlertText(enquiry, growth, "within")).toMatch(/^🟡 Enquiry · /);
  });

  it("puts package and flag on the first line, budget on the second", () => {
    const [line1, line2] = buildAlertText(enquiry, growth, "within").split("\n");
    expect(line1).toBe("🟡 Enquiry · Growth · budget fits");
    expect(line2).toBe("Budget ₦160,000 · starts from ₦150,000");
  });

  it("clearly marks a budget below the starting price", () => {
    const text = buildAlertText({ ...enquiry, budget: 30000 }, starter, "below");
    expect(text.split("\n")[0]).toBe("🟡 Enquiry · Starter · BELOW starting price");
    expect(text).toContain("Budget ₦30,000 · starts from ₦50,000");
  });

  it("marks a budget above the range", () => {
    const text = buildAlertText({ ...enquiry, budget: 600000 }, premium, "above");
    expect(text.split("\n")[0]).toBe("🟡 Enquiry · Premium · budget above range");
  });

  it("lists name, business and contact after the budget", () => {
    const text = buildAlertText(enquiry, growth, "within");
    expect(text).toContain("Name: Ada Obi\nBusiness: Ada's Bakery\nContact: +2348012345678");
  });

  it("says when no business was given", () => {
    const text = buildAlertText({ ...enquiry, business: "  " }, growth, "within");
    expect(text).toContain("Business: not given");
  });

  it("leaves out the message block when there is no message", () => {
    const text = buildAlertText({ ...enquiry, message: "" }, growth, "within");
    expect(text.endsWith("Contact: +2348012345678")).toBe(true);
  });

  it("cuts a long message to the limit", () => {
    const text = buildAlertText({ ...enquiry, message: "a".repeat(1000) }, growth, "within");
    const message = text.split("\n").at(-1)!;
    expect(message.length).toBe(MAX_MESSAGE_LENGTH);
    expect(message.endsWith("…")).toBe(true);
  });

  it("keeps a message at the limit as it is", () => {
    const exact = "b".repeat(MAX_MESSAGE_LENGTH);
    const text = buildAlertText({ ...enquiry, message: exact }, growth, "within");
    expect(text.split("\n").at(-1)).toBe(exact);
  });
});

describe("sendEnquiryAlert", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("logs instead of sending when the bot is not set up", async () => {
    vi.stubEnv("TELEGRAM_BOT_TOKEN", "");
    vi.stubEnv("TELEGRAM_CHAT_ID", "");
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    vi.spyOn(console, "info").mockImplementation(() => {});

    expect(await sendEnquiryAlert(enquiry, growth, "within")).toBe(false);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("sends plain text with a timeout", async () => {
    vi.stubEnv("TELEGRAM_BOT_TOKEN", "test-token");
    vi.stubEnv("TELEGRAM_CHAT_ID", "123");
    const fetchSpy = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchSpy);

    expect(await sendEnquiryAlert(enquiry, growth, "within")).toBe(true);
    const [, init] = fetchSpy.mock.calls[0];
    const body = JSON.parse(init.body);
    expect(body.chat_id).toBe("123");
    expect(body.parse_mode).toBeUndefined();
    expect(init.signal).toBeInstanceOf(AbortSignal);
  });

  it("never throws when Telegram fails or times out", async () => {
    vi.stubEnv("TELEGRAM_BOT_TOKEN", "test-token");
    vi.stubEnv("TELEGRAM_CHAT_ID", "123");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(new DOMException("timed out", "TimeoutError")),
    );
    vi.spyOn(console, "error").mockImplementation(() => {});

    expect(await sendEnquiryAlert(enquiry, growth, "within")).toBe(false);
  });

  it("returns false when Telegram rejects the message", async () => {
    vi.stubEnv("TELEGRAM_BOT_TOKEN", "test-token");
    vi.stubEnv("TELEGRAM_CHAT_ID", "123");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("bad chat", { status: 400 })));
    vi.spyOn(console, "error").mockImplementation(() => {});

    expect(await sendEnquiryAlert(enquiry, growth, "within")).toBe(false);
  });
});
