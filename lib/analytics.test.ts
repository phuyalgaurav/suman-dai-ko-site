import { describe, expect, it } from "vitest";
import {
  analyticsPath,
  analyticsSession,
  pageViewSchema,
  referralHost,
} from "./analytics";

describe("website analytics privacy and visit boundaries", () => {
  it("accepts public content paths but excludes tokens, queries and unknown routes", () => {
    expect(analyticsPath("/projects/site-survey/")).toBe(
      "/projects/site-survey",
    );
    expect(analyticsPath("/")).toBe("/");
    for (const path of [
      "/preview/secret",
      "/api/contact",
      "/about?email=private",
      "//evil.test",
      "/blog/a#private",
      "/login",
    ])
      expect(analyticsPath(path)).toBeNull();
  });
  it("keeps only the external referral hostname", () => {
    expect(
      referralHost(
        "https://www.google.com/search?q=private",
        "https://sumankattel.com.np",
      ),
    ).toBe("google.com");
    expect(
      referralHost(
        "https://sumankattel.com.np/contact?email=private",
        "https://sumankattel.com.np",
      ),
    ).toBe("");
    expect(
      referralHost("javascript:alert(1)", "https://sumankattel.com.np"),
    ).toBe("");
  });
  it("retains a visit and its original referrer, then expires after 30 minutes", () => {
    const first = analyticsSession(null, 1000, "google.com");
    expect(analyticsSession(first, 1001, "")).toEqual({
      ...first,
      lastSeen: 1001,
    });
    expect(analyticsSession(first, 1000 + 30 * 60 * 1000, "").id).not.toBe(
      first.id,
    );
    expect(analyticsSession(first, 999, "").id).not.toBe(first.id);
    expect(analyticsSession({ ...first, id: "bad" }, 1001, "").id).not.toBe(
      "bad",
    );
  });
  it("rejects unexpected identity data and full referrer URLs", () => {
    const event = {
      event_id: crypto.randomUUID(),
      session_id: crypto.randomUUID(),
      path: "/",
      referrer: "google.com",
      device: "mobile",
    };
    expect(pageViewSchema.safeParse(event).success).toBe(true);
    expect(
      pageViewSchema.safeParse({ ...event, ip: "127.0.0.1" }).success,
    ).toBe(false);
    expect(
      pageViewSchema.safeParse({
        ...event,
        referrer: "https://google.com?q=private",
      }).success,
    ).toBe(false);
  });
});
