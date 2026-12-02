import "server-only";
import { sql } from "./db";
import type { BudgetFlag, Enquiry, EnquiryInput, EnquiryStatus } from "./types";

type EnquiryRow = {
  id: number;
  name: string;
  contact: string;
  business: string;
  package_slug: Enquiry["packageSlug"];
  budget: number;
  budget_flag: BudgetFlag;
  readiness: Enquiry["readiness"];
  message: string;
  status: EnquiryStatus;
  created_at: string;
};

const toEnquiry = (r: EnquiryRow): Enquiry => ({
  id: r.id,
  name: r.name,
  contact: r.contact,
  business: r.business,
  packageSlug: r.package_slug,
  budget: Number(r.budget),
  budgetFlag: r.budget_flag,
  message: r.message,
  readiness: r.readiness,
  status: r.status,
  createdAt: new Date(r.created_at).toISOString(),
});

/** Saves an enquiry. Without a database it only logs, so local work never crashes. */
export async function saveEnquiry(input: EnquiryInput, flag: BudgetFlag): Promise<number | null> {
  if (!sql) {
    console.info("[enquiries] DATABASE_URL not set, enquiry not saved:", { ...input, flag });
    return null;
  }
  const rows = (await sql`
    insert into enquiries (name, contact, business, package_slug, budget, budget_flag, message, readiness)
    values (${input.name}, ${input.contact}, ${input.business}, ${input.packageSlug},
            ${input.budget}, ${flag}, ${input.message}, ${input.readiness})
    returning id
  `) as { id: number }[];
  return rows[0]?.id ?? null;
}

export async function listEnquiries(): Promise<Enquiry[]> {
  if (!sql) return [];
  const rows =
    (await sql`select * from enquiries order by created_at desc limit 500`) as EnquiryRow[];
  return rows.map(toEnquiry);
}

export async function setEnquiryStatus(id: number, status: EnquiryStatus): Promise<void> {
  if (!sql) return;
  await sql`update enquiries set status = ${status} where id = ${id}`;
}
