export const dynamic = "force-dynamic";
import type { MetadataRoute } from "next";
import { getPosts, getProjects, getWebsiteContent } from "@/lib/cms";
const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sumankattel.com.np";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, projects, copy] = await Promise.all([
    getPosts(),
    getProjects(),
    getWebsiteContent(),
  ]);
  const baseRoutes = [
    "",
    "/about",
    "/experience",
    "/projects",
    "/leadership",
    "/media",
    "/blog",
    "/contact",
  ]
    .filter((p) => copy[p.slice(1)]?.enabled !== "false")
    .map((p) => ({ url: `${base}${p}`, lastModified: new Date() }));
  return [
    ...baseRoutes,
    ...(copy.projects?.enabled === "false" ? [] : projects).map((p) => ({
      url: `${base}/projects/${p.slug}`,
    })),
    ...(copy.blog?.enabled === "false" ? [] : posts).map((p) => ({
      url: `${base}/blog/${p.slug}`,
      lastModified: p.published_at ? new Date(p.published_at) : undefined,
    })),
  ];
}
