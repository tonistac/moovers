# Els Movers Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebrand the site to "Els Movers" with a readable font and a clean charcoal/coral theme, add a researched pricing page, and give the booking flow a real availability calendar.

**Architecture:** Next.js 16 App Router site backed by Supabase (Postgres + Auth). Theme change is a CSS-token rename plus a mechanical class rename across existing components. Pricing is static content driven by `site-config.ts`. The calendar is a new client component fed booking counts from a new anon-readable Postgres view, wired into the existing `LeadForm`/`submitLead` flow with no changes to unrelated fields (`property_size` stays exactly as-is).

**Tech Stack:** Next.js 16 (App Router, TypeScript), Tailwind CSS v4, Supabase (`@supabase/ssr`, `@supabase/supabase-js`), Vitest + React Testing Library.

## Global Constraints

- Project root: `/Users/chioak/AIproject/moovers`. Supabase project id: `qzggxgmejgwbvdnazarm`.
- `property_size` field, its options, and the `leads` table's existing columns are unchanged — do not touch them.
- No enforcement of booking capacity — the calendar shows counts, never blocks a date.
- Sundays and past dates are disabled in the calendar; today's date itself is bookable.
- Brand tokens: `--color-charcoal-50 #f7f7f6`, `--color-charcoal-100 #ececea`, `--color-charcoal-500 #57534e`, `--color-charcoal-700 #3a3733`, `--color-charcoal-900 #211f1c`, `--color-coral-400 #ff9478`, `--color-coral-500 #fb6f52`, `--color-coral-600 #e2543a`.
- Every task ends with `npm run build` (or the task's specific test command) passing before commit.

---

### Task 1: Rebrand theme tokens, fix font bug, apply across all components

**Files:**
- Modify: `src/app/globals.css`
- Modify (mechanical rename only, via command in Step 1): `src/app/page.tsx`, `src/app/contact/page.tsx`, `src/app/quote/page.tsx`, `src/app/book/page.tsx`, `src/app/services/page.tsx`, `src/app/about/page.tsx`, `src/app/admin/login/page.tsx`, `src/app/admin/(dashboard)/layout.tsx`, `src/app/admin/(dashboard)/page.tsx`, `src/app/admin/(dashboard)/leads/[id]/page.tsx`, `src/components/LeadForm.tsx`, `src/components/LeadsTable.tsx`, `src/components/Header.tsx`, `src/components/MobileNav.tsx`, `src/components/Footer.tsx`

**Interfaces:**
- Produces: Tailwind utility classes `charcoal-{50,100,500,700,900}` and `coral-{400,500,600}` available everywhere via `@theme inline` in `globals.css`. All later tasks (2–7) use these class names, not `brand-*`/`accent-*`.

- [ ] **Step 1: Verify old tokens are still present (sanity check before renaming)**

Run:
```bash
grep -rlE -- '-(brand|accent)-' src --include='*.tsx' --include='*.ts' --include='*.css' | wc -l
```
Expected: `16` (15 component/page files + `globals.css`)

- [ ] **Step 2: Mechanically rename `-brand-` → `-charcoal-` and `-accent-` → `-coral-` across the whole source tree**

Run:
```bash
perl -pi -e 's/-brand-/-charcoal-/g; s/-accent-/-coral-/g' $(grep -rlE -- '-(brand|accent)-' src --include='*.tsx' --include='*.ts' --include='*.css')
```

This renames both the CSS custom property names in `globals.css` (e.g. `--color-brand-50` → `--color-charcoal-50`) and every Tailwind utility class in components (e.g. `bg-brand-900` → `bg-charcoal-900`, `hover:bg-accent-400` → `hover:bg-coral-400`) in one pass, since the substring pattern is identical in both contexts.

- [ ] **Step 3: Verify the rename left no old tokens behind**

Run:
```bash
grep -rlE -- '-(brand|accent)-' src --include='*.tsx' --include='*.ts' --include='*.css' | wc -l
```
Expected: `0`

- [ ] **Step 4: Update the actual color values, fix the font bug, and remove the OS dark-mode auto-switch**

Read `src/app/globals.css` first (Step 2 already renamed the variable names; this step changes their values and two other things). Replace its full contents with:

```css
@import "tailwindcss";

:root {
  --background: #ffffff;
  --foreground: #211f1c;

  /* Brand palette — swap these to rebrand the whole site */
  --color-charcoal-50: #f7f7f6;
  --color-charcoal-100: #ececea;
  --color-charcoal-500: #57534e;
  --color-charcoal-700: #3a3733;
  --color-charcoal-900: #211f1c;
  --color-coral-400: #ff9478;
  --color-coral-500: #fb6f52;
  --color-coral-600: #e2543a;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);

  --color-charcoal-50: var(--color-charcoal-50);
  --color-charcoal-100: var(--color-charcoal-100);
  --color-charcoal-500: var(--color-charcoal-500);
  --color-charcoal-700: var(--color-charcoal-700);
  --color-charcoal-900: var(--color-charcoal-900);
  --color-coral-400: var(--color-coral-400);
  --color-coral-500: var(--color-coral-500);
  --color-coral-600: var(--color-coral-600);
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-sans), Arial, Helvetica, sans-serif;
}
```

Note what changed versus the renamed-but-unedited file: `--foreground` is now `#211f1c` (matches `charcoal-900`, was `#171717`); the six color values now match the palette in Global Constraints (was still the old blue/amber hex values after Step 2's pure rename); the `@media (prefers-color-scheme: dark)` block is gone; `body`'s `font-family` now leads with `var(--font-sans)` (Geist, loaded in `layout.tsx`) instead of hardcoded `Arial, Helvetica, sans-serif` as the first choice.

- [ ] **Step 5: Confirm the build still succeeds and existing tests still pass**

Run: `npm run build`
Expected: `✓ Compiled successfully` and all routes listed with no errors.

Run: `npm run test`
Expected: `Test Files  2 passed (2)` / `Tests  5 passed (5)` (same counts as before — this task doesn't add tests, it's a pure visual rename).

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "refactor: rebrand theme to charcoal/coral, fix font and dark-mode bugs"
```

---

### Task 2: Rebrand name to "Els Movers"

**Files:**
- Modify: `src/lib/site-config.ts:1-9`
- Modify: `README.md`

**Interfaces:**
- Consumes: nothing new.
- Produces: `siteConfig.name === "Els Movers"`, `siteConfig.email === "hello@elsmovers.example"`. Every later task's page copy renders through `siteConfig`, so no other file needs a manual name edit.

- [ ] **Step 1: Update site-config.ts**

In `src/lib/site-config.ts`, change:

```ts
  name: "Meb Mover",
```
to:
```ts
  name: "Els Movers",
```

and change:
```ts
  email: "hello@mebmover.example",
```
to:
```ts
  email: "hello@elsmovers.example",
```

- [ ] **Step 2: Update README.md**

Run:
```bash
grep -n "Meb Mover\|mebmover" README.md
```
Replace every occurrence of `Meb Mover` with `Els Movers` and `mebmover` with `elsmovers` in `README.md` (same pattern as the earlier Haven Movers → Meb Mover rename: the title line and the intro paragraph).

- [ ] **Step 3: Verify no old name remains and the site still builds**

Run:
```bash
grep -rl "Meb Mover\|mebmover" src README.md | wc -l
```
Expected: `0`

Run: `npm run build`
Expected: `✓ Compiled successfully`, all routes present.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "rebrand: rename site to Els Movers"
```

---

### Task 3: Pricing page

**Files:**
- Modify: `src/lib/site-config.ts` (add `pricingTable` export, add nav entry)
- Create: `src/app/pricing/page.tsx`
- Test: `src/app/pricing/page.test.tsx`

**Interfaces:**
- Consumes: `siteConfig`, `propertySizes` pattern from `src/lib/site-config.ts` (existing).
- Produces: `pricingTable: { value: string; label: string; price: string }[]` exported from `src/lib/site-config.ts`, consumed by `src/app/pricing/page.tsx`.

- [ ] **Step 1: Write the failing test**

Create `src/app/pricing/page.test.tsx`:

```tsx
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import PricingPage from "@/app/pricing/page";

describe("PricingPage", () => {
  it("renders all six property size rows", () => {
    render(<PricingPage />);
    expect(screen.getByText("Studio")).toBeInTheDocument();
    expect(screen.getByText("1 Bedroom")).toBeInTheDocument();
    expect(screen.getByText("2 Bedroom")).toBeInTheDocument();
    expect(screen.getByText("3 Bedroom")).toBeInTheDocument();
    expect(screen.getByText("House (4+ Bedroom)")).toBeInTheDocument();
    expect(screen.getByText("Office / Commercial")).toBeInTheDocument();
  });

  it("links to the quote page", () => {
    render(<PricingPage />);
    expect(
      screen.getByRole("link", { name: /get an instant quote/i })
    ).toHaveAttribute("href", "/quote");
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/app/pricing/page.test.tsx`
Expected: FAIL — `Cannot find module '@/app/pricing/page'`

- [ ] **Step 3: Add pricingTable and nav entry to site-config.ts**

In `src/lib/site-config.ts`, add `"Pricing"` to `siteConfig.nav` right after `"Services"`:

```ts
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
```

Then add this export after `propertySizes`:

```ts
export const pricingTable = [
  { value: "studio", label: "Studio", price: "$500 – $800" },
  { value: "1br", label: "1 Bedroom", price: "$700 – $1,100" },
  { value: "2br", label: "2 Bedroom", price: "$1,100 – $1,600" },
  { value: "3br", label: "3 Bedroom", price: "$1,600 – $2,300" },
  { value: "house", label: "House (4+ Bedroom)", price: "$2,000 – $3,200" },
  {
    value: "office",
    label: "Office / Commercial",
    price: "Custom quote — priced by square footage and equipment",
  },
] as const;
```

- [ ] **Step 4: Create the pricing page**

Create `src/app/pricing/page.tsx`:

```tsx
import type { Metadata } from "next";
import Link from "next/link";
import { pricingTable, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Pricing",
  description: `Estimated moving costs from ${siteConfig.name} by property size.`,
};

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-charcoal-900 sm:text-4xl">
        Pricing
      </h1>
      <p className="mt-4 text-charcoal-700">
        Estimated costs based on typical local moving rates. Your exact price
        depends on distance, access (stairs, long carries), and any add-on
        services — get an instant quote for a firm number.
      </p>

      <div className="mt-10 overflow-x-auto rounded-lg border border-charcoal-100">
        <table className="w-full min-w-[480px] text-left text-sm">
          <thead className="bg-charcoal-50 text-charcoal-900">
            <tr>
              <th className="px-4 py-3 font-semibold">Property size</th>
              <th className="px-4 py-3 font-semibold">Estimated cost</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-charcoal-100">
            {pricingTable.map((row) => (
              <tr key={row.value}>
                <td className="px-4 py-3 text-charcoal-900">{row.label}</td>
                <td className="px-4 py-3 text-charcoal-700">{row.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 space-y-2 text-sm text-charcoal-700">
        <p>
          <strong className="text-charcoal-900">Included:</strong> loading,
          transport, unloading, and basic furniture protection.
        </p>
        <p>
          <strong className="text-charcoal-900">May add to cost:</strong>{" "}
          stairs or long carry distances, full packing service, and
          specialty/high-value items.
        </p>
      </div>

      <div className="mt-10 rounded-lg bg-charcoal-50 p-8 text-center">
        <h2 className="text-xl font-bold text-charcoal-900">
          Want an exact price?
        </h2>
        <p className="mt-2 text-charcoal-700">
          Get an instant quote in under two minutes.
        </p>
        <Link
          href="/quote"
          className="mt-6 inline-block rounded-md bg-coral-500 px-6 py-3 font-semibold text-charcoal-900 hover:bg-coral-600"
        >
          Get an Instant Quote
        </Link>
      </div>
    </div>
  );
}
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npx vitest run src/app/pricing/page.test.tsx`
Expected: PASS (2 tests)

- [ ] **Step 6: Commit**

```bash
git add src/lib/site-config.ts src/app/pricing/page.tsx src/app/pricing/page.test.tsx
git commit -m "feat: add pricing page with researched cost estimates"
```

---

### Task 4: Supabase migration for booking counts

**Files:**
- Create: `supabase/migrations/0002_booking_counts.sql`

**Interfaces:**
- Produces: a `booking_counts` view (columns: `preferred_date date`, `count bigint`) selectable by the `anon` Postgres role. Task 6 selects from this view.

- [ ] **Step 1: Create the migration file**

Create `supabase/migrations/0002_booking_counts.sql`:

```sql
create view booking_counts
with (security_invoker = true) as
select preferred_date, count(*) as count
from leads
where type = 'booking' and preferred_date is not null
group by preferred_date;

grant select on booking_counts to anon;
```

- [ ] **Step 2: Apply the migration to the live Supabase project**

Use the `mcp__supabase__apply_migration` tool with:
- `project_id`: `qzggxgmejgwbvdnazarm`
- `name`: `booking_counts_view`
- `query`: the exact SQL from Step 1

Expected: `{"success": true}`

- [ ] **Step 3: Verify anon can read the view and it only exposes date+count**

Use the `mcp__supabase__execute_sql` tool with `project_id: qzggxgmejgwbvdnazarm` and query:
```sql
select column_name from information_schema.columns where table_name = 'booking_counts';
```
Expected: exactly two rows, `preferred_date` and `count`.

Then verify the anon grant with:
```sql
select has_table_privilege('anon', 'public.booking_counts', 'SELECT') as can_read;
```
Expected: `can_read: true`

- [ ] **Step 4: Commit**

```bash
git add supabase/migrations/0002_booking_counts.sql
git commit -m "feat: add booking_counts view for public availability lookups"
```

---

### Task 5: AvailabilityCalendar component

**Files:**
- Create: `src/components/AvailabilityCalendar.tsx`
- Test: `src/components/AvailabilityCalendar.test.tsx`

**Interfaces:**
- Consumes: nothing from other new-in-this-plan files (pure, self-contained component).
- Produces: `AvailabilityCalendar({ name, counts }: { name: string; counts: Record<string, number> })` — a client component rendering a month grid plus a `<input type="hidden" name={name}>` holding the selected `"YYYY-MM-DD"` string (empty string until a date is picked). Task 6 imports this component and reads the same hidden-input pattern that every other `LeadForm` field already uses (plain `FormData` read by `submitLead`).

- [ ] **Step 1: Write the failing tests**

Create `src/components/AvailabilityCalendar.test.tsx`:

```tsx
import { describe, expect, it, beforeEach, afterEach, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { AvailabilityCalendar } from "@/components/AvailabilityCalendar";

const SYSTEM_DATE = new Date(2026, 6, 15); // July 15, 2026

function dateKey(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(
    2,
    "0"
  )}`;
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(SYSTEM_DATE);
});

afterEach(() => {
  vi.useRealTimers();
});

describe("AvailabilityCalendar", () => {
  it("shows the current month and weekday headers", () => {
    render(<AvailabilityCalendar name="preferred_date" counts={{}} />);
    expect(screen.getByText("July 2026")).toBeInTheDocument();
    expect(screen.getByText("Sun")).toBeInTheDocument();
    expect(screen.getByText("Sat")).toBeInTheDocument();
  });

  it("disables a date before today", () => {
    render(<AvailabilityCalendar name="preferred_date" counts={{}} />);
    expect(screen.getByRole("button", { name: "1" })).toBeDisabled();
  });

  it("disables Sundays", () => {
    let day = 15;
    while (new Date(2026, 6, day).getDay() !== 0) day++;
    render(<AvailabilityCalendar name="preferred_date" counts={{}} />);
    expect(screen.getByRole("button", { name: String(day) })).toBeDisabled();
  });

  it("shows a booking count badge for a date with existing bookings", () => {
    let day = 15;
    while (new Date(2026, 6, day).getDay() === 0) day++;
    const key = dateKey(2026, 6, day);
    const { container } = render(
      <AvailabilityCalendar name="preferred_date" counts={{ [key]: 2 }} />
    );
    // Scoped to the badge element specifically — the day-of-month button
    // for day "2" also renders the text "2", so an unscoped getByText("2")
    // matches both and throws a multiple-elements error.
    const badge = container.querySelector(".bg-charcoal-700");
    expect(badge).toHaveTextContent("2");
  });

  it("selecting an enabled date sets the hidden input value", () => {
    let day = 20;
    while (new Date(2026, 6, day).getDay() === 0) day++;
    const { container } = render(
      <AvailabilityCalendar name="preferred_date" counts={{}} />
    );
    // fireEvent (synchronous) instead of userEvent — userEvent's internal
    // scheduling does not play well with vi.useFakeTimers() here and the
    // interaction hangs; fireEvent needs no such coordination for a plain click.
    fireEvent.click(screen.getByRole("button", { name: String(day) }));
    const hidden = container.querySelector(
      'input[type="hidden"]'
    ) as HTMLInputElement;
    expect(hidden.value).toBe(dateKey(2026, 6, day));
  });
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run src/components/AvailabilityCalendar.test.tsx`
Expected: FAIL — `Cannot find module '@/components/AvailabilityCalendar'`

- [ ] **Step 3: Implement the component**

Create `src/components/AvailabilityCalendar.tsx`:

```tsx
"use client";

import { useState } from "react";

export type AvailabilityCalendarProps = {
  name: string;
  counts: Record<string, number>;
};

const WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH_LABELS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function toDateKey(year: number, month: number, day: number): string {
  const mm = String(month + 1).padStart(2, "0");
  const dd = String(day).padStart(2, "0");
  return `${year}-${mm}-${dd}`;
}

function isPastDay(year: number, month: number, day: number, today: Date): boolean {
  const cellTime = new Date(year, month, day).getTime();
  const todayTime = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  ).getTime();
  return cellTime < todayTime;
}

export function AvailabilityCalendar({ name, counts }: AvailabilityCalendarProps) {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selected, setSelected] = useState("");

  const firstWeekday = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array(firstWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  function goToPrevMonth() {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  }

  function goToNextMonth() {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  }

  return (
    <div>
      <input type="hidden" name={name} value={selected} />

      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          onClick={goToPrevMonth}
          aria-label="Previous month"
          className="rounded-md px-2 py-1 text-charcoal-700 hover:bg-charcoal-100"
        >
          ‹
        </button>
        <p className="font-semibold text-charcoal-900">
          {MONTH_LABELS[viewMonth]} {viewYear}
        </p>
        <button
          type="button"
          onClick={goToNextMonth}
          aria-label="Next month"
          className="rounded-md px-2 py-1 text-charcoal-700 hover:bg-charcoal-100"
        >
          ›
        </button>
      </div>

      <div className="mb-1 grid grid-cols-7 gap-1 text-center text-xs font-medium text-charcoal-500">
        {WEEKDAY_LABELS.map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, idx) => {
          if (day === null) return <div key={`empty-${idx}`} />;

          const weekday = new Date(viewYear, viewMonth, day).getDay();
          const isSunday = weekday === 0;
          const past = isPastDay(viewYear, viewMonth, day, today);
          const disabled = isSunday || past;
          const dateKey = toDateKey(viewYear, viewMonth, day);
          const count = counts[dateKey] ?? 0;
          const isSelected = selected === dateKey;

          return (
            <button
              key={dateKey}
              type="button"
              disabled={disabled}
              aria-pressed={isSelected}
              onClick={() => setSelected(dateKey)}
              className={[
                "relative rounded-md py-2 text-sm",
                disabled
                  ? "cursor-not-allowed text-charcoal-500/40"
                  : "text-charcoal-900 hover:bg-charcoal-100",
                isSelected ? "bg-coral-500 hover:bg-coral-500" : "",
              ].join(" ")}
            >
              {day}
              {count > 0 && !disabled && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-charcoal-700 text-[10px] text-white">
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {selected && (
        <p className="mt-3 text-sm text-charcoal-700">
          Selected date: <strong className="text-charcoal-900">{selected}</strong>
        </p>
      )}
    </div>
  );
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run src/components/AvailabilityCalendar.test.tsx`
Expected: PASS (5 tests)

- [ ] **Step 5: Commit**

```bash
git add src/components/AvailabilityCalendar.tsx src/components/AvailabilityCalendar.test.tsx
git commit -m "feat: add AvailabilityCalendar component"
```

---

### Task 6: Wire the calendar into the booking flow

**Files:**
- Modify: `src/app/actions/leads.ts:19-53`
- Modify: `src/components/LeadForm.tsx:1-5,135-147`
- Modify: `src/app/book/page.tsx`
- Modify: `src/components/LeadForm.test.tsx` (add one test)

**Interfaces:**
- Consumes: `AvailabilityCalendar` from Task 5 (`src/components/AvailabilityCalendar.tsx`), `booking_counts` view from Task 4.
- Produces: `LeadForm` now accepts an optional `bookingCounts?: Record<string, number>` prop (only meaningful when `type === "booking"`).

- [ ] **Step 1: Write the failing test for LeadForm's booking-type calendar**

Add this test to `src/components/LeadForm.test.tsx` (inside the existing `describe("LeadForm", ...)` block, after the last test):

```tsx
  it("renders the availability calendar (not a native date input) for booking requests", () => {
    const { container } = render(
      <LeadForm type="booking" bookingCounts={{}} />
    );
    expect(container.querySelector('input[type="date"]')).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /next month/i })
    ).toBeInTheDocument();
  });
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/components/LeadForm.test.tsx`
Expected: FAIL — a native `input[type="date"]` is still present (LeadForm hasn't been updated yet) and no "Next month" button exists (AvailabilityCalendar isn't wired in yet).

- [ ] **Step 3: Add server-side date validation to submitLead**

In `src/app/actions/leads.ts`, replace:

```ts
  const name = str(formData, "name");
  const email = str(formData, "email");

  if (!name || !email) {
    return { success: false, error: "Name and email are required." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("leads").insert({
    type,
    name,
    email,
    phone: str(formData, "phone"),
    origin_address: str(formData, "origin_address"),
    destination_address: str(formData, "destination_address"),
    property_size: str(formData, "property_size"),
    preferred_date: str(formData, "preferred_date"),
    preferred_time_slot: str(formData, "preferred_time_slot"),
    message: str(formData, "message"),
  });
```

with:

```ts
  const name = str(formData, "name");
  const email = str(formData, "email");
  const preferredDate = str(formData, "preferred_date");

  if (!name || !email) {
    return { success: false, error: "Name and email are required." };
  }

  if (type === "booking" && !preferredDate) {
    return { success: false, error: "Please select a move date." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("leads").insert({
    type,
    name,
    email,
    phone: str(formData, "phone"),
    origin_address: str(formData, "origin_address"),
    destination_address: str(formData, "destination_address"),
    property_size: str(formData, "property_size"),
    preferred_date: preferredDate,
    preferred_time_slot: str(formData, "preferred_time_slot"),
    message: str(formData, "message"),
  });
```

- [ ] **Step 4: Wire AvailabilityCalendar into LeadForm**

In `src/components/LeadForm.tsx`, change the import line:

```ts
import { submitLead, type LeadFormState, type LeadType } from "@/app/actions/leads";
```
to add the calendar import right after it:
```ts
import { submitLead, type LeadFormState, type LeadType } from "@/app/actions/leads";
import { AvailabilityCalendar } from "@/components/AvailabilityCalendar";
```

Change the component signature:
```ts
export function LeadForm({ type }: { type: LeadType }) {
```
to:
```ts
export function LeadForm({
  type,
  bookingCounts,
}: {
  type: LeadType;
  bookingCounts?: Record<string, number>;
}) {
```

Replace the date field block:
```tsx
        <div>
          <label htmlFor="preferred_date" className={labelClasses}>
            {showSchedule ? "Move date" : "Estimated move date"}
          </label>
          <input
            id="preferred_date"
            name="preferred_date"
            type="date"
            required={showSchedule}
            className={inputClasses}
          />
        </div>
```
with:
```tsx
        <div>
          <label className={labelClasses}>
            {showSchedule ? "Move date" : "Estimated move date"}
          </label>
          {showSchedule ? (
            <AvailabilityCalendar
              name="preferred_date"
              counts={bookingCounts ?? {}}
            />
          ) : (
            <input
              id="preferred_date"
              name="preferred_date"
              type="date"
              className={inputClasses}
            />
          )}
        </div>
```

- [ ] **Step 5: Fetch booking counts server-side in the /book page**

Replace the full contents of `src/app/book/page.tsx` with:

```tsx
import type { Metadata } from "next";
import { LeadForm } from "@/components/LeadForm";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Book a Move",
  description: "Book your moving date and time slot online.",
};

export default async function BookPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("booking_counts")
    .select("preferred_date, count");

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
```

- [ ] **Step 6: Run the full test suite and build**

Run: `npm run test`
Expected: `Test Files  4 passed (4)` (the two original files, plus `pricing/page.test.tsx` from Task 3, plus `AvailabilityCalendar.test.tsx` from Task 5, with `LeadForm.test.tsx` now having 4 passing tests instead of 3)

Run: `npm run build`
Expected: `✓ Compiled successfully`; `/book` should now be listed as dynamic (`ƒ`) since it fetches from Supabase server-side.

- [ ] **Step 7: Commit**

```bash
git add src/app/actions/leads.ts src/components/LeadForm.tsx src/components/LeadForm.test.tsx src/app/book/page.tsx
git commit -m "feat: wire availability calendar into the booking form"
```

---

### Task 7: Final verification

**Files:** none (verification only)

- [ ] **Step 1: Full test suite**

Run: `npm run test`
Expected: all test files pass, 0 failures.

- [ ] **Step 2: Lint**

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 3: Production build**

Run: `npm run build`
Expected: `✓ Compiled successfully`, all routes listed including `/pricing` (static) and `/book` (dynamic).

- [ ] **Step 4: Manual smoke check**

Run:
```bash
(npm run dev > /tmp/moovers-dev.log 2>&1 &) && sleep 4
```

Then fetch and grep each of these (using Python's `urllib` as done earlier in this project, since `curl` inside a shell loop has been unreliable in this environment):
```bash
python3 -c "
import urllib.request
for path in ['/', '/pricing', '/book', '/services']:
    html = urllib.request.urlopen(f'http://localhost:3000{path}').read().decode()
    print(path, '-> Els Movers' if 'Els Movers' in html else '-> MISSING NAME', '| charcoal/coral' if ('charcoal' not in html and 'accent-' not in html) else '')
"
```
Expected: every path shows the new name; `/pricing` renders the six-row table; `/book` renders a month grid (look for the current month name in the HTML).

Stop the dev server:
```bash
pkill -f "next dev"
```

- [ ] **Step 5: Update memory / no further commit needed**

This task is verification-only — nothing to commit (Tasks 1–6 already committed their own changes).
