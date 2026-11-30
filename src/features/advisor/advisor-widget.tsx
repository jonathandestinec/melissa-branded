"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ease, Reveal, SplitHeading } from "@/components/motion";
import {
  Button,
  ButtonLink,
  Field,
  GlassCard,
  GlassPanel,
  GlassRow,
  Input,
  Select,
} from "@/components/ui";
import { packageMedia } from "@/features/packages/media";
import type { AdvisorReply, Package } from "@/lib/types";

const sizes = {
  solo: "Just me",
  small: "Small, 2–10 people",
  growing: "Growing, 11–50",
  established: "Established, 50+",
} as const;

type Asked = { budget: number; businessSize: keyof typeof sizes; businessType: string };

// Owner: Destine (workstream E). Left: three questions. Right: the answer as a glass stack.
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
      businessSize: form.businessSize as Asked["businessSize"],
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
      setError("Please fill in all three answers.");
    }
    setLoading(false);
  }

  const pkg = packages.find((p) => p.slug === reply?.suggested);
  const cheapest = packages[0];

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
          className="text-body mt-4 max-w-[440px] text-[17px] leading-relaxed"
        >
          Tell the advisor your budget and business. It suggests a package and says honestly what
          your budget covers.
        </Reveal>
        <Reveal delay={0.25}>
          <form onSubmit={onSubmit} className="mt-8 grid max-w-[480px] gap-4">
            <Field label="Your budget (₦)">
              <Input name="budget" inputMode="numeric" required placeholder="e.g. 80000" />
            </Field>
            <Field label="How big is your business?">
              <Select name="businessSize" defaultValue="small">
                {Object.entries(sizes).map(([v, l]) => (
                  <option key={v} value={v}>
                    {l}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="What kind of business?">
              <Input name="businessType" required placeholder="e.g. bakery, fashion, school" />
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
              <GlassCard title="Package advisor" subtitle="Your suggestion appears here" />
              <GlassRow label="Packages start from" amount={cheapest?.startingPrice ?? 0} />
            </>
          ) : pkg ? (
            <>
              <GlassCard
                title={pkg.name}
                subtitle="Suggested for your budget"
                thumb={packageMedia[pkg.slug].src}
                meta={[
                  { label: "Business", value: asked.businessType },
                  { label: "Size", value: sizes[asked.businessSize] },
                ]}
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
                  {pkg ? `Enquire about ${pkg.name}` : "See the packages"}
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
