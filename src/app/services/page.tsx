import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Services",
  description: "Residential moving, commercial moving, packing, and storage services.",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-charcoal-900 sm:text-4xl">Services</h1>
      <p className="mt-4 max-w-2xl text-charcoal-700">
        Whatever the size of your move, we have a service to match — from a
        single room to a full commercial relocation.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {services.map((service) => (
          <div key={service.slug} id={service.slug} className="rounded-lg border border-charcoal-100 p-6">
            <h2 className="text-xl font-semibold text-charcoal-900">{service.title}</h2>
            <p className="mt-2 text-charcoal-700">{service.summary}</p>
            <ul className="mt-4 space-y-2 text-sm text-charcoal-700">
              {service.details.map((detail) => (
                <li key={detail} className="flex gap-2">
                  <span aria-hidden className="text-coral-600">✓</span>
                  {detail}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-lg bg-charcoal-50 p-8 text-center">
        <h2 className="text-xl font-bold text-charcoal-900">
          Not sure which service you need?
        </h2>
        <p className="mt-2 text-charcoal-700">
          Get an instant quote and we&apos;ll recommend the right plan for your move.
        </p>
        <Link
          href="/quote"
          className="mt-6 inline-block rounded-md bg-coral-500 px-6 py-3 font-semibold text-charcoal-900 hover:bg-coral-400"
        >
          Get an Instant Quote
        </Link>
      </div>
    </div>
  );
}
