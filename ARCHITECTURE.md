# Public architecture

## Route tree

`app/` contains the App Router pages for `/`, `/about`, `/experience`, `/projects`, `/projects/[slug]`, `/leadership`, `/media`, `/blog`, `/blog/[slug]`, `/contact`, `/rss.xml`, `/sitemap.xml`, and `/robots.txt`. `components/chrome.tsx` owns the shared header/footer; `components/section.tsx` owns editorial section structure; `components/rich-text.tsx` safely renders the Tiptap JSON subset.

## Responsibilities

The public app is server-rendered by default. `lib/cms.ts` is the single public-read boundary and falls back only to audited factual content when Supabase is unavailable. The contact API validates with Zod and inserts through the publishable key. It never imports admin code or exposes a service-role credential.

## SEO and accessibility

Metadata is set through the Next Metadata API, with route-specific project/blog metadata, canonical URLs, OpenGraph/Twitter images, sitemap, robots, RSS, Person/WebSite/BlogPosting/BreadcrumbList JSON-LD, semantic headings, skip link, visible focus, keyboard-safe controls, reduced motion, and descriptive image alt text.

## Shared data boundary

The admin repository owns `supabase/migrations` and generated `lib/database.types.ts`. Anonymous RLS can read only enabled/public rows; future-dated posts are blocked at both the query and policy layer. The public app has no Auth or CMS mutation routes.
