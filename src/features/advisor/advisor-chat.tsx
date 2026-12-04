"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ease } from "@/components/motion";
import { Portal } from "@/components/site/portal";
import { formatNaira } from "@/lib/format";
import { readinessOptions } from "@/features/enquiry/readiness";
import { mergeFacts } from "./facts";
import { OPEN_ADVISOR } from "./open-advisor";
import { savePrefill } from "./prefill";
import type { AdvisorFacts, AdvisorReply, Package, PackageSlug, Readiness } from "@/lib/types";

type Msg = { from: "bot" | "user"; text: string };

const GREETING =
  "Hi, I\u2019m Melissa\u2019s package advisor. Tell me about your business and what you need, and I\u2019ll help you find the right package.";
const EXAMPLES = ["I run a bakery", "I need a logo", "What's in Growth?", "My budget is 200k"];
const TEASER_KEY = "advisor-teaser-seen";

/** The lake grows warmer, clearer and brighter as the conversation moves toward a choice. */
const GRADES = [
  { filter: "hue-rotate(185deg) saturate(.45) brightness(.42) blur(7px)", scale: 1.12 },
  { filter: "hue-rotate(150deg) saturate(.55) brightness(.52) blur(5px)", scale: 1.09 },
  { filter: "hue-rotate(95deg) saturate(.7) brightness(.62) blur(3px)", scale: 1.06 },
  { filter: "hue-rotate(35deg) saturate(.9) brightness(.74) blur(1.2px)", scale: 1.03 },
  { filter: "hue-rotate(0deg) saturate(1.1) brightness(.88) blur(0px)", scale: 1 },
];
const STEP_LABELS = ["Need", "Budget", "Package", "Send"];

/** How far along the conversation is, from 0 (just opened) to 4 (ready to send). */
function stageOf(facts: AdvisorFacts, suggested: PackageSlug | null) {
  if (suggested && facts.readiness) return 4;
  if (suggested) return 3;
  if (facts.budget) return 2;
  if (facts.businessType || facts.needs) return 1;
  return 0;
}

/**
 * Owner: Destine (workstream E). The package advisor, full screen over a calm lake.
 * A free conversation: the client can say anything, in any order, and the advisor
 * answers it, learns their business, needs, budget and timeline along the way, and
 * suggests a package. Everything it learns is carried into the enquiry form, where those
 * fields are marked as filled in by the advisor. The lake behind the chat warms and
 * clears as the client gets closer to a choice. Any button can open it with openAdvisor().
 */
export function AdvisorChat({ packages }: { packages: Package[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([{ from: "bot", text: GREETING }]);
  const [facts, setFacts] = useState<AdvisorFacts>({});
  const [suggested, setSuggested] = useState<PackageSlug | null>(null);
  const [quick, setQuick] = useState<string[]>(EXAMPLES);
  const [thinking, setThinking] = useState(false);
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
    if (open && !thinking) input.current?.focus();
  }, [messages, open, thinking, suggested]);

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
    setFacts({});
    setSuggested(null);
    setQuick(EXAMPLES);
    setDraft("");
  }

  async function send(text: string, known: AdvisorFacts = facts) {
    const value = text.trim();
    if (!value || thinking) return;
    setDraft("");
    setQuick([]);
    const history: Msg[] = [...messages, { from: "user", text: value }];
    setMessages(history);
    setThinking(true);
    try {
      const res = await fetch("/api/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-30) }),
      });
      if (res.status === 429) {
        const { error } = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(error || "Too many questions. Please wait a minute.");
      }
      if (!res.ok) throw new Error();
      const reply = (await res.json()) as AdvisorReply;
      const merged = mergeFacts(known, reply.facts ?? {});
      const cheapest = packages[0];
      const tooLow = !!cheapest && !!merged.budget && merged.budget < cheapest.startingPrice;
      const next =
        reply.suggested && packages.some((p) => p.slug === reply.suggested)
          ? reply.suggested
          : tooLow
            ? null
            : suggested;
      setFacts(merged);
      setSuggested(next);
      setMessages((m) => [...m, { from: "bot", text: reply.message }]);
      // Once a package fits, the next useful tap is how ready they are.
      setQuick(next && !merged.readiness ? [] : (reply.quickReplies ?? []));
    } catch (err) {
      const msg = err instanceof Error && err.message ? err.message : "";
      setMessages((m) => [
        ...m,
        {
          from: "bot",
          text:
            msg ||
            "Sorry, I couldn\u2019t answer just now. Please ask me again, or send Melissa an enquiry.",
        },
      ]);
    } finally {
      setThinking(false);
    }
  }

  /** A readiness tap is certain, so it is stored straight away as well as sent. */
  function chooseReadiness(ready: Readiness) {
    const label = readinessOptions.find((o) => o.value === ready)?.label ?? ready;
    const known = { ...facts, readiness: ready };
    setFacts(known);
    send(label, known);
  }

  /** Carry everything the chat learned into the enquiry form. */
  function openEnquiry(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!suggested) return;
    e.preventDefault();
    savePrefill(facts);
    const ready = facts.readiness ? `&ready=${facts.readiness}` : "";
    setOpen(false);
    router.push(`/enquire?package=${suggested}${ready}&from=advisor`);
  }

  const stage = stageOf(facts, suggested);
  const grade = GRADES[stage];
  const pkg = packages.find((p) => p.slug === suggested);
  const askReadiness = !!pkg && !facts.readiness && !thinking;
  const filledCount = [
    facts.name,
    facts.contact,
    facts.business,
    facts.budget,
    facts.readiness,
    facts.needs || facts.businessType || facts.timeline,
  ].filter(Boolean).length;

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
                    <Bubble key={i} msg={m} />
                  ))}
                  {thinking && (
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
                </div>
              </div>

              <div
                className="relative mx-auto w-full max-w-[760px] flex-none px-4 pt-2 sm:px-0"
                style={{ paddingBottom: "max(20px, env(safe-area-inset-bottom, 0px))" }}
              >
                {pkg && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease }}
                    className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-2"
                  >
                    <Link
                      href={`/enquire?package=${pkg.slug}&from=advisor`}
                      onClick={openEnquiry}
                      className="bg-orange flex h-[46px] items-center gap-2.5 rounded-full pr-2 pl-5 text-[15px] font-semibold text-white transition-colors hover:bg-[#ff7d2e]"
                    >
                      Open my enquiry · {pkg.name} from {formatNaira(pkg.startingPrice)}
                      <span
                        aria-hidden="true"
                        className="flex size-8 items-center justify-center rounded-full bg-black/20"
                      >
                        <ArrowIcon />
                      </span>
                    </Link>
                    {filledCount > 0 && (
                      <span className="text-[13px] text-white/70">
                        {filledCount} {filledCount === 1 ? "answer" : "answers"} will be filled in
                        for you
                      </span>
                    )}
                  </motion.div>
                )}
                <div className="mb-3.5 flex min-h-[42px] flex-wrap gap-2.5">
                  {askReadiness
                    ? readinessOptions.map((o) => (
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
                      ))
                    : !thinking &&
                      quick.map((q) => (
                        <button key={q} type="button" onClick={() => send(q)} className={chip}>
                          {q}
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
                    Message the package advisor
                  </label>
                  <input
                    id="advisor-chat-input"
                    ref={input}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    maxLength={500}
                    autoComplete="off"
                    placeholder={
                      thinking
                        ? "Thinking\u2026"
                        : "Ask me anything\u2026"
                    }
                    className="min-w-0 flex-1 bg-transparent text-base text-white outline-none placeholder:text-white/55"
                  />
                  <button
                    type="submit"
                    aria-label="Send"
                    disabled={!draft.trim() || thinking}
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
                  {messages.length > 1 && (
                    <>
                      {" "}
                      <button
                        type="button"
                        onClick={restart}
                        className="underline underline-offset-2 hover:text-white"
                      >
                        Start over
                      </button>
                    </>
                  )}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Portal>
    </>
  );
}

function Bubble({ msg }: { msg: Msg }) {
  if (msg.from === "user") {
    return (
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
        className="max-w-[85%] self-end rounded-[22px] rounded-br-md bg-white px-5 py-3 text-[16px] leading-[1.45] break-words text-[#111] sm:max-w-[460px] sm:text-[17px]"
      >
        {msg.text}
      </motion.p>
    );
  }
  return (
    <motion.p
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease }}
      className="max-w-[92%] self-start rounded-[22px] rounded-bl-md bg-white/12 px-5 py-4 text-[16px] leading-normal break-words whitespace-pre-line text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/.14)] backdrop-blur-[18px] sm:max-w-[560px] sm:text-[17px]"
    >
      {msg.text}
    </motion.p>
  );
}

function ArrowIcon() {
  return (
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
