export const dynamic = "force-dynamic";

import { getPosts, getSettings, getPageContent } from "@/lib/cms";
const escape = (value: string) =>
  value.replace(
    /[<>&'\"]/g,
    (char) =>
      ({
        "<": "&lt;",
        ">": "&gt;",
        "&": "&amp;",
        "'": "&apos;",
        '"': "&quot;",
      })[char]!,
  );
export async function GET() {
  await getPageContent("blog");
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sumankattel.com.np";
  const [posts, settings] = await Promise.all([getPosts(), getSettings()]);
  const items = posts
    .map(
      (post) =>
        `<item><title>${escape(post.title)}</title><link>${base}/blog/${post.slug}</link><guid>${base}/blog/${post.slug}</guid><description>${escape(post.excerpt)}</description>${post.published_at ? `<pubDate>${new Date(post.published_at).toUTCString()}</pubDate>` : ""}</item>`,
    )
    .join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${escape(settings.site_name)}</title><link>${base}</link><description>${escape(settings.default_description ?? "")}</description>${items}</channel></rss>`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } },
  );
}
