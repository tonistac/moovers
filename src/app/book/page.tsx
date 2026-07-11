import type { Metadata } from "next";
import { LeadForm } from "@/components/LeadForm";

export const metadata: Metadata = {
  title: "Book a Move",
  description: "Book your moving date and time slot online.",
};

export default function BookPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-charcoal-900 sm:text-4xl">
        Book Your Move
      </h1>
      <p className="mt-4 text-charcoal-700">
        Pick your move date and time — we&apos;ll call within the hour to confirm
        details and pricing.
      </p>
      <div className="mt-10">
        <LeadForm type="booking" />
      </div>
    </div>
  );
}
