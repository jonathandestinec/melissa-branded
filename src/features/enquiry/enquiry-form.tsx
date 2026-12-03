"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { ease, Reveal, SplitHeading } from "@/components/motion";
import {
  Button,
  Field,
  GlassCard,
  GlassPanel,
  GlassRow,
  Input,
  Select,
  Textarea,
} from "@/components/ui";
import { bestPackageFor, budgetFlag } from "@/lib/budget";
import { formatNaira } from "@/lib/format";
import { chatChannel } from "@/lib/site";
import type { Package, PackageSlug, Readiness } from "@/lib/types";
import { readinessOptions } from "./readiness";

// Owner: Destine (workstream C). Left: heading + live glass summary. Right: the form.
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
    flag === "below"
      ? `below ${pkg.name}`
      : flag === "within"
        ? `fits ${pkg.name}`
        : flag === "above"
          ? "room to spare"
          : undefined;

  return (
    <div className="mt-10 flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-[72px]">
      <div className="min-w-0 flex-1">
        <SplitHeading
          as="h1"
          onLoad
          text="Tell us about your business"
          className="text-[38px] leading-[1.06] sm:text-[56px]"
        />
        <Reveal
          as="p"
          delay={0.2}
          className="text-body mt-4 max-w-[34ch] text-[17px] leading-relaxed"
        >
          Melissa will get back to you with ideas and your exact quote.
        </Reveal>
        <GlassPanel
          photo="/work/event-banner.jpg"
          className="mt-10 h-[400px] max-w-[520px] sm:h-[440px]"
          stateKey={pkg.slug}
        >
          <GlassCard title={pkg.name} subtitle="Your package" />
          <GlassRow label="Starts from" amount={pkg.startingPrice} />
          {budget && <GlassRow label="Your budget" note={flagNote} amount={amount} />}
        </GlassPanel>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {state === "sent" ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="bg-mist rounded-media p-9 lg:w-[560px] lg:flex-none"
            role="status"
          >
            <motion.span
              aria-hidden="true"
              className="bg-ok-soft text-ok mb-5 flex size-12 items-center justify-center rounded-full"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.25 }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <motion.path
                  d="M5 12.5l4.5 4.5L19 7.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, ease, delay: 0.45 }}
                />
              </svg>
            </motion.span>
            <h2 className="text-3xl">Thanks, Melissa has your enquiry.</h2>
            <p className="text-body mt-3">She&apos;ll be in touch soon to talk about your brand.</p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12, transition: { duration: 0.3 } }}
            transition={{ duration: 0.9, ease, delay: 0.25 }}
            onSubmit={onSubmit}
            noValidate
            className="bg-mist rounded-media shadow-card flex flex-col gap-5 p-6 sm:p-9 lg:w-[560px] lg:flex-none"
          >
            <Field label="Package">
              <Select
                name="packageSlug"
                value={slug}
                onChange={(e) => setSlug(e.target.value as PackageSlug)}
              >
                {packages.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.name}, from {formatNaira(p.startingPrice)}
                  </option>
                ))}
              </Select>
            </Field>

            <Field
              label="Your budget (₦)"
              hint={
                tooLow
                  ? undefined
                  : errors.budget || `At least ${formatNaira(pkg.startingPrice)} for ${pkg.name}`
              }
            >
              <Input
                name="budget"
                inputMode="numeric"
                value={budget ? Number(budget).toLocaleString("en-NG") : ""}
                onChange={(e) => {
                  setBudget(e.target.value.replace(/\D/g, ""));
                  if (errors.budget) setErrors((prev) => ({ ...prev, budget: "" }));
                }}
                aria-invalid={tooLow || undefined}
                placeholder="e.g. 100,000"
                className={tooLow ? "border-[#e3a77d]" : ""}
              />
            </Field>
            <AnimatePresence initial={false}>
              {tooLow && (
                <motion.div
                  key="below"
                  initial={{ opacity: 0, height: 0, marginTop: -20 }}
                  animate={{ opacity: 1, height: "auto", marginTop: -6 }}
                  exit={{ opacity: 0, height: 0, marginTop: -20 }}
                  transition={{ duration: 0.45, ease }}
                  className="overflow-hidden"
                  role="status"
                >
                  <div className="bg-orange-soft flex gap-3.5 rounded-2xl px-[18px] py-4">
                    <span
                      aria-hidden="true"
                      className="bg-orange flex size-[22px] flex-none items-center justify-center rounded-full text-[13px] font-semibold text-white"
                    >
                      i
                    </span>
                    <p className="text-[15px] leading-normal text-[#5a3416]">
                      {pkg.name} starts from {formatNaira(pkg.startingPrice)}, so your budget needs
                      to be at least that.{" "}
                      {fits ? (
                        <>
                          Your budget fits{" "}
                          <button
                            type="button"
                            onClick={() => setSlug(fits.slug)}
                            className="font-medium underline"
                          >
                            {fits.name}
                          </button>
                          , which starts from {formatNaira(fits.startingPrice)}.
                        </>
                      ) : (
                        `Our packages start from ${formatNaira(packages[0].startingPrice)}.`
                      )}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <fieldset>
              <legend className="text-navy text-sm font-medium">Where are you at?</legend>
              <div className="mt-2 flex flex-col gap-2">
                {readinessOptions.map((o) => (
                  <label
                    key={o.value}
                    className={`flex cursor-pointer gap-3 rounded-[14px] border bg-white px-4 py-3.5 transition-[border-color,box-shadow] duration-300 ${
                      readiness === o.value
                        ? "border-navy ring-navy/10 ring-4"
                        : "border-line hover:border-[#c9c2b4]"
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
                      className="accent-navy mt-1 size-4 flex-none"
                    />
                    <span>
                      <span className="text-navy block text-[15px] font-medium">{o.label}</span>
                      <span className="text-muted block text-sm leading-snug">{o.detail}</span>
                    </span>
                  </label>
                ))}
              </div>
              {errors.readiness && (
                <span className="text-warn animate-fade-up mt-1.5 block text-sm">
                  {errors.readiness}
                </span>
              )}
            </fieldset>

            <Field label="Your name" hint={errors.name}>
              <Input name="name" autoComplete="name" placeholder="Ada Okafor" />
            </Field>
            <Field label="Phone or WhatsApp" hint={errors.contact}>
              <Input
                name="contact"
                autoComplete="tel"
                inputMode="tel"
                placeholder="0803 123 4567"
              />
            </Field>
            {/* Only what Melissa needs to reply is asked up front. */}
            <details className="group border-line border-t pt-4">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-medium [&::-webkit-details-marker]:hidden">
                More details (optional)
                <span
                  aria-hidden="true"
                  className="flex size-7 items-center justify-center rounded-full bg-white transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <div className="mt-3 flex flex-col gap-4">
                <Field label="Business name" hint={errors.business}>
                  <Input name="business" autoComplete="organization" placeholder="Ada's Bakes" />
                </Field>
                <Field label="About your project" hint={errors.message}>
                  <Textarea name="message" placeholder="What are you launching, and when?" />
                </Field>
              </div>
            </details>

            <Button type="submit" disabled={state === "sending" || tooLow} className="self-start">
              {state === "sending" ? "Sending…" : "Send enquiry"}
            </Button>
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
    </div>
  );
}
