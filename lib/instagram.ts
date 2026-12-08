export const instagram = {
  handle: "@_mr.kattel",
  url: "https://www.instagram.com/_mr.kattel/",
} as const;

export type InstagramPost = {
  id: string;
  kind: "reel" | "post";
  url: string;
  thumbnail: string;
  caption: string;
  publishedAt: string;
};

export const instagramFallback: InstagramPost[] = [
  {
    id: "Dgq_goEhWCK",
    kind: "reel",
    url: "https://www.instagram.com/reel/Dgq_goEhWCK/",
    thumbnail: "/media/media/instagram-morning-walk.webp",
    caption: "110 days of morning walks",
    publishedAt: "2026-12-08T03:02:25.000Z",
  },
  {
    id: "DgoaUqxpI5O",
    kind: "reel",
    url: "https://www.instagram.com/reel/DgoaUqxpI5O/",
    thumbnail: "/media/media/instagram-morning-walk-day-nine.webp",
    caption: "Morning walk, day 9",
    publishedAt: "2026-12-07T02:59:00.000Z",
  },
  {
    id: "Dgl1q3_hUv-",
    kind: "reel",
    url: "https://www.instagram.com/reel/Dgl1q3_hUv-/",
    thumbnail: "/media/media/instagram-morning-walk-day-eight.webp",
    caption: "Morning walk, day 8",
    publishedAt: "2026-12-06T03:00:15.000Z",
  },
];
