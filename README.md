# Haven Movers

A mobile-friendly marketing and lead-generation website for a property/moving
company, built with Next.js and Supabase. "Haven Movers" and all copy,
pricing, and branding in this repo are **placeholders** — swap them out for
your real business details before launching (see [Customizing](#customizing)).

## Features

- Marketing pages: Home, Services, About, Contact
- Instant quote form (`/quote`) and booking form (`/book`), both write to Supabase
- Contact form (`/contact`)
- Admin dashboard (`/admin`) protected by Supabase Auth, listing and updating
  leads submitted through the site
- Mobile-first responsive design (Tailwind CSS)

## Tech Stack

- [Next.js](https://nextjs.org) 16 (App Router, TypeScript)
- [Tailwind CSS](https://tailwindcss.com) v4
- [Supabase](https://supabase.com) — Postgres (`leads` table) + Auth (admin login)
- [Vitest](https://vitest.dev) + React Testing Library

## Prerequisites

- Node.js 20+
- A Supabase project (already provisioned for this repo — see below)

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the env template and fill in your Supabase project's URL and
   publishable key (found in your Supabase dashboard under
   **Project Settings → API**):

   ```bash
   cp .env.example .env.local
   ```

   ```
   NEXT_PUBLIC_SUPABASE_URL=https://<your-project-ref>.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
   ```

3. Apply the database migration (creates the `leads` table with row-level
   security). Run the SQL in `supabase/migrations/0001_leads.sql` against your
   project — either via the Supabase SQL Editor, the Supabase CLI, or the
   `apply_migration` MCP tool.

4. **Create the admin user.** There is no public sign-up flow by design — go
   to your Supabase dashboard → **Authentication → Users → Add user**, create
   an email/password for yourself, and use those credentials to sign in at
   `/admin/login`.

5. Run the dev server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Commands

```bash
npm run dev     # start the dev server
npm run build   # production build (also type-checks)
npm run start   # run the production build
npm run lint    # lint
npm run test    # run Vitest smoke tests
```

## Customizing

All placeholder brand content (company name, tagline, phone/email, services,
testimonials) lives in one file: `src/lib/site-config.ts`. Brand colors are
CSS variables at the top of `src/app/globals.css` (`--color-brand-*`,
`--color-accent-*`) — change those to rebrand the whole site.

## Project Structure

- `src/app/` — pages (home, services, about, contact, quote, book, admin)
- `src/app/actions/leads.ts` — server action that inserts leads into Supabase
- `src/app/admin/` — admin login, dashboard, and lead detail pages (protected)
- `src/components/` — Header, MobileNav, Footer, LeadForm, LeadsTable
- `src/lib/supabase/` — Supabase client helpers (browser, server, proxy/session refresh)
- `src/proxy.ts` — route protection for `/admin/*` (Next.js 16 renamed Middleware to Proxy)
- `supabase/migrations/` — SQL migrations

## Deployment

Deploy on [Vercel](https://vercel.com/new) (or any Next.js host). Set the two
`NEXT_PUBLIC_SUPABASE_*` environment variables in your hosting provider's
project settings — the same values from your `.env.local`.
