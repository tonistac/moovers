import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { LeadForm } from "@/components/LeadForm";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${siteConfig.name}.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-charcoal-900 sm:text-4xl">Contact Us</h1>
      <p className="mt-4 text-charcoal-700">
        Have a question before booking? Send us a message and we&apos;ll respond
        within one business day.
      </p>

      <div className="mt-10 grid gap-10 sm:grid-cols-2">
        <LeadForm type="contact" />

        <div className="space-y-4 text-charcoal-700">
          <div>
            <p className="text-sm font-semibold text-charcoal-900">Phone</p>
            <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
          </div>
          <div>
            <p className="text-sm font-semibold text-charcoal-900">Email</p>
            <p>{siteConfig.email}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-charcoal-900">Address</p>
            <p>{siteConfig.address}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-charcoal-900">Hours</p>
            <p>{siteConfig.hours}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
