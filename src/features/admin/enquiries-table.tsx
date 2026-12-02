"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { BudgetBadge, Select } from "@/components/ui";
import { readinessOptions } from "@/features/enquiry/readiness";
import { formatNaira } from "@/lib/format";
import type { Enquiry, EnquiryStatus, Package } from "@/lib/types";

const statuses: EnquiryStatus[] = ["new", "contacted", "won", "lost"];
type Filter = "all" | EnquiryStatus;

// Owner: workstream F. Phones get one card per enquiry; desktop gets a table.
export function EnquiriesTable({
  enquiries,
  packages,
}: {
  enquiries: Enquiry[];
  packages: Package[];
}) {
  const router = useRouter();
  const [filter, setFilter] = useState<Filter>("all");
  const nameOf = (slug: string) => packages.find((p) => p.slug === slug)?.name ?? slug;

  async function setStatus(id: number, status: EnquiryStatus) {
    await fetch(`/api/admin/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    router.refresh();
  }

  if (enquiries.length === 0) {
    return (
      <p className="rounded-card bg-mist text-body p-6">
        No enquiries yet. They appear here, and on Telegram, as soon as a client sends the form.
      </p>
    );
  }

  const count = (f: Filter) =>
    f === "all" ? enquiries.length : enquiries.filter((e) => e.status === f).length;
  const shown = filter === "all" ? enquiries : enquiries.filter((e) => e.status === filter);

  const statusSelect = (e: Enquiry) => (
    <Select
      key={`${e.id}-${e.status}`}
      aria-label={`Status for ${e.name}`}
      defaultValue={e.status}
      onChange={(ev) => setStatus(e.id, ev.target.value as EnquiryStatus)}
      className="mt-0 h-11 py-0 capitalize"
    >
      {statuses.map((s) => (
        <option key={s} value={s}>
          {s[0].toUpperCase() + s.slice(1)}
        </option>
      ))}
    </Select>
  );

  return (
    <div className="flex flex-col gap-5">
      <div role="group" aria-label="Filter by status" className="flex flex-wrap gap-2">
        {(["all", ...statuses] as Filter[]).map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-pill min-h-10 border px-4 text-sm font-medium capitalize transition-colors ${
              filter === f
                ? "bg-navy border-navy text-white"
                : "border-line text-navy bg-white hover:border-[#c9c2b4]"
            }`}
          >
            {f} <span className="opacity-70">({count(f)})</span>
          </button>
        ))}
      </div>

      {shown.length === 0 && <p className="text-muted">No {filter} enquiries.</p>}

      {/* Phones: cards */}
      <ul className="flex flex-col gap-3 md:hidden">
        {shown.map((e) => (
          <li key={e.id} className="rounded-card bg-mist flex flex-col gap-3 p-5">
            <div className="flex items-start justify-between gap-3">
              <Readiness readiness={e.readiness} />
              <span className="text-muted text-sm">{date(e.createdAt)}</span>
            </div>
            <div>
              <p className="text-navy text-lg font-semibold">{e.name}</p>
              {e.business && <p className="text-body text-sm">{e.business}</p>}
            </div>
            <p className="flex flex-wrap items-center gap-2 text-[15px]">
              <span className="font-medium">{nameOf(e.packageSlug)}</span>·
              <span>{formatNaira(e.budget)}</span>
              <BudgetBadge flag={e.budgetFlag} />
            </p>
            {e.message && <p className="text-body text-[15px] leading-relaxed">{e.message}</p>}
            <ContactLinks contact={e.contact} />
            {statusSelect(e)}
          </li>
        ))}
      </ul>

      {/* Desktop: table */}
      <div className="rounded-card border-line hidden overflow-x-auto border bg-white md:block">
        <table className="w-full text-left text-sm">
          <thead className="bg-navy text-white">
            <tr>
              {["Ready?", "Client", "Package and budget", "Message", "Contact", "Status"].map(
                (h) => (
                  <th key={h} className="p-3 font-semibold">
                    {h}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {shown.map((e) => (
              <tr key={e.id} className="border-line border-t align-top">
                <td className="p-3">
                  <Readiness readiness={e.readiness} />
                  <span className="text-muted mt-1 block">{date(e.createdAt)}</span>
                </td>
                <td className="p-3">
                  <span className="text-navy font-semibold">{e.name}</span>
                  {e.business && <span className="text-muted block">{e.business}</span>}
                </td>
                <td className="p-3">
                  {nameOf(e.packageSlug)} · {formatNaira(e.budget)}
                  <span className="mt-1 block">
                    <BudgetBadge flag={e.budgetFlag} />
                  </span>
                </td>
                <td className="text-body max-w-[320px] p-3 leading-relaxed">
                  {e.message || <span className="text-muted">No message</span>}
                </td>
                <td className="p-3">
                  <ContactLinks contact={e.contact} />
                </td>
                <td className="w-[150px] p-3">{statusSelect(e)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const date = (iso: string) =>
  new Date(iso).toLocaleDateString("en-NG", { day: "numeric", month: "short" });

/** Red = ready to pay, green = needs advice (call soon), yellow = just asking. */
function Readiness({ readiness }: { readiness: Enquiry["readiness"] }) {
  const o = readinessOptions.find((x) => x.value === readiness) ?? readinessOptions[2];
  return (
    <span className="text-navy flex items-center gap-2 font-medium whitespace-nowrap">
      <span aria-hidden="true" className={`size-3 flex-none rounded-full ${o.dot}`} />
      {o.label}
    </span>
  );
}

/** Phone numbers get Call and WhatsApp links; emails get a mail link. */
function ContactLinks({ contact }: { contact: string }) {
  const link = "text-blue underline underline-offset-4";
  if (contact.includes("@")) {
    return (
      <a href={`mailto:${contact}`} className={link}>
        {contact}
      </a>
    );
  }
  const digits = contact.replace(/\D/g, "");
  if (digits.length < 7) return <span>{contact}</span>;
  const intl = digits.startsWith("0") ? `234${digits.slice(1)}` : digits;
  return (
    <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
      <span className="text-navy">{contact}</span>
      <a href={`tel:+${intl}`} className={link}>
        Call
      </a>
      <a href={`https://wa.me/${intl}`} target="_blank" rel="noopener noreferrer" className={link}>
        WhatsApp
      </a>
    </span>
  );
}
