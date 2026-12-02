"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, Card, Field, Input } from "@/components/ui";
import { formatNaira } from "@/lib/format";
import type { Package } from "@/lib/types";

type Row = { draft: string; confirm: boolean; note: string };

// Owner: workstream F. A change asks "are you sure?" first, then shows "Saved".
export function PriceEditor({ packages }: { packages: Package[] }) {
  const router = useRouter();
  const [rows, setRows] = useState<Record<string, Row>>(() =>
    Object.fromEntries(
      packages.map((p) => [p.slug, { draft: String(p.startingPrice), confirm: false, note: "" }]),
    ),
  );
  const update = (slug: string, patch: Partial<Row>) =>
    setRows((r) => ({ ...r, [slug]: { ...r[slug], ...patch } }));

  async function save(slug: string) {
    update(slug, { confirm: false, note: "Saving…" });
    const res = await fetch("/api/admin/packages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, startingPrice: rows[slug].draft }),
    });
    const data = await res.json().catch(() => ({}));
    update(slug, { note: res.ok ? "Saved. The site and the advisor use it now." : data.error });
    router.refresh();
  }

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {packages.map((p) => {
        const row = rows[p.slug];
        const amount = Number(row.draft);
        const changed = amount > 0 && amount !== p.startingPrice;
        return (
          <Card key={p.slug} className="flex flex-col gap-3">
            <Field label={`${p.name}: starts from (₦)`}>
              <Input
                name={`price-${p.slug}`}
                inputMode="numeric"
                value={row.draft ? Number(row.draft).toLocaleString("en-NG") : ""}
                onChange={(e) =>
                  update(p.slug, {
                    draft: e.target.value.replace(/\D/g, ""),
                    confirm: false,
                    note: "",
                  })
                }
              />
            </Field>
            {row.confirm ? (
              <div className="flex flex-col gap-3 rounded-2xl bg-white p-4" role="alert">
                <p className="text-navy text-[15px]">
                  Change {p.name} from {formatNaira(p.startingPrice)} to {formatNaira(amount)}?
                  Clients see it straight away.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button type="button" variant="dark" onClick={() => save(p.slug)}>
                    Yes, save
                  </Button>
                  <Button
                    type="button"
                    variant="soft"
                    onClick={() => update(p.slug, { confirm: false })}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <Button
                type="button"
                variant="soft"
                disabled={!changed}
                onClick={() => update(p.slug, { confirm: true, note: "" })}
                className="self-start"
              >
                Save
              </Button>
            )}
            {row.note && (
              <p
                className={`text-sm ${row.note.startsWith("Saved") ? "text-ok" : "text-muted"}`}
                role="status"
              >
                {row.note}
              </p>
            )}
          </Card>
        );
      })}
    </div>
  );
}
