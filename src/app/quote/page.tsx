import type { Metadata } from "next";
import { LeadForm } from "@/components/LeadForm";

export const metadata: Metadata = {
  title: "Get a Quote",
  description: "Get an instant moving quote in under two minutes.",
};

export default function QuotePage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-charcoal-900 sm:text-4xl">
        Get an Instant Quote
      </h1>
      <p className="mt-4 text-charcoal-700">
        Tell us about your move and we&apos;ll send you a free estimate — no
        obligation.
      </p>
      <div className="mt-10">
        <LeadForm type="quote" />
      </div>
    </div>
  );
}
