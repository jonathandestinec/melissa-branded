"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ease } from "@/components/motion";
import { formatNaira } from "@/lib/format";
import { readinessOptions } from "@/features/enquiry/readiness";
import type { AdvisorInput, AdvisorReply, Package, PackageSlug, Readiness } from "@/lib/types";

type Msg =
  | { from: "bot" | "user"; text: string }
  | { from: "bot"; text: string; reply: AdvisorReply }
  /** Final step: a button to the enquiry form with the package and readiness filled in. */
  | { from: "bot"; text: string; choose: { slug: PackageSlug; ready: Readiness } };

type Step = "business" | "size" | "budget" | "thinking" | "readiness" | "done";
type Size = NonNullable<AdvisorInput["businessSize"]>;

const SIZES: { value: Size; label: string }[] = [
  { value: "solo", label: "Just me" },
  { value: "small", label: "Small team" },
  { value: "growing", label: "Growing fast" },
  { value: "established", label: "Established" },
];

const AFTER_READINESS: Record<Readiness, string> = {
  ready: "Great! Send Melissa your details and she'll get you started.",
  needs_advice:
    "No problem. Send your details and Melissa will contact you soon to help you choose.",
  enquiry: "Sure. Send your details whenever you like, and Melissa will reply.",
};

const GREETING = "Hi! I can help you pick the right package. What does your business do?";
const EXAMPLES = ["Bakery", "Fashion brand", "Hair salon", "Restaurant"];
const TEASER_KEY = "advisor-teaser-seen";

/**
 * Owner: Destine (workstream E). The package advisor as a chat bubble.
 * Three questions (business, size, budget), then the advisor's answer, then how ready
 * they are, and a button to that package's enquiry form. Phones get a bottom sheet; desktop a panel above the button.
 */
export function AdvisorChat({ packages }: { packages: Package[] }) {
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [step, setStep] = useState<Step>("business");
  const [messages, setMessages] = useState<Msg[]>([{ from: "bot", text: GREETING }]);
  const [business, setBusiness] = useState("");
  const [size, setSize] = useState<Size | undefined>(undefined);
  const [suggested, setSuggested] = useState<PackageSlug | null>(null);
  const [draft, setDraft] = useState("");
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);

  // A one-time hint so people know what the bubble is for.
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(TEASER_KEY) === "1";
    } catch {}
    if (seen) return;
    const t = setTimeout(() => setTeaser(true), 2500);
    return () => clearTimeout(t);
  }, []);

  function hideTeaser() {
    setTeaser(false);
    try {
      sessionStorage.setItem(TEASER_KEY, "1");
    } catch {}
  }

  // Keep the newest message in view, and the cursor in the box.
  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" });
    if (open && step !== "thinking" && step !== "done") input.current?.focus();
  }, [messages, open, step]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function openChat() {
    hideTeaser();
    setOpen(true);
  }

  function close() {
    setOpen(false);
  }

  // After closing, put keyboard focus back on the button that opened the chat.
  const wasOpen = useRef(false);
  useEffect(() => {
    if (wasOpen.current && !open) launcher.current?.focus();
    wasOpen.current = open;
  }, [open]);

  function restart() {
    setMessages([{ from: "bot", text: GREETING }]);
    setBusiness("");
    setSize(undefined);
    setSuggested(null);
    setDraft("");
    setStep("business");
  }

  /** Keep the business, ask for a new budget. */
  function chooseSize(choice: (typeof SIZES)[number]) {
    setSize(choice.value);
    setMessages((m) => [
      ...m,
      { from: "user", text: choice.label },
      { from: "bot", text: "Thanks. Roughly how much do you want to spend? (in naira)" },
    ]);
    setStep("budget");
  }

  function retryBudget() {
    setMessages((m) => [
      ...m,
      { from: "bot", text: "Sure. What budget should I try instead? (in naira)" },
    ]);
    setStep("budget");
  }

  async function send(text: string) {
    const value = text.trim();
    if (!value) return;
    setDraft("");

    if (step === "business") {
      setBusiness(value);
      setMessages((m) => [
        ...m,
        { from: "user", text: value },
        { from: "bot", text: "Nice. How big is your business?" },
      ]);
      setStep("size");
      return;
    }

    if (step === "budget") {
      const budget = Number(value.replace(/\D/g, ""));
      if (!budget) {
        setMessages((m) => [
          ...m,
          { from: "user", text: value },
          { from: "bot", text: "Please type the amount as a number, like 150,000." },
        ]);
        return;
      }
      setMessages((m) => [...m, { from: "user", text: formatNaira(budget) }]);
      setStep("thinking");
      try {
        const res = await fetch("/api/advisor", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ budget, businessType: business, businessSize: size }),
        });
        if (!res.ok) throw new Error(String(res.status));
        const reply = (await res.json()) as AdvisorReply;
        setMessages((m) => [...m, { from: "bot", text: reply.message, reply }]);
        if (reply.suggested && packages.some((p) => p.slug === reply.suggested)) {
          // Ask how ready they are, so Melissa knows who to call first.
          setSuggested(reply.suggested);
          setMessages((m) => [
            ...m,
            { from: "bot", text: "So I can tell Melissa: which of these fits you best?" },
          ]);
          setStep("readiness");
          return;
        }
      } catch {
        setMessages((m) => [
          ...m,
          {
            from: "bot",
            text: "Sorry, I couldn't answer just now. You can still send Melissa an enquiry, or ask me again.",
          },
        ]);
      }
      setStep("done");
    }
  }

  function chooseReadiness(ready: Readiness) {
    if (!suggested) return;
    const label = readinessOptions.find((o) => o.value === ready)?.label ?? ready;
    setMessages((m) => [
      ...m,
      { from: "user", text: label },
      { from: "bot", text: AFTER_READINESS[ready], choose: { slug: suggested, ready } },
    ]);
    setStep("done");
  }

  const budgetStep = step === "budget";
  const locked = step === "size" || step === "thinking" || step === "readiness" || step === "done";

  return (
    <div
      className="fixed z-50 flex flex-col items-end gap-3"
      style={{
        right: "max(16px, env(safe-area-inset-right, 0px))",
        bottom: "calc(16px + env(safe-area-inset-bottom, 0px))",
      }}
    >
      {/* Phones: dim the page behind the sheet; tapping it closes the chat. */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="backdrop"
            aria-hidden="true"
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[rgb(22_33_58/0.35)] sm:hidden"
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            role="dialog"
            aria-label="Package advisor chat"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98, transition: { duration: 0.2 } }}
            transition={{ duration: 0.4, ease }}
            className="shadow-card fixed inset-x-0 bottom-0 flex h-[85dvh] origin-bottom-right flex-col overflow-hidden rounded-t-[28px] bg-white sm:static sm:h-[560px] sm:max-h-[calc(100dvh-120px)] sm:w-[380px] sm:rounded-[28px]"
          >
            <header className="bg-navy flex items-center gap-3 px-5 py-4 text-white">
              <span
                aria-hidden="true"
                className="bg-orange flex size-9 flex-none items-center justify-center rounded-full"
              >
                <ChatIcon />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold">Package advisor</p>
                <p className="text-sm text-[#c3cad8]">AI help to find the right package</p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close chat"
                className="flex size-10 items-center justify-center rounded-full transition-colors hover:bg-white/10"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </button>
            </header>

            <div
              ref={list}
              className="bg-mist flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-4 py-5"
              aria-live="polite"
            >
              {messages.map((m, i) => (
                <Bubble key={i} msg={m} packages={packages} onRetry={retryBudget} />
              ))}
              {step === "business" && messages.length === 1 && (
                <div className="flex flex-wrap gap-2 pl-1">
                  {EXAMPLES.map((ex) => (
                    <button
                      key={ex}
                      type="button"
                      onClick={() => send(ex)}
                      className="rounded-pill border-line text-navy hover:border-navy border bg-white px-3.5 py-2 text-sm transition-colors"
                    >
                      {ex}
                    </button>
                  ))}
                </div>
              )}
              {step === "size" && (
                <div className="flex flex-wrap gap-2 pl-1">
                  {SIZES.map((o) => (
                    <button
                      key={o.value}
                      type="button"
                      onClick={() => chooseSize(o)}
                      className="rounded-pill border-line text-navy hover:border-navy border bg-white px-3.5 py-2 text-sm transition-colors"
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              )}
              {step === "readiness" && (
                <div className="flex flex-col gap-2">
                  {readinessOptions.map((o) => (
                    <button
                      key={o.value}
                      type="button"
                      onClick={() => chooseReadiness(o.value)}
                      className="border-line hover:border-navy rounded-2xl border bg-white px-4 py-3 text-left transition-colors"
                    >
                      <span className="text-navy block text-[15px] font-medium">{o.label}</span>
                      <span className="text-muted block text-sm leading-snug">{o.detail}</span>
                    </button>
                  ))}
                </div>
              )}
              {step === "thinking" && (
                <div className="flex gap-1.5 self-start rounded-[18px] rounded-bl-md bg-white px-4 py-3.5">
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      className="bg-muted size-2 animate-bounce rounded-full motion-reduce:animate-none"
                      style={{ animationDelay: `${d * 150}ms` }}
                    />
                  ))}
                  <span className="sr-only">Thinking…</span>
                </div>
              )}
              {step === "done" && (
                <button
                  type="button"
                  onClick={restart}
                  className="text-navy self-start text-sm font-medium underline underline-offset-4"
                >
                  Ask about another business
                </button>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(draft);
              }}
              className="border-line flex items-center gap-2 border-t bg-white p-3"
              style={{ paddingBottom: "max(12px, env(safe-area-inset-bottom, 0px))" }}
            >
              <label htmlFor="advisor-chat-input" className="sr-only">
                {budgetStep ? "Your budget in naira" : "What does your business do?"}
              </label>
              <input
                id="advisor-chat-input"
                ref={input}
                value={
                  budgetStep && draft
                    ? Number(draft.replace(/\D/g, "")).toLocaleString("en-NG")
                    : draft
                }
                onChange={(e) =>
                  setDraft(budgetStep ? e.target.value.replace(/\D/g, "") : e.target.value)
                }
                inputMode={budgetStep ? "numeric" : "text"}
                maxLength={80}
                disabled={locked}
                placeholder={
                  locked ? "Tap a button above" : budgetStep ? "e.g. 150,000" : "e.g. I sell cakes"
                }
                className="border-line text-ink placeholder:text-muted focus:border-blue focus:ring-blue/15 h-12 min-w-0 flex-1 rounded-full border bg-white px-4 text-base focus:ring-4 focus:outline-none disabled:opacity-60"
              />
              <button
                type="submit"
                aria-label="Send"
                disabled={!draft.trim() || locked}
                className="bg-navy flex size-12 flex-none items-center justify-center rounded-full text-white transition-opacity disabled:opacity-40"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M4 12h15M13 6l6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {teaser && !open && (
          <motion.div
            key="teaser"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8, transition: { duration: 0.2 } }}
            transition={{ duration: 0.5, ease }}
            className="shadow-card text-navy relative flex max-w-[260px] items-start gap-2 rounded-2xl rounded-br-md bg-white py-3 pr-2 pl-4 text-[15px]"
          >
            <button type="button" onClick={openChat} className="text-left">
              Not sure which package fits? <span className="font-semibold">Ask our AI.</span>
            </button>
            <button
              type="button"
              onClick={hideTeaser}
              aria-label="Hide hint"
              className="text-muted hover:text-navy flex size-7 flex-none items-center justify-center rounded-full"
            >
              <svg width="10" height="10" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        ref={launcher}
        type="button"
        onClick={open ? close : openChat}
        aria-expanded={open}
        aria-haspopup="dialog"
        className={`bg-navy rounded-pill flex min-h-14 items-center gap-2.5 py-2 pr-5 pl-2 text-[15px] font-semibold text-white shadow-[0_12px_32px_rgb(22_33_58/0.3)] transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:transform-none ${open ? "max-sm:hidden" : ""}`}
      >
        <span className="bg-orange flex size-10 items-center justify-center rounded-full">
          <ChatIcon />
        </span>
        Ask AI
      </button>
    </div>
  );
}

function Bubble({
  msg,
  packages,
  onRetry,
}: {
  msg: Msg;
  packages: Package[];
  onRetry: () => void;
}) {
  if (msg.from === "user") {
    return (
      <p className="bg-navy max-w-[85%] self-end rounded-[18px] rounded-br-md px-4 py-2.5 text-[15px] text-white">
        {msg.text}
      </p>
    );
  }
  const reply = "reply" in msg ? msg.reply : null;
  const choose = "choose" in msg ? msg.choose : null;
  const pkg = packages.find((p) => p.slug === choose?.slug);
  return (
    <div className="flex max-w-[88%] flex-col gap-2.5 self-start">
      <p className="text-ink rounded-[18px] rounded-bl-md bg-white px-4 py-2.5 text-[15px] leading-relaxed">
        {msg.text}
      </p>
      {choose && pkg && (
        <Link
          href={`/enquire?package=${pkg.slug}&ready=${choose.ready}`}
          className="bg-orange hover:bg-orange-dark rounded-pill flex min-h-11 items-center justify-center gap-1.5 self-start px-5 text-[15px] font-semibold text-white transition-colors"
        >
          Choose {pkg.name}
          <span className="font-normal opacity-90">· from {formatNaira(pkg.startingPrice)}</span>
        </Link>
      )}
      {reply && !reply.suggested && (
        <div className="flex flex-wrap gap-2">
          <Link
            href="/#packages"
            className="bg-navy rounded-pill flex min-h-11 items-center px-5 text-[15px] font-semibold text-white"
          >
            See the packages
          </Link>
          <button
            type="button"
            onClick={onRetry}
            className="bg-stock text-navy rounded-pill min-h-11 px-5 text-[15px] font-medium"
          >
            Try another budget
          </button>
        </div>
      )}
    </div>
  );
}

function ChatIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4A1.5 1.5 0 0 1 4 14.5z"
        stroke="white"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M8.5 9.5h7M8.5 12.5h4" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
