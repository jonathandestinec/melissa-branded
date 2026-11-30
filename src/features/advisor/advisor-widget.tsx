"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ease, Reveal, SplitHeading } from "@/components/motion";
import { Button, ButtonLink, Field, GlassCard, GlassPanel, GlassRow, Input } from "@/components/ui";
import { packageMedia } from "@/features/packages/media";
import type { AdvisorReply, Package } from "@/lib/types";

type Asked = { budget: number; businessType: string };

// Owner: Destine (workstream E). Left: two questions. Right: the answer as a glass stack.
export function AdvisorWidget({ packages }: { packages: Package[] }) {
  const [reply, setReply] = useState<AdvisorReply | null>(null);
  const [asked, setAsked] = useState<Asked | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const form = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const body: Asked = {
      budget: Number(form.budget.replace(/\D/g, "")),
      businessType: form.businessType,
    };
    const res = await fetch("/api/advisor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (res.ok) {
      setReply(await res.json());
      setAsked(body);
    } else {
      setError("Please fill in both answers.");
    }
    setLoading(false);
  }

  const pkg = packages.find((p) => p.slug === reply?.suggested);
  const cheapest = packages[0];
  // The empty state shows a worked example, so the panel is never a blank box.
  const example = (cheapest?.startingPrice ?? 50000) + 30000;

  return (
    <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">
      <div className="min-w-0 flex-1">
        <SplitHeading
          text="Not sure which fits?"
          className="text-[34px] leading-[1.1] sm:text-5xl"
        />
        <Reveal
          as="p"
          delay={0.15}
          className="text-body mt-4 max-w-[34ch] text-[17px] leading-relaxed"
        >
          Tell us about your business. We&apos;ll suggest the right package.
        </Reveal>
        <Reveal delay={0.25}>
          <form onSubmit={onSubmit} className="mt-9 grid max-w-[420px] gap-4">
            <Field label="What do you sell?">
              <Input name="businessType" required placeholder="e.g. cakes, clothes, school fees" />
            </Field>
            <Field label="Your budget (₦)">
              <Input name="budget" inputMode="numeric" required placeholder="e.g. 80,000" />
            </Field>
            <Button type="submit" variant="dark" disabled={loading} className="justify-self-start">
              {loading ? "Thinking…" : "Suggest a package"}
            </Button>
            {error && <p className="text-warn animate-fade-up text-sm">{error}</p>}
          </form>
        </Reveal>
      </div>

      <div className="min-w-0 lg:w-[600px] lg:flex-none" aria-live="polite">
        <GlassPanel
          className="h-[440px] sm:h-[520px]"
          stateKey={reply && asked ? `${reply.suggested ?? "below"}-${asked.budget}` : "empty"}
        >
          {!reply || !asked ? (
            <>
              <GlassCard title={cheapest?.name ?? "Starter"} subtitle="Example: a bakery" />
              <GlassRow label="Their budget" amount={example} />
              <GlassRow label="Starts from" amount={cheapest?.startingPrice ?? 0} />
            </>
          ) : pkg ? (
            <>
              <GlassCard
                title={pkg.name}
                subtitle="Suggested for you"
                thumb={packageMedia[pkg.slug].src}
                meta={[{ label: "Business", value: asked.businessType }]}
              />
              <GlassRow label="Your budget" note={`fits ${pkg.name}`} amount={asked.budget} />
              <GlassRow label="Starts from" amount={pkg.startingPrice} />
            </>
          ) : (
            <>
              <GlassCard title="A first step" subtitle="Your budget is below our packages" />
              <GlassRow label="Your budget" amount={asked.budget} />
              <GlassRow label={`${cheapest.name} from`} amount={cheapest.startingPrice} />
            </>
          )}
        </GlassPanel>
        <AnimatePresence mode="wait">
          {reply && (
            <motion.div
              key={`${reply.suggested}-${asked?.budget}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease, delay: 0.35 } }}
              exit={{ opacity: 0, y: -8, transition: { duration: 0.25 } }}
            >
              <p className="text-body mt-5 max-w-[560px] text-base leading-relaxed">
                “{reply.message}”
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <ButtonLink href={pkg ? `/enquire?package=${pkg.slug}` : "/#packages"}>
                  {pkg ? `Choose ${pkg.name}` : "See the packages"}
                </ButtonLink>
                <Button variant="soft" onClick={() => setReply(null)}>
                  Ask again
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
