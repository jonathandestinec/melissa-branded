import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { fallbackAdvice } from "@/features/advisor/fallback";
import { buildAdvisorPrompt } from "@/features/advisor/prompt";
import { enforceRules } from "@/features/advisor/rules";
import { getPackages } from "@/lib/packages";
import type { AdvisorReply, PackageSlug } from "@/lib/types";
import { advisorSchema } from "@/lib/validation";
import { tooManyRequests } from "./rate-limit";

/**
 * POST /api/advisor
 * Owner: workstream E (AI advisor). Contract:
 *   body: AdvisorInput      200: AdvisorReply      400: { error }
 * Reads live prices on every call. Uses OpenRouter when OPENROUTER_API_KEY is set,
 * otherwise Gemini when GEMINI_API_KEY is set. Falls back to the rule-based advisor
 * if neither is configured or the call fails.
 * Limited to 10 questions a minute per visitor (see rate-limit.ts).
 */
type AdvisorJson = { suggested?: string | null; message?: string };

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
const TIMEOUT_MS = 15_000;

/** Asks OpenRouter (an OpenAI-style chat API) for the advice as JSON. */
async function askOpenRouter(prompt: string, apiKey: string): Promise<AdvisorJson> {
  const deadline = Date.now() + TIMEOUT_MS;
  let res = await callOpenRouter(prompt, apiKey, deadline);
  // Free models are sometimes briefly overloaded (429/5xx): try once more.
  if ((res.status === 429 || res.status >= 500) && deadline - Date.now() > 3000) {
    res = await callOpenRouter(prompt, apiKey, deadline);
  }
  if (!res.ok) throw new Error(`OpenRouter ${res.status}: ${await res.text()}`);
  const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
  return parseJson(data.choices?.[0]?.message?.content ?? "");
}

function callOpenRouter(prompt: string, apiKey: string, deadline: number) {
  return fetch(OPENROUTER_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "X-Title": "Melissa Branded",
    },
    body: JSON.stringify({
      model: process.env.OPENROUTER_MODEL || "google/gemini-2.5-flash",
      messages: [{ role: "user", content: prompt }],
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

async function askGemini(prompt: string, apiKey: string): Promise<AdvisorJson> {
  const ai = new GoogleGenAI({ apiKey });
  const res = await ai.models.generateContent({
    model: process.env.GEMINI_MODEL ?? "gemini-2.5-flash",
    contents: prompt,
    config: { responseMimeType: "application/json", temperature: 0.4 },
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
    const prompt = buildAdvisorPrompt(input, packages);
    const data = openRouterKey
      ? await askOpenRouter(prompt, openRouterKey)
      : await askGemini(prompt, geminiKey!);
    if (!data.message) throw new Error("Empty advisor reply");
    const valid = packages.some((p) => p.slug === data.suggested);

    const reply: AdvisorReply = {
      suggested: valid ? (data.suggested as PackageSlug) : null,
      message: data.message,
      source: "ai",
    };
    return NextResponse.json(enforceRules(input, packages, reply));
  } catch (err) {
    console.error("[advisor] AI reply failed, using fallback", err);
    return NextResponse.json(enforceRules(input, packages, fallbackAdvice(input, packages)));
  }
}
