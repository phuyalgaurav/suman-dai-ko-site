import { z } from "zod";

// Only public content routes belong in analytics. Tokens and query strings never do.
const publicPath =
  /^\/(?:about|experience|projects(?:\/[a-z0-9-]+)?|leadership|media|blog(?:\/[a-z0-9-]+)?|contact)?\/?$/;

export function analyticsPath(path: string) {
  if (path.length > 300 || !publicPath.test(path)) return null;
  return path.length > 1 ? path.replace(/\/$/, "") : path;
}

export const pageViewSchema = z
  .object({
    event_id: z.uuid(),
    session_id: z.uuid(),
    path: z
      .string()
      .max(300)
      .refine((value) => analyticsPath(value) !== null),
    referrer: z
      .string()
      .max(253)
      .regex(/^(?:[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?)?$/),
    device: z.enum(["desktop", "mobile", "tablet"]),
  })
  .strict();

export type AnalyticsSession = {
  id: string;
  lastSeen: number;
  referrer: string;
};
const sessionTimeout = 30 * 60 * 1000;

export function referralHost(referrer: string, origin: string) {
  try {
    const source = new URL(referrer);
    if (
      !["http:", "https:"].includes(source.protocol) ||
      source.host === new URL(origin).host
    )
      return "";
    return source.hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return "";
  }
}

export function analyticsSession(
  previous: AnalyticsSession | null,
  now: number,
  referrer: string,
): AnalyticsSession {
  if (
    previous &&
    z.uuid().safeParse(previous.id).success &&
    Number.isFinite(previous.lastSeen) &&
    now >= previous.lastSeen &&
    now - previous.lastSeen < sessionTimeout &&
    typeof previous.referrer === "string"
  ) {
    return { ...previous, lastSeen: now };
  }
  return { id: crypto.randomUUID(), lastSeen: now, referrer };
}
