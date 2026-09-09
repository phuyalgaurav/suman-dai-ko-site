import { createClient } from "@supabase/supabase-js";
import { analyticsPath, pageViewSchema } from "@/lib/analytics";
import type { Database } from "@/lib/database.types";

const ignoredAgent =
  /bot|crawler|spider|headless|lighthouse|facebookexternalhit|preview/i;

export async function POST(request: Request) {
  if ((process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV !== "production") && process.env.ANALYTICS_ALLOW_LOCAL !== "true") {
    return new Response(null, { status: 204 });
  }
  const origin = request.headers.get("origin");
  const allowedOrigins = new Set([new URL(request.url).origin]);
  if (process.env.NEXT_PUBLIC_SITE_URL)
    allowedOrigins.add(new URL(process.env.NEXT_PUBLIC_SITE_URL).origin);
  if (
    !origin ||
    !allowedOrigins.has(origin) ||
    request.headers.get("sec-fetch-site") === "cross-site"
  ) {
    return new Response(null, { status: 403 });
  }
  if (
    request.headers.get("dnt") === "1" ||
    request.headers.get("sec-gpc") === "1" ||
    ignoredAgent.test(request.headers.get("user-agent") ?? "")
  ) {
    return new Response(null, { status: 204 });
  }
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return new Response(null, { status: 415 });
  if (Number(request.headers.get("content-length")) > 2048)
    return new Response(null, { status: 413 });
  const reader = request.body?.getReader();
  if (!reader) return new Response(null, { status: 400 });
  let body = "";
  let bytes = 0;
  const decoder = new TextDecoder();
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 2048) {
        await reader.cancel();
        return new Response(null, { status: 413 });
      }
      body += decoder.decode(value, { stream: true });
    }
    body += decoder.decode();
  } catch {
    return new Response(null, { status: 400 });
  } finally {
    reader.releaseLock();
  }
  const parsed = pageViewSchema.safeParse(
    await Promise.resolve()
      .then(() => JSON.parse(body))
      .catch(() => null),
  );
  if (!parsed.success) return new Response(null, { status: 400 });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return new Response(null, { status: 503 });
  const { error } = await createClient<Database>(url, key, {
    auth: { persistSession: false },
  })
    .from("website_page_views")
    .insert({ ...parsed.data, path: analyticsPath(parsed.data.path)! });
  if (error && error.code !== "23505") {
    console.error("Website analytics could not be recorded", {
      code: error.code,
    });
    return new Response(null, { status: 503 });
  }
  return new Response(null, { status: 204 });
}
