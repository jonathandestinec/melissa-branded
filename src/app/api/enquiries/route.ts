import { NextResponse } from "next/server";
import { budgetFlag } from "@/lib/budget";
import { saveEnquiry } from "@/lib/enquiries";
import { getPackages } from "@/lib/packages";
import { sendEnquiryAlert } from "@/lib/telegram";
import { enquirySchema } from "@/lib/validation";

/**
 * POST /api/enquiries
 * Owner: workstream C (enquiry form). Contract:
 *   body:    EnquiryInput (see src/lib/types.ts)
 *   200:     { ok: true, id: number | null, budgetFlag }
 *   400:     { ok: false, errors: { field: message } }
 */
export async function POST(req: Request) {
  const parsed = enquirySchema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    const errors = Object.fromEntries(
      parsed.error.issues.map((i) => [i.path.join("."), i.message]),
    );
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  const input = parsed.data;
  const packages = await getPackages();
  const pkg = packages.find((p) => p.slug === input.packageSlug);
  if (!pkg)
    return NextResponse.json(
      { ok: false, errors: { packageSlug: "Unknown package" } },
      { status: 400 },
    );

  // Starting prices are the floor: nobody can enquire below them.
  if (input.budget < pkg.startingPrice)
    return NextResponse.json(
      {
        ok: false,
        errors: {
          budget: `The lowest budget for ${pkg.name} is ₦${pkg.startingPrice.toLocaleString("en-NG")}`,
        },
      },
      { status: 400 },
    );

  const flag = budgetFlag(input.budget, pkg, packages);
  const id = await saveEnquiry(input, flag);
  await sendEnquiryAlert(input, pkg, flag); // never throws

  return NextResponse.json({ ok: true, id, budgetFlag: flag });
}
