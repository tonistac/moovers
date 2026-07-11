import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="mt-auto bg-charcoal-900 text-charcoal-50">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <p className="text-lg font-bold text-white">{siteConfig.name}</p>
            <p className="mt-2 text-sm text-charcoal-100">{siteConfig.tagline}</p>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Company</p>
            <ul className="mt-3 space-y-2 text-sm">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-charcoal-100 hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Get Started</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/quote" className="text-charcoal-100 hover:text-white">
                  Get a Quote
                </Link>
              </li>
              <li>
                <Link href="/book" className="text-charcoal-100 hover:text-white">
                  Book a Move
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Contact</p>
            <ul className="mt-3 space-y-2 text-sm text-charcoal-100">
              <li>
                <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
              </li>
              <li>{siteConfig.email}</li>
              <li>{siteConfig.address}</li>
              <li>{siteConfig.hours}</li>
            </ul>
          </div>
        </div>

        <p className="mt-10 border-t border-charcoal-700 pt-6 text-xs text-charcoal-100">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
