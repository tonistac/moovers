import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { updateLeadStatus } from "@/app/admin/actions";
import { leadStatuses } from "@/lib/lead-status";

export default async function LeadDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: lead } = await supabase
    .from("leads")
    .select("*")
    .eq("id", id)
    .single();

  if (!lead) notFound();

  const updateStatus = updateLeadStatus.bind(null, lead.id);

  const fields: [string, string | null][] = [
    ["Email", lead.email],
    ["Phone", lead.phone],
    ["Moving from", lead.origin_address],
    ["Moving to", lead.destination_address],
    ["Property size", lead.property_size],
    ["Preferred date", lead.preferred_date],
    ["Time slot", lead.preferred_time_slot],
    ["Message", lead.message],
  ];

  return (
    <div>
      <Link href="/admin" className="text-sm font-medium text-charcoal-700 hover:text-charcoal-900">
        ← Back to leads
      </Link>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-charcoal-900">{lead.name}</h1>
          <p className="text-sm capitalize text-charcoal-700">{lead.type} request</p>
        </div>

        <form action={updateStatus} className="flex items-center gap-2">
          <select
            name="status"
            defaultValue={lead.status}
            className="rounded-md border border-charcoal-100 px-3 py-2 text-sm capitalize"
          >
            {leadStatuses.map((status) => (
              <option key={status} value={status} className="capitalize">
                {status}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="rounded-md bg-charcoal-900 px-4 py-2 text-sm font-semibold text-white hover:bg-charcoal-700"
          >
            Update
          </button>
        </form>
      </div>

      <dl className="mt-8 grid gap-6 sm:grid-cols-2">
        {fields
          .filter(([, value]) => Boolean(value))
          .map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm font-semibold text-charcoal-900">{label}</dt>
              <dd className="mt-1 text-charcoal-700">{value}</dd>
            </div>
          ))}
      </dl>

      <p className="mt-8 text-xs text-charcoal-500">
        Submitted {new Date(lead.created_at).toLocaleString()}
      </p>
    </div>
  );
}
