"use client";

import { useState } from "react";
import { Button, Field, Input, Select, Textarea } from "@/components/ui";
import { budgetFlag } from "@/lib/budget";
import { formatNaira } from "@/lib/format";
import type { Package, PackageSlug } from "@/lib/types";

// Owner: workstream C (enquiry form + budget check). See README.md in this folder.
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
  const flag = budget && amount >= 0 ? budgetFlag(amount, pkg, packages) : null;
  const cheapest = packages[0];

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const body = Object.fromEntries(new FormData(e.currentTarget));
    const res = await fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (data.ok) setState("sent");
    else {
      setErrors(data.errors ?? {});
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="rounded-card bg-blue-soft mt-8 p-6">
        <h2 className="text-xl font-bold">Thank you, your enquiry is in.</h2>
        <p className="text-muted mt-2">Melissa will get back to you with a quote soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-5" noValidate>
      <Field label="Package">
        <Select
          name="packageSlug"
          value={slug}
          onChange={(e) => setSlug(e.target.value as PackageSlug)}
        >
          {packages.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.name} (starts from {formatNaira(p.startingPrice)})
            </option>
          ))}
        </Select>
      </Field>

      <Field
        label="Your budget (₦)"
        hint={
          // TODO(C): design this note. Friendly, never pushy. They can still send.
          flag === "below" ? (
            <span className="text-bad">
              {pkg.name} starts from {formatNaira(pkg.startingPrice)}.{" "}
              {amount < cheapest.startingPrice
                ? "You can still send this, and we'll tell you honestly what your budget can cover."
                : `Your budget fits ${packages.filter((p) => amount >= p.startingPrice).at(-1)?.name}.`}
            </span>
          ) : (
            errors.budget
          )
        }
      >
        <Input
          name="budget"
          inputMode="numeric"
          value={budget}
          onChange={(e) => setBudget(e.target.value.replace(/\D/g, ""))}
          placeholder="e.g. 100000"
        />
      </Field>

      <Field label="Your name" hint={errors.name}>
        <Input name="name" autoComplete="name" />
      </Field>
      <Field label="Phone, WhatsApp or email" hint={errors.contact}>
        <Input name="contact" autoComplete="tel" />
      </Field>
      <Field label="Business name" hint={errors.business}>
        <Input name="business" autoComplete="organization" />
      </Field>
      <Field label="Tell us about your project (optional)">
        <Textarea name="message" />
      </Field>

      <Button type="submit" disabled={state === "sending"} className="w-full sm:w-auto">
        {state === "sending" ? "Sending…" : "Send enquiry"}
      </Button>
      {state === "error" && <p className="text-bad text-sm">Please check the fields above.</p>}
    </form>
  );
}
