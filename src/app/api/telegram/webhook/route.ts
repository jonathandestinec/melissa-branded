import { NextResponse } from "next/server";
import { tooManyRequests } from "@/app/api/advisor/rate-limit";
import { getPackages } from "@/lib/packages";
import { site } from "@/lib/site";
import { chatPrompt, enforceNeverRule, fallbackReply, greeting } from "@/lib/telegram-chat";

/**
 * POST /api/telegram/webhook
 * Telegram sends every message a client writes to the bot here, and the bot answers
 * like the website's advisor. Set up once (see DEMO.md, "Telegram bot"):
 *   TELEGRAM_WEBHOOK_SECRET in Vercel, then setWebhook with the same secret_token.
 * Requests without that secret are refused, so nobody else can make the bot talk.
 */
export async function POST(req: Request) {
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET;
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!secret || !token) return NextResponse.json({ ok: false }, { status: 503 });
  if (req.headers.get("x-telegram-bot-api-secret-token") !== secret) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const update = (await req.json().catch(() => ({}))) as {
    message?: { chat?: { id?: number }; text?: string };
  };
  const chatId = update.message?.chat?.id;
  const text = update.message?.text?.trim();
  // Always 200 to Telegram, or it retries the same update again and again.
  if (!chatId || !text) return NextResponse.json({ ok: true });

  // The owner's own chat gets enquiry alerts, not a sales conversation.
  if (String(chatId) === process.env.TELEGRAM_CHAT_ID) return NextResponse.json({ ok: true });

  let reply: string;
  if (text.startsWith("/start")) {
    reply = greeting(site.url);
  } else if (tooManyRequests(`tg:${chatId}`)) {
    reply = "That's a lot of questions at once. Please wait a minute and ask again.";
  } else {
    const packages = await getPackages().catch(() => []);
    reply = enforceNeverRule(
      text,
      (await askAi(chatPrompt(packages), text)) ?? fallbackReply(packages, site.url),
    );
  }

  await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text: reply, disable_web_page_preview: true }),
    signal: AbortSignal.timeout(5000),
  }).catch((err) => console.error("[telegram-chat] send failed", err));

  return NextResponse.json({ ok: true });
}

/** One question to OpenRouter; null when it isn't set up or doesn't answer in time. */
async function askAi(system: string, question: string): Promise<string | null> {
  const key = process.env.OPENROUTER_API_KEY;
  if (!key) return null;
  try {
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        "X-Title": "Melissa Branded",
      },
      body: JSON.stringify({
        model: process.env.OPENROUTER_MODEL || "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: system },
          { role: "user", content: question.slice(0, 1000) },
        ],
        temperature: 0.4,
        reasoning: { enabled: false },
        max_tokens: 600,
      }),
      signal: AbortSignal.timeout(15_000),
    });
    if (!res.ok) throw new Error(`OpenRouter ${res.status}`);
    const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    const text = data.choices?.[0]?.message?.content
      ?.replace(/<think>[\s\S]*?<\/think>/g, "")
      .trim();
    return text || null;
  } catch (err) {
    console.error("[telegram-chat] AI failed, using fallback", err);
    return null;
  }
}
