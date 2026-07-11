# Els Movers Redesign — Design Spec

## Context

The site (currently branded "Meb Mover") needs a rebrand to **Els Movers**, a
visual refresh for readability and a cleaner theme, and two functional
additions: a researched pricing page and a real availability calendar for the
booking flow. This spec covers all of it as one cohesive change to the
existing Next.js + Supabase site.

The existing `property_size` dropdown (studio/1br/2br/3br/house/office) in
`LeadForm` is **unchanged** — an earlier draft of this spec proposed replacing
it with Apartment/Full Duplex/Townhouse + room-count fields; that's been
dropped per your explicit instruction to keep the current dropdown as-is.
The pricing page (section 2) is keyed off the existing `property_size`
options rather than a new property-type model.

## 1. Rebrand + Theme

- `siteConfig.name` → `"Els Movers"` (propagates everywhere via existing
  usage — header, footer, metadata, page copy). Update `email` placeholder to
  match (`hello@elsmovers.example`).
- **Font bug fix**: `src/app/globals.css` currently sets
  `body { font-family: Arial, Helvetica, sans-serif; }`, which silently
  overrides the Geist font already loaded via `next/font` in
  `src/app/layout.tsx`. Change `body` to use the `font-sans` Tailwind utility
  (which resolves to the `--font-sans` theme token, i.e. Geist) so the
  intended font actually renders.
- **New palette** — charcoal + coral, replacing the current
  `--color-brand-*` (navy) / `--color-accent-*` (amber) tokens in
  `globals.css`:
  - `--color-charcoal-50` `#f7f7f6` (page background tint)
  - `--color-charcoal-100` `#ececea`
  - `--color-charcoal-500` `#57534e` (secondary text)
  - `--color-charcoal-700` `#3a3733` (body text)
  - `--color-charcoal-900` `#211f1c` (headings, dark sections)
  - `--color-coral-400` `#ff9478`
  - `--color-coral-500` `#fb6f52` (primary CTA)
  - `--color-coral-600` `#e2543a` (CTA hover)
  - Same variable naming pattern as today (`brand-*` → `charcoal-*`,
    `accent-*` → `coral-*`) so every component that currently references
    `bg-brand-900`, `text-brand-700`, `bg-accent-500`, etc. gets a
    mechanical find-replace to `charcoal-*` / `coral-*`.
- **Remove the OS dark-mode auto-switch**: delete the
  `@media (prefers-color-scheme: dark)` block in `globals.css`. Today it
  flips `--background`/`--foreground` to near-black based on the visitor's
  OS setting while every section's colors (`bg-charcoal-50`, `bg-white`,
  `bg-charcoal-900` cards) stay hardcoded for light mode — producing a
  broken, half-dark layout for anyone on a dark-mode OS. Ship one consistent
  light theme only.

## 2. Pricing page

New route `src/app/pricing/page.tsx`, linked from `siteConfig.nav`. Shows a
table of estimated cost **ranges** keyed by the existing `property_size`
options (`studio`, `1br`, `2br`, `3br`, `house`, `office`), framed explicitly
as estimates with a CTA to `/quote` for an exact number.

Figures below are synthesized from 2026 industry research (national-average
local-move pricing across multiple moving-company and moving-cost-guide
sites — see Sources). Office/commercial moves aren't comparable to a
room count, so that row is a "custom quote" pointer instead of a range.
These are the numbers to hardcode into `src/lib/site-config.ts` (e.g. a
`pricingTable` export, keyed the same way as `propertySizes`) and render in
the page:

| Property size | Estimated cost |
|---|---|
| Studio | $500 – $800 |
| 1 Bedroom | $700 – $1,100 |
| 2 Bedroom | $1,100 – $1,600 |
| 3 Bedroom | $1,600 – $2,300 |
| House (4+ Bedroom) | $2,000 – $3,200 |
| Office / Commercial | Custom quote — priced by square footage and equipment |

Page also includes a short note on what's included (loading, transport,
unloading, basic furniture protection) and what can add to the cost (stairs,
long carry distances, packing service, specialty items) — sourced from the
same research.

**Sources**: [ConsumerAffairs](https://www.consumeraffairs.com/movers/how-much-do-movers-cost.html),
[Forbes Home](https://www.forbes.com/home-improvement/moving-services/movers-and-packers-cost/),
[iMoving](https://www.imoving.com/blog/before-your-move/cost-to-move-an-apartment/),
[MoveBuddha](https://www.movebuddha.com/moving-cost-calculator/),
[Extra Space](https://www.extraspace.com/moving/guides/trends/how-much-do-movers-cost/).

## 3. Availability calendar

New `src/components/AvailabilityCalendar.tsx` (client component), used only
on `/book` (the `booking` lead type), replacing the native
`<input type="date">` for that type in `LeadForm`. `/quote` keeps the plain
date input — quotes are estimates, not scheduled commitments.

Behavior:
- Month grid with prev/next navigation (custom-built, no new dependency)
- Past dates and **Sundays disabled** (not selectable — business is closed)
- Each selectable date shows a small badge with the count of existing
  bookings for that date (informational only — **never blocks selection**,
  per your answer)
- Selecting a date sets a hidden `preferred_date` form field, same as today,
  so the rest of the submit flow (`submitLead` server action) is unchanged

**Data access for booking counts**: `leads` currently has no SELECT policy
for the `anon` role at all (by design — admin-only reads). To show counts to
anonymous visitors without exposing any customer data, add a Postgres view
via a new migration, `supabase/migrations/0002_booking_counts.sql` (this
migration is now just the view — no other schema changes are needed since
`property_size` is unchanged):

```sql
create view booking_counts as
select preferred_date, count(*) as count
from leads
where type = 'booking' and preferred_date is not null
group by preferred_date;

grant select on booking_counts to anon;
```

Note: `security_invoker` is intentionally omitted. `leads` has RLS enabled
with no `anon` SELECT policy, so a `security_invoker` view would enforce the
querying role's RLS and silently return zero rows for anonymous visitors.
Without it, the view runs with the view owner's privileges and aggregates
across all bookings regardless of the querying role — safe here since the
view only ever exposes a date and a count, never PII. (See
`supabase/migrations/0003_booking_counts_security_definer.sql`, which
corrects the original `0002_booking_counts.sql` migration.)

The view only ever exposes a date and a count — no names, emails, or
addresses. `AvailabilityCalendar` fetches this via a small server component
wrapper (`src/app/book/page.tsx` fetches counts server-side via
`createClient()` and passes them as a prop — no new client-side Supabase
calls needed since the browser client already exists for other purposes,
but this path doesn't require auth either way since it's an anon-readable
view).

## Non-goals

- No changes to admin auth, lead status workflow, or the `/contact` form.
- No changes to the `property_size` field, its options, or the `leads`
  table's existing columns — this iteration keeps that as-is. (`LeadForm`
  itself does change, per section 3, to swap the plain date input for
  `AvailabilityCalendar` on the `booking` type only.)
- No enforcement of booking capacity — the calendar is informational only.
- No packing/storage pricing calculator — pricing page covers moving labor
  only, matching the existing `services` list's "Packing & Unpacking" and
  "Storage Solutions" as separately-quoted add-ons (a line noting this will
  be added to the pricing page).

## Testing

- No changes needed to `LeadForm.test.tsx` for form fields (`property_size`
  is untouched); existing tests should keep passing unmodified.
- New test for `AvailabilityCalendar`: renders a month grid, disables past
  dates and Sundays, shows booking-count badges from a mocked counts prop.
- New test for the pricing page: renders the table with all six
  `property_size` rows and a link to `/quote`.
