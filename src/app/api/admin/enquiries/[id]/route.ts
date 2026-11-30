import { NextResponse } from "next/server";
import { setEnquiryStatus } from "@/lib/enquiries";
import { enquiryStatusSchema } from "@/lib/validation";

/** PATCH /api/admin/enquiries/:id  { status }. Owner: workstream F. */
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { status } = (await req.json().catch(() => ({}))) as { status?: string };
  const parsed = enquiryStatusSchema.safeParse(status);
  if (!parsed.success || !Number.isInteger(Number(id))) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }
  await setEnquiryStatus(Number(id), parsed.data);
  return NextResponse.json({ ok: true });
}
