import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${siteConfig.name} and our approach to property moving.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-charcoal-900 sm:text-4xl">
        About {siteConfig.name}
      </h1>
      <p className="mt-6 text-charcoal-700">
        {siteConfig.name} started with a simple idea: moving day shouldn&apos;t
        be the most stressful day of the year. We built a team of vetted,
        professional movers and a booking process that respects your time —
        so you always know who&apos;s showing up, when, and what it will cost.
      </p>
      <p className="mt-4 text-charcoal-700">
        Today we help families and businesses relocate across town or across
        the region, backed by fully insured crews, transparent pricing, and a
        support team that answers the phone.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {[
          { stat: "10,000+", label: "Moves completed" },
          { stat: "4.9/5", label: "Average customer rating" },
          { stat: "100%", label: "Insured crews" },
        ].map((item) => (
          <div key={item.label} className="rounded-lg border border-charcoal-100 p-6 text-center">
            <p className="text-2xl font-bold text-charcoal-900">{item.stat}</p>
            <p className="mt-1 text-sm text-charcoal-700">{item.label}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-12 text-xl font-bold text-charcoal-900">Our Values</h2>
      <ul className="mt-4 space-y-3 text-charcoal-700">
        <li>
          <strong className="text-charcoal-900">Transparency —</strong> upfront
          pricing with no hidden fees.
        </li>
        <li>
          <strong className="text-charcoal-900">Care —</strong> every item
          handled like it&apos;s ours.
        </li>
        <li>
          <strong className="text-charcoal-900">Reliability —</strong> if we say
          we&apos;ll be there, we&apos;ll be there.
        </li>
      </ul>
    </div>
  );
}
