import Link from "next/link";

export type Lead = {
  id: string;
  type: string;
  name: string;
  email: string;
  phone: string | null;
  status: string;
  preferred_date: string | null;
  created_at: string;
};

const statusColors: Record<string, string> = {
  new: "bg-brand-100 text-brand-900",
  contacted: "bg-accent-400/40 text-brand-900",
  scheduled: "bg-brand-500 text-white",
  completed: "bg-green-600 text-white",
  cancelled: "bg-red-100 text-red-700",
};

export function LeadsTable({ leads }: { leads: Lead[] }) {
  if (leads.length === 0) {
    return (
      <p className="rounded-lg border border-brand-100 p-6 text-brand-700">
        No leads yet.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-brand-100">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="bg-brand-50 text-brand-900">
          <tr>
            <th className="px-4 py-3 font-semibold">Name</th>
            <th className="px-4 py-3 font-semibold">Type</th>
            <th className="px-4 py-3 font-semibold">Contact</th>
            <th className="px-4 py-3 font-semibold">Date</th>
            <th className="px-4 py-3 font-semibold">Status</th>
            <th className="px-4 py-3 font-semibold">Submitted</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-brand-100">
          {leads.map((lead) => (
            <tr key={lead.id} className="hover:bg-brand-50/50">
              <td className="px-4 py-3">
                <Link
                  href={`/admin/leads/${lead.id}`}
                  className="font-medium text-brand-900 hover:underline"
                >
                  {lead.name}
                </Link>
              </td>
              <td className="px-4 py-3 capitalize text-brand-700">{lead.type}</td>
              <td className="px-4 py-3 text-brand-700">
                <div>{lead.email}</div>
                {lead.phone && <div>{lead.phone}</div>}
              </td>
              <td className="px-4 py-3 text-brand-700">
                {lead.preferred_date ?? "—"}
              </td>
              <td className="px-4 py-3">
                <span
                  className={`inline-block rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                    statusColors[lead.status] ?? "bg-brand-100 text-brand-900"
                  }`}
                >
                  {lead.status}
                </span>
              </td>
              <td className="px-4 py-3 text-brand-500">
                {new Date(lead.created_at).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
