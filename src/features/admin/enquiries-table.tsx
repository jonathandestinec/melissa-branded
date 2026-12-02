"use client";

import { useRouter } from "next/navigation";
import { BudgetBadge, Select } from "@/components/ui";
import { formatNaira } from "@/lib/format";
import { readinessOptions } from "@/features/enquiry/readiness";
import type { Enquiry, EnquiryStatus, Package } from "@/lib/types";

const statuses: EnquiryStatus[] = ["new", "contacted", "won", "lost"];

// Owner: workstream F. TODO(F): filter by status, mobile card layout, show the message.
export function EnquiriesTable({
  enquiries,
  packages,
}: {
  enquiries: Enquiry[];
  packages: Package[];
}) {
  const router = useRouter();
  const nameOf = (slug: string) => packages.find((p) => p.slug === slug)?.name ?? slug;

  async function setStatus(id: number, status: EnquiryStatus) {
    await fetch(`/api/admin/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    router.refresh();
  }

  if (enquiries.length === 0) return <p className="text-muted">No enquiries yet.</p>;

  return (
    <div className="rounded-card border-line bg-paper overflow-x-auto border">
      <table className="w-full min-w-[880px] text-left text-sm">
        <thead className="bg-navy text-white">
          <tr>
            {["Ready?", "Date", "Name", "Contact", "Package", "Budget", "Flag", "Status"].map(
              (h) => (
                <th key={h} className="p-3 font-semibold">
                  {h}
                </th>
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {enquiries.map((e) => (
            <tr key={e.id} className="border-line border-t align-top">
              <td className="p-3">
                <ReadinessDot readiness={e.readiness} />
              </td>
              <td className="p-3">{new Date(e.createdAt).toLocaleDateString("en-NG")}</td>
              <td className="p-3">
                {e.name}
                <span className="text-muted block">{e.business}</span>
              </td>
              <td className="p-3">{e.contact}</td>
              <td className="p-3">{nameOf(e.packageSlug)}</td>
              <td className="p-3">{formatNaira(e.budget)}</td>
              <td className="p-3">
                <BudgetBadge flag={e.budgetFlag} />
              </td>
              <td className="p-3">
                <Select
                  aria-label="Status"
                  defaultValue={e.status}
                  onChange={(ev) => setStatus(e.id, ev.target.value as EnquiryStatus)}
                  className="mt-0 py-1.5"
                >
                  {statuses.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </Select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Red = ready to pay, green = needs advice (call soon), yellow = just asking. */
function ReadinessDot({ readiness }: { readiness: Enquiry["readiness"] }) {
  const o = readinessOptions.find((x) => x.value === readiness) ?? readinessOptions[2];
  return (
    <span className="flex items-center gap-2 whitespace-nowrap">
      <span aria-hidden="true" className={`size-3 flex-none rounded-full ${o.dot}`} />
      {o.label}
    </span>
  );
}
