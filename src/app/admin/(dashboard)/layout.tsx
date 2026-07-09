import Link from "next/link";
import { logout } from "@/app/admin/actions";

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex items-center justify-between border-b border-brand-100 pb-4">
        <Link href="/admin" className="text-lg font-bold text-brand-900">
          Admin Dashboard
        </Link>
        <form action={logout}>
          <button
            type="submit"
            className="text-sm font-medium text-brand-700 hover:text-brand-900"
          >
            Log out
          </button>
        </form>
      </div>
      <div className="mt-8">{children}</div>
    </div>
  );
}
