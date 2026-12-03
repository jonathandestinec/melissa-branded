"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { ease } from "@/components/motion";
import { bestPackageFor, budgetFlag } from "@/lib/budget";
import { formatNaira } from "@/lib/format";
import { chatChannel } from "@/lib/site";
import type { Package, PackageSlug, Readiness } from "@/lib/types";
import { readinessOptions } from "./readiness";

const field =
  "w-full border-0 border-b-[1.5px] border-fern bg-transparent px-0 py-2 text-base text-forest outline-none transition-colors placeholder:text-[#8a9a8c] focus:border-forest";
const label = "text-[13px] text-[#4d5a50]";

// Owner: Destine (workstream C). One calm card: a ray burst, the studio, then the form.
export function EnquiryForm({
  packages,
  initialPackage,
  initialReadiness,
}: {
  packages: Package[];
  initialPackage: PackageSlug;
  /** Pre-selected when the client came from the chat. */
  initialReadiness?: Readiness;
}) {
  const [slug, setSlug] = useState<PackageSlug>(initialPackage);
  const [readiness, setReadiness] = useState<Readiness | null>(initialReadiness ?? null);
  const [budget, setBudget] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  // Set when the request itself failed (offline, server down), not a field problem.
  const [sendFailed, setSendFailed] = useState(false);
  // Blocks a second submit before React re-renders the disabled button.
  const sending = useRef(false);

  const pkg = packages.find((p) => p.slug === slug)!;
  const amount = Number(budget);
  const flag = budget ? budgetFlag(amount, pkg, packages) : null;
  const fits = budget ? bestPackageFor(amount, packages) : null;
  const tooLow = !!budget && amount < pkg.startingPrice;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;
    setSendFailed(false);
    if (!budget || tooLow) {
      setErrors({
        budget: `The lowest budget for ${pkg.name} is ${formatNaira(pkg.startingPrice)}`,
      });
      setState("error");
      return;
    }
    if (!readiness) {
      setErrors({ readiness: "Choose the option that fits you best" });
      setState("error");
      return;
    }
    sending.current = true;
    setState("sending");
    setErrors({});
    const body = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...body, budget: amount }),
      });
      const data = await res.json().catch(() => ({}));
      if (data.ok) {
        setState("sent");
      } else if (data.errors && Object.keys(data.errors).length > 0) {
        setErrors(data.errors);
        setState("error");
      } else {
        setSendFailed(true);
        setState("error");
      }
    } catch {
      setSendFailed(true);
      setState("error");
    } finally {
      sending.current = false;
    }
  }

  const flagNote =
    flag === "within"
      ? `Fits ${pkg.name}. Melissa will confirm your exact quote.`
      : flag === "above"
        ? `Room to spare for ${pkg.name}. Melissa can suggest extras.`
        : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
      className="bg-sage relative w-full max-w-[520px] overflow-hidden rounded-[28px] shadow-[0_40px_90px_rgb(0_0_0/.35)] sm:rounded-[30px]"
    >
      {/* The ray burst over the forest header. */}
      <div className="bg-forest relative h-[150px] overflow-hidden sm:h-[196px]">
        <motion.svg
          viewBox="0 0 460 196"
          preserveAspectRatio="xMinYMax slice"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full"
          animate={{ rotate: [0, 2.5, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          style={{ originX: "72px", originY: "196px" }}
        >
          <g stroke="#ff9a52" strokeWidth="9" strokeDasharray="26 14" fill="none">
            {[
              [72, -20],
              [126, -20],
              [184, -10],
              [250, 0],
              [318, 20],
              [390, 52],
              [470, 96],
              [480, 150],
              [20, -20],
              [-30, 0],
            ].map(([x, y], i) => (
              <path key={i} d={`M72 196 L${x} ${y}`} />
            ))}
          </g>
          <g stroke="#ffd2b0" strokeWidth="4" strokeDasharray="10 22" fill="none" opacity=".7">
            {[
              [100, -20],
              [156, -16],
              [218, -6],
              [286, 10],
              [356, 36],
              [436, 74],
              [480, 124],
            ].map(([x, y], i) => (
              <path key={i} d={`M72 196 L${x} ${y}`} />
            ))}
          </g>
        </motion.svg>
      </div>
      <div
        aria-hidden="true"
        className="bg-forest border-sage absolute top-[100px] left-5 flex size-[92px] items-center justify-center rounded-full border-[6px] sm:top-[142px] sm:left-[22px] sm:size-[104px]"
      >
        <Image
          src="/brand/logo-mark-light.png"
          alt=""
          width={62}
          height={40}
          className="h-9 w-auto sm:h-10"
        />
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {state === "sent" ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="text-forest px-6 pt-16 pb-9 sm:px-8 sm:pt-[70px]"
            role="status"
          >
            <h1 className="text-[30px] leading-tight font-semibold! tracking-[-0.02em]!">
              Sent. Thank you.
            </h1>
            <p className="mt-3 text-[17px] leading-normal text-[#4d5a50]">
              Melissa has your enquiry and will reply with ideas and your exact quote. You can close
              this page.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            exit={{ opacity: 0, y: -12, transition: { duration: 0.3 } }}
            onSubmit={onSubmit}
            noValidate
            className="text-forest flex flex-col gap-5 px-6 pt-14 pb-7 sm:px-8 sm:pt-[62px]"
          >
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-[24px] font-semibold! tracking-[-0.02em]! sm:text-[26px]">
                  Melissa Branded
                </h1>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  role="img"
                  aria-label="Verified studio"
                >
                  <path
                    d="M10 1l2.4 1.8 3 .1.9 2.8 2.4 1.8-.9 2.8.9 2.8-2.4 1.8-.9 2.8-3 .1L10 19l-2.4-1.8-3-.1-.9-2.8L1.3 12.5l.9-2.8-.9-2.8 2.4-1.8.9-2.8 3-.1z"
                    fill="#0f2a1f"
                  />
                  <path
                    d="M6.5 10.2l2.3 2.3 4.7-4.8"
                    stroke="#fff"
                    strokeWidth="1.8"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <p className="mt-1.5 text-[15px] leading-normal text-[#4d5a50]">
                Share your business, what you need and your budget. Melissa replies with ideas and
                your exact quote.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-4">
              <label className="flex flex-col gap-1.5">
                <span className={label}>Your name</span>
                <input name="name" autoComplete="name" placeholder="Ada Okafor" className={field} />
                {errors.name && <span className="text-warn text-sm">{errors.name}</span>}
              </label>
              <label className="flex flex-col gap-1.5">
                <span className={label}>Phone or WhatsApp</span>
                <input
                  name="contact"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="0803 123 4567"
                  className={field}
                />
                {errors.contact && <span className="text-warn text-sm">{errors.contact}</span>}
              </label>
            </div>

            <fieldset className="flex flex-col gap-1.5">
              <legend className={label}>Package</legend>
              <input type="hidden" name="packageSlug" value={slug} />
              <div className="flex flex-wrap gap-2 pt-2">
                {packages.map((p) => (
                  <button
                    key={p.slug}
                    type="button"
                    aria-pressed={p.slug === slug}
                    onClick={() => setSlug(p.slug)}
                    className={`h-9 rounded-full border-[1.5px] px-3.5 text-sm transition-colors ${
                      p.slug === slug
                        ? "border-forest bg-forest text-white"
                        : "border-fern text-forest hover:border-forest"
                    }`}
                  >
                    {p.name} · from {formatNaira(p.startingPrice)}
                  </button>
                ))}
              </div>
            </fieldset>

            <label className="flex flex-col gap-1.5">
              <span className={label}>Your budget (₦)</span>
              <input
                name="budget"
                inputMode="numeric"
                value={budget ? Number(budget).toLocaleString("en-NG") : ""}
                onChange={(e) => {
                  setBudget(e.target.value.replace(/\D/g, ""));
                  if (errors.budget) setErrors((prev) => ({ ...prev, budget: "" }));
                }}
                aria-invalid={tooLow || undefined}
                placeholder={`At least ${formatNaira(pkg.startingPrice)} for ${pkg.name}`}
                className={`${field} ${tooLow ? "border-[#e3a77d]" : ""}`}
              />
              {errors.budget && !tooLow && (
                <span className="text-warn text-sm">{errors.budget}</span>
              )}
              {flagNote && !tooLow && <span className="text-ok text-[13px]">{flagNote}</span>}
            </label>
            <AnimatePresence initial={false}>
              {tooLow && (
                <motion.div
                  key="below"
                  initial={{ opacity: 0, height: 0, marginTop: -20 }}
                  animate={{ opacity: 1, height: "auto", marginTop: -8 }}
                  exit={{ opacity: 0, height: 0, marginTop: -20 }}
                  transition={{ duration: 0.45, ease }}
                  className="overflow-hidden"
                  role="status"
                >
                  <p className="rounded-xl bg-[#fff1e6] px-3.5 py-3 text-[13px] leading-[1.45] text-[#7a3a0c]">
                    That is below {pkg.name}&apos;s starting price of{" "}
                    {formatNaira(pkg.startingPrice)}.{" "}
                    {fits ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setSlug(fits.slug)}
                          className="font-semibold underline"
                        >
                          {fits.name}
                        </button>{" "}
                        (from {formatNaira(fits.startingPrice)}) fits your budget.
                      </>
                    ) : (
                      `Our packages start from ${formatNaira(packages[0].startingPrice)}.`
                    )}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <fieldset>
              <legend className={label}>Where are you at?</legend>
              <div className="mt-2 flex flex-col gap-2">
                {readinessOptions.map((o) => (
                  <label
                    key={o.value}
                    className={`flex cursor-pointer gap-3 rounded-[14px] border-[1.5px] bg-white/70 px-3.5 py-3 transition-colors duration-300 ${
                      readiness === o.value
                        ? "border-forest bg-white"
                        : "border-fern hover:border-[#9fb39c]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="readiness"
                      value={o.value}
                      checked={readiness === o.value}
                      onChange={() => {
                        setReadiness(o.value);
                        if (errors.readiness) setErrors((prev) => ({ ...prev, readiness: "" }));
                      }}
                      className="accent-forest mt-1 size-4 flex-none"
                    />
                    <span>
                      <span className="block text-[15px] font-medium">{o.label}</span>
                      <span className="block text-[13px] leading-snug text-[#4d5a50]">
                        {o.detail}
                      </span>
                    </span>
                  </label>
                ))}
              </div>
              {errors.readiness && (
                <span className="text-warn mt-1.5 block text-sm">{errors.readiness}</span>
              )}
            </fieldset>

            {/* Only what Melissa needs to reply is asked up front. */}
            <details className="group border-fern border-t pt-3">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-medium [&::-webkit-details-marker]:hidden">
                More details (optional)
                <span
                  aria-hidden="true"
                  className="flex size-7 items-center justify-center rounded-full bg-white transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <div className="mt-3 flex flex-col gap-5">
                <label className="flex flex-col gap-1.5">
                  <span className={label}>Business name</span>
                  <input
                    name="business"
                    autoComplete="organization"
                    placeholder="Ada's Bakes"
                    className={field}
                  />
                  {errors.business && <span className="text-warn text-sm">{errors.business}</span>}
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className={label}>What do you need?</span>
                  <textarea
                    name="message"
                    placeholder="A logo and flyers for my bakery"
                    className={`${field} h-[72px] resize-none`}
                  />
                  {errors.message && <span className="text-warn text-sm">{errors.message}</span>}
                </label>
              </div>
            </details>

            <div className="flex flex-col-reverse items-stretch gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-center text-[13px] text-[#4d5a50] sm:text-left">
                {packages.length} packages · from {formatNaira(packages[0]?.startingPrice ?? 0)}
              </p>
              <button
                type="submit"
                disabled={state === "sending" || tooLow}
                className="bg-forest hover:bg-orange h-12 rounded-full px-6 text-[15px] font-semibold text-white transition-[background-color,transform] duration-300 hover:-translate-y-px disabled:opacity-50 disabled:hover:translate-y-0"
              >
                {state === "sending" ? "Sending…" : "Send to Melissa"}
              </button>
            </div>
            {state === "error" && (
              <p className="text-warn text-sm" role="alert">
                {sendFailed
                  ? `We couldn't send that. Please try again, or message the studio on ${chatChannel()?.name ?? "WhatsApp"}.`
                  : "Please check the fields marked above."}
              </p>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
