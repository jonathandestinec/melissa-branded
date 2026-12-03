"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ease } from "@/components/motion";
import { Portal } from "@/components/site/portal";
import { formatNaira } from "@/lib/format";
import { readinessOptions } from "@/features/enquiry/readiness";
import { OPEN_ADVISOR } from "./open-advisor";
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

const GREETING =
  "Hi, I\u2019m Melissa\u2019s package advisor. What does your business do, and what do you need first?";
const EXAMPLES = ["Bakery", "Fashion brand", "Hair salon", "Restaurant"];
const TEASER_KEY = "advisor-teaser-seen";

/** How far along the conversation is, from 0 (just opened) to 4 (ready to send). */
const STAGE: Record<Step, number> = {
  business: 0,
  size: 1,
  budget: 2,
  thinking: 2,
  readiness: 3,
  done: 4,
};

/** The lake grows warmer, clearer and brighter as the conversation moves toward a choice. */
const GRADES = [
  { filter: "hue-rotate(185deg) saturate(.45) brightness(.42) blur(7px)", scale: 1.12 },
  { filter: "hue-rotate(150deg) saturate(.55) brightness(.52) blur(5px)", scale: 1.09 },
  { filter: "hue-rotate(95deg) saturate(.7) brightness(.62) blur(3px)", scale: 1.06 },
  { filter: "hue-rotate(35deg) saturate(.9) brightness(.74) blur(1.2px)", scale: 1.03 },
  { filter: "hue-rotate(0deg) saturate(1.1) brightness(.88) blur(0px)", scale: 1 },
];
const STEP_LABELS = ["Need", "Budget", "Package", "Send"];

/**
 * Owner: Destine (workstream E). The package advisor, full screen over a calm lake.
 * Three questions (business, size, budget), then the advisor's answer, then how ready
 * they are, and a button to that package's enquiry form. The lake behind the chat
 * warms and clears as the client gets closer to a choice. Any button can open it
 * with openAdvisor().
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
    const show = setTimeout(() => setTeaser(true), 2500);
    // It tucks itself away again, so it never sits over the page for long.
    const hide = setTimeout(() => setTeaser(false), 9500);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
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
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prev;
    };
  }, [open]);

  // Buttons elsewhere on the page (hero, header, packages) open the advisor.
  useEffect(() => {
    const onOpen = () => openChat();
    window.addEventListener(OPEN_ADVISOR, onOpen);
    return () => window.removeEventListener(OPEN_ADVISOR, onOpen);
  });

  // Other pages link here with #advisor, so it opens on arrival.
  useEffect(() => {
    if (window.location.hash !== "#advisor") return;
    history.replaceState(null, "", window.location.pathname + window.location.search);
    setOpen(true);
  }, []);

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
  const stage = STAGE[step];
  const grade = GRADES[stage];

  const chip =
    "rounded-full bg-white/16 px-4 py-2.5 text-[15px] text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/.22)] backdrop-blur-[14px] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-white/30";

  return (
    <>
      <div
        className="fixed z-40 flex flex-col items-end gap-3"
        style={{
          right: "max(16px, env(safe-area-inset-right, 0px))",
          bottom: "calc(16px + env(safe-area-inset-bottom, 0px))",
        }}
      >
        <AnimatePresence>
          {teaser && !open && (
            <motion.div
              key="teaser"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8, transition: { duration: 0.2 } }}
              transition={{ duration: 0.5, ease }}
              className="relative flex max-w-[260px] items-start gap-2 rounded-2xl rounded-br-md bg-white py-3 pr-2 pl-4 text-[15px] text-[#111] shadow-[0_20px_50px_rgb(0_0_0/.4)]"
            >
              <button type="button" onClick={openChat} className="text-left">
                Not sure which package fits? <span className="font-semibold">Ask the advisor.</span>
              </button>
              <button
                type="button"
                onClick={hideTeaser}
                aria-label="Hide hint"
                className="flex size-7 flex-none items-center justify-center rounded-full text-[#666] hover:text-[#111]"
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
          onClick={openChat}
          aria-haspopup="dialog"
          className="flex min-h-14 items-center gap-2.5 rounded-full bg-white py-2 pr-5 pl-2 text-[15px] font-semibold text-[#111] shadow-[0_12px_32px_rgb(0_0_0/.45)] transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:transform-none"
        >
          <span className="bg-orange flex size-10 items-center justify-center rounded-full">
            <ChatIcon />
          </span>
          Find my package
        </button>
      </div>

      <Portal>
        <AnimatePresence>
          {open && (
            <motion.div
              key="advisor"
              role="dialog"
              aria-modal="true"
              aria-label="Package advisor chat"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.35 } }}
              transition={{ duration: 0.6, ease }}
              className="fixed inset-0 z-[65] flex flex-col overflow-hidden bg-[#05070b] font-sans text-white"
            >
              <video
                src="/video/lake.mp4"
                poster="/video/lake-still.jpg"
                autoPlay
                muted
                loop
                playsInline
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover transition-[filter,transform] duration-[2600ms] ease-[cubic-bezier(.4,0,.2,1)]"
                style={{ filter: grade.filter, transform: `scale(${grade.scale})` }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 mix-blend-screen transition-opacity duration-[2600ms]"
                style={{
                  background:
                    "radial-gradient(70% 55% at 50% 100%, rgb(255 150 60 / .55), transparent)",
                  opacity: stage / 4,
                }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0/.45),transparent_22%,transparent_62%,rgb(0_0_0/.55))]"
              />

              <header
                className="relative flex h-16 flex-none items-center justify-between gap-4 px-4 sm:h-[84px] sm:px-10"
                style={{ marginTop: "env(safe-area-inset-top, 0px)" }}
              >
                <div className="flex items-center gap-2.5">
                  <Image src="/brand/logo-mark-light.png" alt="" width={36} height={23} />
                  <span className="text-[16px] font-semibold tracking-[-0.02em] sm:text-[17px]">
                    Package advisor
                  </span>
                </div>
                <ol className="flex items-center gap-2.5 sm:gap-[18px]" aria-label="Progress">
                  {STEP_LABELS.map((l, i) => (
                    <li key={l} className="flex items-center gap-2">
                      <span
                        className="size-1.5 rounded-full transition-[background-color,box-shadow] duration-[1200ms]"
                        style={
                          i < stage
                            ? { background: "#ffb27a", boxShadow: "0 0 12px #ff9a52" }
                            : { background: "rgb(255 255 255 / .3)" }
                        }
                      />
                      <span
                        className={`hidden font-mono text-[11px] tracking-[0.14em] uppercase transition-colors duration-[1200ms] md:inline ${
                          i < stage ? "text-[#ffd9bf]" : "text-white/50"
                        }`}
                      >
                        {l}
                        <span className="sr-only">{i < stage ? " (done)" : ""}</span>
                      </span>
                    </li>
                  ))}
                </ol>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close the advisor"
                  className="flex size-11 items-center justify-center rounded-full bg-white/14 transition-colors hover:bg-white/25"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M3 3l10 10M13 3L3 13" />
                  </svg>
                </button>
              </header>

              <div
                ref={list}
                className="no-scrollbar relative min-h-0 flex-1 overflow-y-auto px-4 sm:px-10"
                aria-live="polite"
              >
                <div className="mx-auto flex min-h-full w-full max-w-[760px] flex-col justify-end gap-3.5 py-6">
                  {messages.map((m, i) => (
                    <Bubble key={i} msg={m} packages={packages} onRetry={retryBudget} />
                  ))}
                  {step === "thinking" && (
                    <div className="flex w-[64px] gap-1 self-start rounded-[22px] rounded-bl-md bg-white/12 px-5 py-4 shadow-[inset_0_0_0_1px_rgb(255_255_255/.14)] backdrop-blur-[18px]">
                      {[0, 1, 2].map((d) => (
                        <span
                          key={d}
                          className="size-1.5 animate-bounce rounded-full bg-white motion-reduce:animate-none"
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
                      className="self-start text-sm font-medium text-white/80 underline underline-offset-4 hover:text-white"
                    >
                      Ask about another business
                    </button>
                  )}
                </div>
              </div>

              <div
                className="relative mx-auto w-full max-w-[760px] flex-none px-4 pt-2 sm:px-0"
                style={{ paddingBottom: "max(20px, env(safe-area-inset-bottom, 0px))" }}
              >
                <div className="mb-3.5 flex min-h-[42px] flex-wrap gap-2.5">
                  {step === "business" &&
                    messages.length === 1 &&
                    EXAMPLES.map((ex) => (
                      <button key={ex} type="button" onClick={() => send(ex)} className={chip}>
                        {ex}
                      </button>
                    ))}
                  {step === "size" &&
                    SIZES.map((o) => (
                      <button
                        key={o.value}
                        type="button"
                        onClick={() => chooseSize(o)}
                        className={chip}
                      >
                        {o.label}
                      </button>
                    ))}
                  {step === "readiness" &&
                    readinessOptions.map((o) => (
                      <button
                        key={o.value}
                        type="button"
                        onClick={() => chooseReadiness(o.value)}
                        className={`${chip} w-full rounded-2xl text-left sm:w-auto`}
                        title={o.detail}
                      >
                        <span className="block font-medium">{o.label}</span>
                        <span className="block text-[13px] leading-snug text-white/70 sm:hidden">
                          {o.detail}
                        </span>
                      </button>
                    ))}
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    send(draft);
                  }}
                  className="flex h-[60px] items-center rounded-full bg-white/12 pr-2 pl-6 shadow-[inset_0_0_0_1px_rgb(255_255_255/.2)] backdrop-blur-[20px]"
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
                      locked
                        ? "Tap an answer above"
                        : budgetStep
                          ? "e.g. 150,000"
                          : "Type your answer…"
                    }
                    className="min-w-0 flex-1 bg-transparent text-base text-white outline-none placeholder:text-white/55 disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    aria-label="Send"
                    disabled={!draft.trim() || locked}
                    className="flex size-11 flex-none items-center justify-center rounded-full bg-white transition-opacity disabled:opacity-40"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="#111"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M8 13V3M4 7l4-4 4 4" />
                    </svg>
                  </button>
                </form>
                <p className="mt-2.5 text-center text-[12px] text-white/55">
                  The advisor suggests a package. Melissa confirms the exact price.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Portal>
    </>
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
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
        className="max-w-[85%] self-end rounded-[22px] rounded-br-md bg-white px-5 py-3 text-[16px] leading-[1.45] text-[#111] sm:max-w-[460px] sm:text-[17px]"
      >
        {msg.text}
      </motion.p>
    );
  }
  const reply = "reply" in msg ? msg.reply : null;
  const choose = "choose" in msg ? msg.choose : null;
  const pkg = packages.find((p) => p.slug === choose?.slug);
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease }}
      className="flex max-w-[92%] flex-col gap-3 self-start sm:max-w-[560px]"
    >
      <p className="rounded-[22px] rounded-bl-md bg-white/12 px-5 py-4 text-[16px] leading-normal text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/.14)] backdrop-blur-[18px] sm:text-[17px]">
        {msg.text}
      </p>
      {choose && pkg && (
        <Link
          href={`/enquire?package=${pkg.slug}&ready=${choose.ready}`}
          className="bg-orange flex h-[46px] items-center gap-2.5 self-start rounded-full pr-2 pl-5 text-[15px] font-semibold text-white transition-colors hover:bg-[#ff7d2e]"
        >
          Open my enquiry · {pkg.name} from {formatNaira(pkg.startingPrice)}
          <span
            aria-hidden="true"
            className="flex size-8 items-center justify-center rounded-full bg-black/20"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              stroke="#fff"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </span>
        </Link>
      )}
      {reply && !reply.suggested && (
        <div className="flex flex-wrap gap-2">
          <Link
            href="/#packages"
            className="flex min-h-11 items-center rounded-full bg-white px-5 text-[15px] font-semibold text-[#111]"
          >
            See the packages
          </Link>
          <button
            type="button"
            onClick={onRetry}
            className="min-h-11 rounded-full bg-white/16 px-5 text-[15px] font-medium text-white backdrop-blur"
          >
            Try another budget
          </button>
        </div>
      )}
    </motion.div>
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
