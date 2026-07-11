import Link from "next/link";
import { services, siteConfig, testimonials } from "@/lib/site-config";

export default function HomePage() {
  return (
    <>
      <section className="bg-charcoal-50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-bold tracking-tight text-charcoal-900 sm:text-5xl">
              {siteConfig.tagline}
            </h1>
            <p className="mt-4 text-base text-charcoal-700 sm:text-lg">
              {siteConfig.description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/quote"
                className="rounded-md bg-coral-500 px-6 py-3 text-center font-semibold text-charcoal-900 hover:bg-coral-600"
              >
                Get an Instant Quote
              </Link>
              <Link
                href="/book"
                className="rounded-md border border-charcoal-500 px-6 py-3 text-center font-semibold text-charcoal-700 hover:bg-charcoal-100"
              >
                Book a Move
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal-900 sm:text-3xl">
          How It Works
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {[
            {
              step: "1",
              title: "Tell us about your move",
              body: "Share your origin, destination, and property size for an instant estimate.",
            },
            {
              step: "2",
              title: "Pick a date",
              body: "Choose a date and time slot that works for you — we'll confirm within the hour.",
            },
            {
              step: "3",
              title: "We handle the rest",
              body: "Our vetted crew arrives on time and takes care of your belongings.",
            },
          ].map((item) => (
            <div key={item.step} className="rounded-lg border border-charcoal-100 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-charcoal-500 font-bold text-white">
                {item.step}
              </div>
              <p className="mt-4 font-semibold text-charcoal-900">{item.title}</p>
              <p className="mt-2 text-sm text-charcoal-700">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-charcoal-900">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Our Services
            </h2>
            <Link href="/services" className="text-sm font-semibold text-coral-400 hover:text-coral-500">
              View all →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <div key={service.slug} className="rounded-lg bg-charcoal-700 p-6">
                <p className="font-semibold text-white">{service.title}</p>
                <p className="mt-2 text-sm text-charcoal-100">{service.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal-900 sm:text-3xl">
          What Our Customers Say
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.author} className="rounded-lg border border-charcoal-100 p-6">
              <blockquote className="text-sm text-charcoal-700">“{t.quote}”</blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-charcoal-900">
                {t.author}
                <span className="block font-normal text-charcoal-500">{t.location}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="rounded-lg bg-coral-500 px-6 py-10 text-center sm:px-12">
          <h2 className="text-2xl font-bold text-charcoal-900 sm:text-3xl">
            Ready to move?
          </h2>
          <p className="mt-2 text-charcoal-900">
            Get a free instant quote in under two minutes.
          </p>
          <Link
            href="/quote"
            className="mt-6 inline-block rounded-md bg-charcoal-900 px-6 py-3 font-semibold text-white hover:bg-charcoal-700"
          >
            Get an Instant Quote
          </Link>
        </div>
      </section>
    </>
  );
}
