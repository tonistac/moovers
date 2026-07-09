import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { LeadsTable } from "@/components/LeadsTable";

const typeFilters = [
  { label: "All", value: undefined },
  { label: "Quotes", value: "quote" },
  { label: "Bookings", value: "booking" },
  { label: "Contact", value: "contact" },
] as const;

export default async function AdminDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type } = await searchParams;

  const supabase = await createClient();
  let query = supabase
    .from("leads")
    .select("id, type, name, email, phone, status, preferred_date, created_at")
    .order("created_at", { ascending: false });

  if (type) {
    query = query.eq("type", type);
  }

  const { data: leads } = await query;

  return (
    <div>
      <h1 className="text-2xl font-bold text-brand-900">Leads</h1>

      <div className="mt-4 flex flex-wrap gap-2">
        {typeFilters.map((filter) => {
          const href = filter.value ? `/admin?type=${filter.value}` : "/admin";
          const active = (type ?? undefined) === filter.value;
          return (
            <Link
              key={filter.label}
              href={href}
              className={`rounded-full px-4 py-1.5 text-sm font-medium ${
                active
                  ? "bg-brand-900 text-white"
                  : "bg-brand-50 text-brand-700 hover:bg-brand-100"
              }`}
            >
              {filter.label}
            </Link>
          );
        })}
      </div>

      <div className="mt-6">
        <LeadsTable leads={leads ?? []} />
      </div>
    </div>
  );
}
