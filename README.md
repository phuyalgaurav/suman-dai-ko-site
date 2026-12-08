# sumankattel-web

The public website for Suman Kattel, rebuilt in place as a Next.js 16 App Router application. It is an independent deployment from `../sumankattel-admin` and keeps the original Git history.

## Run locally

Requires Node 20.9+ and pnpm 10+.

```sh
pnpm install
cp .env.example .env.local
pnpm dev
```

Required variables:

- `NEXT_PUBLIC_SITE_URL`: canonical site URL (`https://sumankattel.com.np` in production)
- `NEXT_PUBLIC_SUPABASE_URL`: the shared Supabase project URL
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: the publishable/anon key only

Apply the canonical migrations from `../sumankattel-admin/supabase/migrations` to the shared project before enabling CMS-backed content:

```sh
cd ../sumankattel-admin
pnpm dlx supabase@latest link --project-ref YOUR_PROJECT_REF
pnpm dlx supabase@latest db push
pnpm run db:types
```

The public app has no accounts. Its server-rendered reads are protected by RLS, and the contact route inserts only validated submissions using the publishable key. Never put a service-role key in this app or in a `NEXT_PUBLIC_*` variable.

## Contact delivery

The contact form saves messages to the existing Supabase inbox. Set the following server-only environment variables on the public deployment to send a copy to both Suman and Gaurav through Resend:

- `RESEND_API_KEY` (a sending key for the verified domain)
- `CONTACT_FROM_EMAIL` (an address on that verified domain)

The visitor’s email is required and used as the reply-to address. After the message is accepted for delivery, the visitor receives a fixed acknowledgment, at most once per UTC day. When delivery is unavailable, the form displays the inbox result and offers a prefilled email to both recipients.

## Routes and checks

Routes are `/`, `/about`, `/experience`, `/projects`, `/projects/[slug]`, `/leadership`, `/media`, `/blog`, `/blog/[slug]`, `/contact`, `/rss.xml`, `/sitemap.xml`, and `/robots.txt`. The dynamic `/preview/[token]` route is reserved for short-lived CMS previews; it is not included in navigation or the sitemap and is blocked from indexing.

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm test:e2e
pnpm build
```

## Deployment

Create a separate Vercel project from this directory, set the three variables above, and configure `sumankattel.com.np` as its custom domain. Set the Supabase Auth redirect URLs only on the admin project; the public site has no login flow.

## Content and assets

Facts migrated from the legacy settings/components are documented in [`LEGACY_AUDIT.md`](./LEGACY_AUDIT.md). The `public/media` crops are temporary crops from the legacy composite photos. Replace them with original standalone photographs through the admin media library: upload to private `media-staging`, add required alt text/caption, then publish to the public `media` bucket. Do not copy legacy composites into production artwork.

The old CRA source is retained under `legacy-src/` and `legacy-assets/` solely for traceability; it is not imported or shipped as the application.

## First-party analytics

The public layout includes a small page-view tracker. `/api/analytics` validates origin, public route, payload size and shape before inserting into Supabase. Analytics failures never interrupt the visitor's page. Reports are available in the separate admin dashboard; see its README for the canonical migration and end-to-end verification commands.

Production tracking requires the same Supabase URL and publishable key as the public CMS. No third-party analytics account or secret key is needed. Local development and Vercel preview deployments are excluded by default; `ANALYTICS_ALLOW_LOCAL=true` is reserved for local verification.

For an isolated test server alongside normal development, set `NEXT_DIST_DIR=.next-analytics` to keep build output separate.
