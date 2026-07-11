import type { Metadata } from "next";
import Link from "next/link";
import { pricingTable, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Pricing",
  description: `Estimated moving costs from ${siteConfig.name} by property size.`,
};

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-charcoal-900 sm:text-4xl">
        Pricing
      </h1>
      <p className="mt-4 text-charcoal-700">
        Estimated costs based on typical local moving rates. Your exact price
        depends on distance, access (stairs, long carries), and any add-on
        services — get an instant quote for a firm number.
      </p>

      <div className="mt-10 overflow-x-auto rounded-lg border border-charcoal-100">
        <table className="w-full min-w-[480px] text-left text-sm">
          <thead className="bg-charcoal-50 text-charcoal-900">
            <tr>
              <th className="px-4 py-3 font-semibold">Property size</th>
              <th className="px-4 py-3 font-semibold">Estimated cost</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-charcoal-100">
            {pricingTable.map((row) => (
              <tr key={row.value}>
                <td className="px-4 py-3 text-charcoal-900">{row.label}</td>
                <td className="px-4 py-3 text-charcoal-700">{row.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 space-y-2 text-sm text-charcoal-700">
        <p>
          <strong className="text-charcoal-900">Included:</strong> loading,
          transport, unloading, and basic furniture protection.
        </p>
        <p>
          <strong className="text-charcoal-900">May add to cost:</strong>{" "}
          stairs or long carry distances, full packing service, and
          specialty/high-value items.
        </p>
      </div>

      <div className="mt-10 rounded-lg bg-charcoal-50 p-8 text-center">
        <h2 className="text-xl font-bold text-charcoal-900">
          Want an exact price?
        </h2>
        <p className="mt-2 text-charcoal-700">
          Get an instant quote in under two minutes.
        </p>
        <Link
          href="/quote"
          className="mt-6 inline-block rounded-md bg-coral-500 px-6 py-3 font-semibold text-charcoal-900 hover:bg-coral-600"
        >
          Get an Instant Quote
        </Link>
      </div>
    </div>
  );
}
