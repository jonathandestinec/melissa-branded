import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { fallbackAdvice } from "@/features/advisor/fallback";
import { buildAdvisorPrompt } from "@/features/advisor/prompt";
import { getPackages } from "@/lib/packages";
import type { AdvisorReply, PackageSlug } from "@/lib/types";
import { advisorSchema } from "@/lib/validation";

/**
 * POST /api/advisor
 * Owner: workstream E (AI advisor). Contract:
 *   body: AdvisorInput      200: AdvisorReply      400: { error }
 * Reads live prices on every call. Falls back to the rule-based advisor if Gemini
 * is not configured or fails.
 *
 * TODO(E): add a simple per-IP request limit (proposal: "stops abuse").
 */
export async function POST(req: Request) {
  const parsed = advisorSchema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) return NextResponse.json({ error: "Invalid input" }, { status: 400 });

  const input = parsed.data;
  const packages = await getPackages();
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) return NextResponse.json(fallbackAdvice(input, packages));

  try {
    const ai = new GoogleGenAI({ apiKey });
    const res = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL ?? "gemini-2.5-flash",
      contents: buildAdvisorPrompt(input, packages),
      config: { responseMimeType: "application/json", temperature: 0.4 },
    });
    const data = JSON.parse(res.text ?? "{}") as { suggested?: string | null; message?: string };
    const valid = packages.some((p) => p.slug === data.suggested);
    if (!data.message) throw new Error("Empty advisor reply");

    const reply: AdvisorReply = {
      suggested: valid ? (data.suggested as PackageSlug) : null,
      message: data.message,
      source: "ai",
    };
    return NextResponse.json(reply);
  } catch (err) {
    console.error("[advisor] Gemini failed, using fallback", err);
    return NextResponse.json(fallbackAdvice(input, packages));
  }
}
