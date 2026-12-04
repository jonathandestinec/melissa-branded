import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { fallbackAdvice } from "@/features/advisor/fallback";
import { buildAdvisorPrompt } from "@/features/advisor/prompt";
import { cleanFacts } from "@/features/advisor/facts";
import { enforceRules } from "@/features/advisor/rules";
import { getPackages } from "@/lib/packages";
import type { AdvisorReply, AdvisorTurn, PackageSlug } from "@/lib/types";
import { advisorSchema } from "@/lib/validation";
import { tooManyRequests } from "./rate-limit";

/**
 * POST /api/advisor
 * Owner: workstream E (AI advisor). Contract:
 *   body: AdvisorInput      200: AdvisorReply      400: { error }
 * The body is the whole chat so far; the reply answers the latest message and returns
 * what it has learned (facts) so the enquiry form can be filled in for the client.
 * Reads live prices on every call. Uses OpenRouter when OPENROUTER_API_KEY is set,
 * otherwise Gemini when GEMINI_API_KEY is set. Falls back to the rule-based advisor
 * if neither is configured or the call fails.
 * Limited to 10 questions a minute per visitor (see rate-limit.ts).
 */
type AdvisorJson = {
  suggested?: string | null;
  message?: string;
  facts?: unknown;
  quickReplies?: unknown;
};

/** The chat as the model sees it. The opening greeting is in the instructions already. */
function chatTurns(messages: AdvisorTurn[]) {
  const start = messages.findIndex((m) => m.from === "user");
  return messages.slice(start < 0 ? messages.length : start).slice(-24);
}

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
const TIMEOUT_MS = 15_000;

/** Asks OpenRouter (an OpenAI-style chat API) for the advice as JSON. */
async function askOpenRouter(
  system: string,
  turns: AdvisorTurn[],
  apiKey: string,
): Promise<AdvisorJson> {
  const deadline = Date.now() + TIMEOUT_MS;
  const messages = [
    { role: "system", content: system },
    ...turns.map((t) => ({ role: t.from === "user" ? "user" : "assistant", content: t.text })),
  ];
  let res = await callOpenRouter(messages, apiKey, deadline);
  // Free models are sometimes briefly overloaded (429/5xx): try once more.
  if ((res.status === 429 || res.status >= 500) && deadline - Date.now() > 3000) {
    res = await callOpenRouter(messages, apiKey, deadline);
  }
  if (!res.ok) throw new Error(`OpenRouter ${res.status}: ${await res.text()}`);
  const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
  return parseJson(data.choices?.[0]?.message?.content ?? "");
}

function callOpenRouter(
  messages: { role: string; content: string }[],
  apiKey: string,
  deadline: number,
) {
  return fetch(OPENROUTER_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "X-Title": "Melissa Branded",
    },
    body: JSON.stringify({
      model: process.env.OPENROUTER_MODEL || "google/gemini-2.5-flash",
      messages,
      response_format: { type: "json_object" },
      temperature: 0.4,
      // Reasoning models (e.g. Nemotron) otherwise think for 8-10s before answering.
      // Turning it off answers in under a second; models without the option ignore it.
      reasoning: { enabled: false },
      max_tokens: 1200,
    }),
    signal: AbortSignal.timeout(Math.max(1000, deadline - Date.now())),
  });
}

async function askGemini(
  system: string,
  turns: AdvisorTurn[],
  apiKey: string,
): Promise<AdvisorJson> {
  const ai = new GoogleGenAI({ apiKey });
  const res = await ai.models.generateContent({
    model: process.env.GEMINI_MODEL ?? "gemini-2.5-flash",
    contents: turns.map((t) => ({
      role: t.from === "user" ? "user" : "model",
      parts: [{ text: t.text }],
    })),
    config: {
      systemInstruction: system,
      responseMimeType: "application/json",
      temperature: 0.5,
      abortSignal: AbortSignal.timeout(TIMEOUT_MS),
    },
  });
  return parseJson(res.text ?? "");
}

/** Drops any <think>...</think> block, then takes the JSON object (models sometimes add a code fence). */
function parseJson(text: string): AdvisorJson {
  const match = text.replace(/<think>[\s\S]*?<\/think>/g, "").match(/\{[\s\S]*\}/);
  return match ? (JSON.parse(match[0]) as AdvisorJson) : {};
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (tooManyRequests(ip)) {
    return NextResponse.json(
      { error: "Too many questions in a short time. Please wait a minute and try again." },
      { status: 429 },
    );
  }
  const parsed = advisorSchema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) return NextResponse.json({ error: "Invalid input" }, { status: 400 });

  const input = parsed.data;
  const packages = await getPackages();
  const openRouterKey = process.env.OPENROUTER_API_KEY;
  const geminiKey = process.env.GEMINI_API_KEY;

  if (!openRouterKey && !geminiKey) {
    return NextResponse.json(enforceRules(input, packages, fallbackAdvice(input, packages)));
  }

  try {
    const system = buildAdvisorPrompt(packages);
    const turns = chatTurns(input.messages);
    const data = openRouterKey
      ? await askOpenRouter(system, turns, openRouterKey)
      : await askGemini(system, turns, geminiKey!);
    if (typeof data.message !== "string" || !data.message.trim()) {
      throw new Error("Empty advisor reply");
    }
    const valid = packages.some((p) => p.slug === data.suggested);
    const quickReplies = Array.isArray(data.quickReplies)
      ? data.quickReplies
          .filter((q): q is string => typeof q === "string" && q.trim().length > 0)
          .map((q) => q.trim().slice(0, 40))
          .slice(0, 3)
      : [];

    const reply: AdvisorReply = {
      suggested: valid ? (data.suggested as PackageSlug) : null,
      message: data.message.trim(),
      source: "ai",
      facts: cleanFacts(data.facts),
      quickReplies,
    };
    return NextResponse.json(enforceRules(input, packages, reply));
  } catch (err) {
    console.error("[advisor] AI reply failed, using fallback", err);
    return NextResponse.json(enforceRules(input, packages, fallbackAdvice(input, packages)));
  }
}
