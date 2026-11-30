import { NextResponse } from "next/server";
import { z } from "zod";
import { sql } from "@/lib/db";
import { packageSlug } from "@/lib/validation";

const body = z.object({
  slug: packageSlug,
  startingPrice: z.coerce.number().int().positive().max(100_000_000),
});

/**
 * PATCH /api/admin/packages  { slug, startingPrice }
 * Owner: workstream F. Protected by src/middleware.ts.
 * TODO(F): decide whether the owner can also edit names and deliverables here.
 */
export async function PATCH(req: Request) {
  const parsed = body.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) return NextResponse.json({ error: "Invalid price" }, { status: 400 });
  if (!sql) return NextResponse.json({ error: "No database configured" }, { status: 503 });

  const { slug, startingPrice } = parsed.data;
  await sql`update packages set starting_price = ${startingPrice}, updated_at = now() where slug = ${slug}`;
  return NextResponse.json({ ok: true });
}
