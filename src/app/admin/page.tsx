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
  return (
    <Container className="space-y-12 py-12">
      <div className="flex items-center justify-between">
        <h1 className="text-[40px] leading-tight">Dashboard</h1>
        <LogoutButton />
      </div>
      {!hasDatabase && (
        <p className="rounded-card bg-orange-soft text-warn p-4 text-sm">
          No database connected: showing sample prices and no enquiries. Set DATABASE_URL in
          .env.local.
        </p>
      )}
      <section>
        <h2 className="mb-4 text-[28px] leading-tight">Starting prices</h2>
        <PriceEditor packages={packages} />
      </section>
      <section>
        <h2 className="mb-4 text-[28px] leading-tight">Enquiries</h2>
        <EnquiriesTable enquiries={enquiries} packages={packages} />
      </section>
    </Container>
  );
}
