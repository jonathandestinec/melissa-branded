"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, Card, Field, Input } from "@/components/ui";
import type { Package } from "@/lib/types";

// Owner: workstream F. TODO(F): confirm before saving, show "Saved" feedback.
export function PriceEditor({ packages }: { packages: Package[] }) {
  const router = useRouter();
  const [status, setStatus] = useState<Record<string, string>>({});

  async function save(slug: string, startingPrice: string) {
    setStatus((s) => ({ ...s, [slug]: "Saving…" }));
    const res = await fetch("/api/admin/packages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, startingPrice }),
    });
    const data = await res.json();
    setStatus((s) => ({ ...s, [slug]: res.ok ? "Saved" : data.error }));
    router.refresh();
  }

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {packages.map((p) => (
        <Card key={p.slug}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              save(p.slug, String(new FormData(e.currentTarget).get("startingPrice")));
            }}
            className="space-y-3"
          >
            <Field label={`${p.name}: starts from (₦)`} hint={status[p.slug]}>
              <Input name="startingPrice" inputMode="numeric" defaultValue={p.startingPrice} />
            </Field>
            <Button type="submit" variant="secondary">
              Save
            </Button>
          </form>
        </Card>
      ))}
    </div>
  );
}
