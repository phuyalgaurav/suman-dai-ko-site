import "server-only";
import { notFound } from "next/navigation";
import { cache } from "react";
import { createClient } from "@supabase/supabase-js";
import { instagram } from "./instagram";
import type { Database } from "./database.types";

function client() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error("Website content is not configured");
  return createClient<Database>(url, key, {
    auth: { persistSession: false },
    global: {
      fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }),
    },
  });
}
function checked<T>({
  data,
  error,
}: {
  data: T;
  error: { message: string } | null;
}): T {
  if (error)
    throw new Error(`Could not load website content: ${error.message}`);
  return data;
}
export async function getExperiences(featuredOnly = false) {
  let query = client().from("experiences").select("*").eq("published", true);
  if (featuredOnly) query = query.eq("featured", true);
  return (checked(await query.order("sort_order")) ?? []).map((x) => ({
    ...x,
    period: x.period_label,
  }));
}
export async function getProjects(featuredOnly = false) {
  let query = client()
    .from("projects")
    .select("slug,title,category,excerpt,cover_image_path,cover_alt")
    .eq("published", true);
  if (featuredOnly) query = query.eq("featured", true);
  return (checked(await query.order("sort_order")) ?? []).map((x) => ({
    ...x,
    image: x.cover_image_path,
    coverAlt: x.cover_alt,
  }));
}
export const getProject = cache(async (slug: string) =>
  checked(
    await client()
      .from("projects")
      .select("*,project_media(media_path,alt_text,caption,sort_order)")
      .eq("slug", slug)
      .eq("published", true)
      .maybeSingle(),
  ),
);
export async function getLeadership(featuredOnly = false) {
  let query = client()
    .from("leadership_roles")
    .select("*")
    .eq("published", true);
  if (featuredOnly) query = query.eq("featured", true);
  return (checked(await query.order("sort_order")) ?? []).map((x) => ({
    ...x,
    period: x.period_label,
    image: x.image_path,
  }));
}
export async function getMedia(featuredOnly = false) {
  let query = client().from("media_items").select("*").eq("published", true);
  if (featuredOnly) query = query.eq("featured", true);
  return checked(await query.order("sort_order")) ?? [];
}
export async function getPosts(featuredOnly = false) {
  let query = client()
    .from("blog_posts")
    .select(
      "slug,title,excerpt,cover_image_path,cover_alt,published_at,featured",
    )
    .eq("status", "published")
    .lte("published_at", new Date().toISOString());
  if (featuredOnly) query = query.eq("featured", true);
  return checked(await query.order("published_at", { ascending: false })) ?? [];
}
export const getPost = cache(async (slug: string) =>
  checked(
    await client()
      .from("blog_posts")
      .select("*,blog_post_tags(blog_tags(name,slug))")
      .eq("slug", slug)
      .eq("status", "published")
      .lte("published_at", new Date().toISOString())
      .maybeSingle(),
  ),
);
export const getNavigation = cache(async () => {
  const [links, copy] = await Promise.all([
    client()
      .from("navigation_items")
      .select("label,href,external")
      .eq("enabled", true)
      .order("sort_order"),
    getWebsiteContent(),
  ]);
  return (checked(links) ?? []).filter(
    (link) =>
      link.external ||
      copy[link.href.split(/[?#]/)[0].replace(/^\//, "")]?.enabled !== "false",
  );
});
export const getSettings = cache(async () => {
  const data = checked(
    await client().from("site_settings").select("*").single(),
  );
  if (!data) throw new Error("Site settings are missing");
  return data;
});
export async function getHomeSections() {
  return (
    checked(
      await client()
        .from("home_sections")
        .select("section_key")
        .eq("enabled", true)
        .order("sort_order"),
    ) ?? []
  ).map((x) => x.section_key);
}
export async function getHomeFeatures() {
  return (
    checked(
      await client()
        .from("home_features")
        .select("*")
        .eq("enabled", true)
        .order("sort_order"),
    ) ?? []
  );
}
export const getSocialLinks = cache(async () => {
  const links = checked(
    await client()
      .from("social_links")
      .select("label,url")
      .eq("enabled", true)
      .order("sort_order"),
  ) ?? [];
  const otherLinks = links.filter((link) => !/^https?:\/\/(?:www\.)?instagram\.com(?:\/|$)/i.test(link.url));
  return [...new Map(otherLinks.map((link) => [link.url, link])).values(), {
    label: "Instagram",
    url: instagram.url,
  }];
});
export const getWebsiteContent = cache(async () => {
  const rows =
    checked(await client().from("website_content").select("key,content")) ?? [];
  return Object.fromEntries(
    rows.map((row) => [
      row.key,
      Object.fromEntries(
        Object.entries(row.content ?? {}).filter(
          ([, v]) => typeof v === "string",
        ),
      ) as Record<string, string>,
    ]),
  );
});
export async function getPageContent(
  key: string,
): Promise<Record<string, string>> {
  const all = await getWebsiteContent();
  if (all[key]?.enabled === "false") notFound();
  return all[key] ?? {};
}
export async function pageMetadata(key: string) {
  const [page, settings] = await Promise.all([
    getPageContent(key),
    getSettings(),
  ]);
  const image = mediaUrl(page.og_image_path || settings.primary_og_image);
  return {
    title:
      page.seo_title ||
      (key === "home"
        ? settings.default_title || settings.site_name
        : page.eyebrow || page.title),
    description:
      page.seo_description ||
      page.description ||
      settings.default_description ||
      undefined,
    alternates: { canonical: key === "home" ? "/" : `/${key}` },
    openGraph: {
      title: page.seo_title || page.title,
      images: image ? [{ url: image }] : [],
    },
  };
}
export function mediaUrl(path: string | null | undefined) {
  if (!path) return null;
  if (path.startsWith("/") || /^https?:\/\//.test(path)) return path;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  return url ? `${url}/storage/v1/object/public/media/${path}` : null;
}
