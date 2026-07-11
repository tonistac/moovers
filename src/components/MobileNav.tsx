"use client";

import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

type MobileNavProps = {
  open: boolean;
  onLinkClick: () => void;
};

export function MobileNav({ open, onLinkClick }: MobileNavProps) {
  if (!open) return null;

  return (
    <div className="md:hidden border-t border-charcoal-100 bg-white">
      <nav className="flex flex-col px-4 py-3">
        {siteConfig.nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onLinkClick}
            className="py-3 text-base font-medium text-charcoal-900 border-b border-charcoal-50 last:border-none"
          >
            {item.label}
          </Link>
        ))}
        <Link
          href="/quote"
          onClick={onLinkClick}
          className="mt-4 rounded-md bg-coral-500 px-4 py-3 text-center font-semibold text-charcoal-900"
        >
          Get a Quote
        </Link>
      </nav>
    </div>
  );
}
