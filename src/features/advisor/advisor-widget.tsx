"use client";

import { useState } from "react";
import { Button, ButtonLink, Field, Input, Select } from "@/components/ui";
import type { AdvisorReply } from "@/lib/types";

// Owner: workstream E. TODO(E): make this feel like a short conversation, one question at a time.
export function AdvisorWidget() {
  const [reply, setReply] = useState<AdvisorReply | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const body = Object.fromEntries(new FormData(e.currentTarget));
    const res = await fetch("/api/advisor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    setReply(res.ok ? await res.json() : null);
    setLoading(false);
  }

  return (
    <div className="rounded-card bg-paper text-ink grid gap-8 p-6 md:grid-cols-2">
      <form onSubmit={onSubmit} className="space-y-4">
        <Field label="What's your budget? (₦)">
          <Input name="budget" inputMode="numeric" required placeholder="e.g. 100000" />
        </Field>
        <Field label="How big is your business?">
          <Select name="businessSize" defaultValue="small">
            <option value="solo">Just me</option>
            <option value="small">Small (2–10 people)</option>
            <option value="growing">Growing (11–50)</option>
            <option value="established">Established (50+)</option>
          </Select>
        </Field>
        <Field label="What kind of business?">
          <Input name="businessType" required placeholder="e.g. bakery, fashion, church, school" />
        </Field>
        <Button type="submit" disabled={loading}>
          {loading ? "Thinking…" : "Suggest a package"}
        </Button>
      </form>

      <div aria-live="polite" className="rounded-card bg-mist p-5">
        {reply ? (
          <>
            <p>{reply.message}</p>
            <ButtonLink
              href={`/enquire${reply.suggested ? `?package=${reply.suggested}` : ""}`}
              className="mt-4"
            >
              Enquire now
            </ButtonLink>
          </>
        ) : (
          <p className="text-muted">Your suggestion will appear here.</p>
        )}
      </div>
    </div>
  );
}
