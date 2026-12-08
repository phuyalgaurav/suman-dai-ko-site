import { z } from "zod";
import { instagram, type InstagramPost } from "./instagram";

const thumbnailUrl = z.url({ protocol: /^https$/ }).refine((value) => {
  const { hostname } = new URL(value);
  return hostname.endsWith(".cdninstagram.com") ||
    /^instagram\.[a-z0-9-]+\.fna\.fbcdn\.net$/.test(hostname);
});

const media = z.object({
  shortcode: z.string().regex(/^[A-Za-z0-9_-]{5,32}$/),
  is_video: z.boolean(),
  display_url: thumbnailUrl,
  taken_at_timestamp: z.number().int().positive().max(4_102_444_800),
  owner: z.object({ username: z.string() }),
  edge_media_to_caption: z.object({
    edges: z.array(z.object({ node: z.object({ text: z.string() }) })),
  }).optional(),
});

const profile = z.object({
  context: z.object({
    username: z.literal(instagram.handle.slice(1)),
    graphql_media: z.array(z.object({ shortcode_media: z.unknown() }).passthrough()),
  }),
});

export function parseInstagramEmbed(html: string): InstagramPost[] {
  // Instagram passes the profile context as a JSON string inside its public embed.
  // Decode both JSON layers as data. The surrounding scripts are never executed.
  const candidates = html.matchAll(/"contextJSON"\s*:\s*("(?:[^"\\]|\\[\s\S])*")/g);
  for (const match of candidates) {
    let value: unknown;
    try {
      value = JSON.parse(JSON.parse(match[1]));
    } catch {
      continue;
    }
    const parsed = profile.safeParse(value);
    if (!parsed.success) continue;

    const posts = new Map<string, InstagramPost>();
    for (const entry of parsed.data.context.graphql_media) {
      const item = media.safeParse(entry.shortcode_media);
      if (!item.success || item.data.owner.username.toLowerCase() !== parsed.data.context.username) continue;
      const { shortcode, is_video, display_url, taken_at_timestamp, edge_media_to_caption } = item.data;
      const kind = is_video ? "reel" : "post";
      const caption = edge_media_to_caption?.edges[0]?.node.text
        .split(/\r?\n|\s#/)[0]
        .trim();
      posts.set(shortcode, {
        id: shortcode,
        kind,
        url: `https://www.instagram.com/${kind === "reel" ? "reel" : "p"}/${shortcode}/`,
        thumbnail: display_url,
        caption: caption ? Array.from(caption).slice(0, 150).join("") : `Instagram ${kind}`,
        publishedAt: new Date(taken_at_timestamp * 1000).toISOString(),
      });
    }
    if (posts.size) return [...posts.values()].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 6);
  }
  return [];
}
