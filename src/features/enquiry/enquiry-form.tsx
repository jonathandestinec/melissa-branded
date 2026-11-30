"use client";

import { useState } from "react";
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
import { packageMedia } from "@/features/packages/media";
import { bestPackageFor, budgetFlag } from "@/lib/budget";
import { formatNaira } from "@/lib/format";
import type { Package, PackageSlug } from "@/lib/types";

// Owner: Destine (workstream C). Left: heading + live glass summary. Right: the form.
export function EnquiryForm({
  packages,
  initialPackage,
}: {
  packages: Package[];
  initialPackage: PackageSlug;
}) {
  const [slug, setSlug] = useState<PackageSlug>(initialPackage);
  const [budget, setBudget] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const pkg = packages.find((p) => p.slug === slug)!;
  const amount = Number(budget);
  const flag = budget ? budgetFlag(amount, pkg, packages) : null;
  const fits = budget ? bestPackageFor(amount, packages) : null;
  const lower = packages[packages.indexOf(pkg) - 1];

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const body = Object.fromEntries(new FormData(e.currentTarget));
    const res = await fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...body, budget: amount }),
    });
    const data = await res.json().catch(() => ({}));
    if (data.ok) setState("sent");
    else {
      setErrors(data.errors ?? {});
      setState("error");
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
        <h1 className="text-[38px] leading-[1.06] sm:text-[56px]">Start your enquiry</h1>
        <p className="text-body mt-4 max-w-[440px] text-[17px] leading-relaxed">
          Tell us about your business and your budget. Melissa replies with an exact quote.
        </p>
        <GlassPanel className="mt-10 h-[400px] max-w-[520px] sm:h-[440px]">
          <GlassCard
            title={pkg.name}
            subtitle="Your package"
            thumb={packageMedia[pkg.slug].src}
            meta={[
              {
                label: "Includes",
                value: lower ? `${lower.name} + more` : (pkg.includes[0] ?? ""),
              },
              { label: "Final quote", value: "From Melissa" },
            ]}
          />
          <GlassRow label="Starts from" value={formatNaira(pkg.startingPrice)} />
          {budget && <GlassRow label="Your budget" note={flagNote} value={formatNaira(amount)} />}
        </GlassPanel>
      </div>

      {state === "sent" ? (
        <div className="bg-mist rounded-media p-9 lg:w-[560px] lg:flex-none" role="status">
          <h2 className="text-3xl">Thank you, your enquiry is in.</h2>
          <p className="text-body mt-3">Melissa will get back to you with a quote soon.</p>
        </div>
      ) : (
        <form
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

          <Field label="Your budget (₦)" hint={errors.budget}>
            <Input
              name="budget"
              inputMode="numeric"
              value={budget ? Number(budget).toLocaleString("en-NG") : ""}
              onChange={(e) => setBudget(e.target.value.replace(/\D/g, ""))}
              placeholder="e.g. 100,000"
              className={flag === "below" ? "border-[#e3a77d]" : ""}
            />
          </Field>
          {flag === "below" && (
            <div
              className="bg-orange-soft -mt-1.5 flex gap-3.5 rounded-2xl px-[18px] py-4"
              role="status"
            >
              <span
                aria-hidden="true"
                className="bg-orange flex size-[22px] flex-none items-center justify-center rounded-full text-[13px] font-semibold text-white"
              >
                i
              </span>
              <p className="text-[15px] leading-normal text-[#5a3416]">
                {pkg.name} starts from {formatNaira(pkg.startingPrice)}.{" "}
                {fits ? (
                  <>
                    Your budget fits{" "}
                    <button type="button" onClick={() => setSlug(fits.slug)} className="underline">
                      {fits.name}
                    </button>
                    , or you can still send this and we&apos;ll tell you what it can cover.
                  </>
                ) : (
                  "You can still send this, and we'll tell you honestly what your budget can cover."
                )}
              </p>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Your name" hint={errors.name}>
              <Input name="name" autoComplete="name" placeholder="Ada Okafor" />
            </Field>
            <Field label="Business name" hint={errors.business}>
              <Input name="business" autoComplete="organization" placeholder="Ada's Bakes" />
            </Field>
          </div>
          <Field label="Phone, WhatsApp or email" hint={errors.contact}>
            <Input name="contact" autoComplete="tel" placeholder="080…" />
          </Field>
          <Field label="About your project (optional)">
            <Textarea name="message" placeholder="What are you launching, and when?" />
          </Field>

          <Button type="submit" disabled={state === "sending"} className="self-start">
            {state === "sending" ? "Sending…" : "Send enquiry"}
          </Button>
          {state === "error" && <p className="text-warn text-sm">Please check the fields above.</p>}
          <p className="text-muted text-[13px]">
            Prices shown are starting prices. Melissa confirms the final quote.
          </p>
        </form>
      )}
    </div>
  );
}
