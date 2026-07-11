import type { Metadata } from "next";
import { LeadForm } from "@/components/LeadForm";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Book a Move",
  description: "Book your moving date and time slot online.",
};

export default async function BookPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("booking_counts")
    .select("preferred_date, count");

  if (error) console.error("Failed to load booking counts:", error);

  const bookingCounts: Record<string, number> = {};
  for (const row of data ?? []) {
    if (row.preferred_date) bookingCounts[row.preferred_date] = row.count;
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-charcoal-900 sm:text-4xl">
        Book Your Move
      </h1>
      <p className="mt-4 text-charcoal-700">
        Pick your move date and time — we&apos;ll call within the hour to
        confirm details and pricing.
      </p>
      <div className="mt-10">
        <LeadForm type="booking" bookingCounts={bookingCounts} />
      </div>
    </div>
  );
}
