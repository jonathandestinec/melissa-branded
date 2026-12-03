import { Container } from "@/components/ui";
import { EnquiriesTable } from "@/features/admin/enquiries-table";
import { LogoutButton } from "@/features/admin/logout-button";
import { PriceEditor } from "@/features/admin/price-editor";
import { hasDatabase } from "@/lib/db";
import { listEnquiries } from "@/lib/enquiries";
import { getPackages } from "@/lib/packages";

export const dynamic = "force-dynamic";

// Owner: workstream F (admin dashboard). Protected by src/middleware.ts.
export default async function AdminPage() {
  const [packages, enquiries] = await Promise.all([getPackages(), listEnquiries()]);
  const open = enquiries.filter((e) => e.status === "new" || e.status === "contacted");
  const stats = [
    { label: "New", value: enquiries.filter((e) => e.status === "new").length, dot: "bg-blue" },
    {
      label: "Ready to start",
      value: open.filter((e) => e.readiness === "ready").length,
      dot: "bg-[#d93025]",
    },
    {
      label: "Need advice",
      value: open.filter((e) => e.readiness === "needs_advice").length,
      dot: "bg-[#1e8e3e]",
    },
    { label: "Won", value: enquiries.filter((e) => e.status === "won").length, dot: "bg-ok" },
  ];
  return (
    <Container className="space-y-10 py-8 sm:space-y-12 sm:py-12">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-[32px] leading-tight sm:text-[40px]">Dashboard</h1>
        <LogoutButton />
      </div>
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((s) => (
          <li key={s.label} className="rounded-card bg-mist p-5">
            <p className="text-body flex items-center gap-2 text-sm">
              <span aria-hidden="true" className={`size-2.5 rounded-full ${s.dot}`} />
              {s.label}
            </p>
            <p className="text-navy mt-2 text-[32px] leading-none font-semibold tabular-nums">
              {s.value}
            </p>
          </li>
        ))}
      </ul>
      {!hasDatabase && (
        <p className="rounded-card bg-orange-soft text-warn p-4 text-sm">
          No database connected: showing the default prices and no enquiries. Set DATABASE_URL in
          .env.local.
        </p>
      )}
      <section>
        <h2 className="mb-4 text-[24px] leading-tight sm:text-[28px]">Starting prices</h2>
        <PriceEditor packages={packages} />
      </section>
      <section>
        <h2 className="mb-4 text-[24px] leading-tight sm:text-[28px]">Enquiries</h2>
        <EnquiriesTable enquiries={enquiries} packages={packages} />
      </section>
    </Container>
  );
}
