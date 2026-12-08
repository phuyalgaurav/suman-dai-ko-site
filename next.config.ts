import type { NextConfig } from "next";
export default {
  distDir: process.env.NEXT_DIST_DIR ?? ".next",
  allowedDevOrigins: ["127.0.0.1"],
  devIndicators: false,
  async redirects() {
    return [{
      source: "/downloads/suman-kattel-cv-sample.pdf",
      destination: "/downloads/suman-kattel-cv.pdf",
      permanent: true,
    }];
  },
  images: {
    dangerouslyAllowLocalIP: process.env.NEXT_PUBLIC_SUPABASE_URL === "http://127.0.0.1:54321",
    remotePatterns: [
      { protocol: "https", hostname: "*.supabase.co" },
      { protocol: "http", hostname: "127.0.0.1", port: "54321" },
    ],
  },
} satisfies NextConfig;
