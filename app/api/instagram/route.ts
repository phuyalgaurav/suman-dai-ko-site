import { unstable_cache } from "next/cache";
import { instagram } from "@/lib/instagram";
import { parseInstagramEmbed } from "@/lib/instagram-embed";

const getPosts = unstable_cache(async () => {
  const response = await fetch(`${instagram.url}embed/`, {
    cache: "no-store",
    signal: AbortSignal.timeout(4500),
  });
  if (!response.ok) throw new Error(`Instagram embed returned ${response.status}`);
  const posts = parseInstagramEmbed(await response.text());
  if (!posts.length) throw new Error("No public Instagram posts were found");
  return posts;
}, ["suman-instagram-profile-v1"], { revalidate: 900 });

export async function GET() {
  try {
    return Response.json({ posts: await getPosts() }, {
      headers: { "Cache-Control": "public, max-age=60, s-maxage=900, stale-while-revalidate=86400" },
    });
  } catch {
    return Response.json({ posts: [] }, {
      status: 503,
      headers: { "Cache-Control": "public, max-age=0, s-maxage=60" },
    });
  }
}
