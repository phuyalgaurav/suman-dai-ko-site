import { describe, expect, it } from "vitest";
import { parseInstagramEmbed } from "./instagram-embed";

const image = "https://instagram.fktm21-1.fna.fbcdn.net/v/example.jpg";
function embed(entries: unknown[], username = "_mr.kattel") {
  return `<script>var payload = ${JSON.stringify({
    contextJSON: JSON.stringify({ context: {
      username,
      graphql_media: entries.map((shortcode_media) => ({ shortcode_media })),
    } }),
  })};</script>`;
}

const post = {
  shortcode: "ABCdef_123",
  is_video: false,
  display_url: image,
  owner: { username: "_mr.kattel" },
  taken_at_timestamp: 1_796_578_000,
  edge_media_to_caption: { edges: [{ node: { text: "New post 🙂\n#nepal" } }] },
};

describe("Instagram public profile feed", () => {
  it("orders media chronologically and builds direct post and reel links", () => {
    const html = embed([
      post,
      { ...post, shortcode: "XYZabc_456", is_video: true, taken_at_timestamp: 1_796_698_945 },
    ]);
    expect(parseInstagramEmbed(html)).toMatchObject([
      { url: "https://www.instagram.com/reel/XYZabc_456/", caption: "New post 🙂" },
      { url: "https://www.instagram.com/p/ABCdef_123/", thumbnail: image },
    ]);
  });

  it("ignores unrelated accounts, malformed records, and non-Instagram images", () => {
    expect(parseInstagramEmbed(embed([post], "other_profile"))).toEqual([]);
    expect(parseInstagramEmbed(embed([
      null,
      { ...post, owner: { username: "someone_else" } },
      { ...post, display_url: "https://example.com/post.png" },
    ]))).toEqual([]);
    expect(parseInstagramEmbed("<html>Log in to Instagram</html>")).toEqual([]);
  });
});
