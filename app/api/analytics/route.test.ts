import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { insert } = vi.hoisted(() => ({ insert: vi.fn() }));
vi.mock("@supabase/supabase-js", () => ({ createClient: () => ({ from: () => ({ insert }) }) }));
import { POST } from "./route";

const payload = () => ({ event_id: crypto.randomUUID(), session_id: crypto.randomUUID(), path: "/about/", referrer: "google.com", device: "mobile" });
function request(body: unknown = payload(), headers: Record<string, string> = {}) {
  return new Request("https://sumankattel.com.np/api/analytics", { method: "POST", headers: { origin: "https://sumankattel.com.np", "content-type": "application/json", "user-agent": "Mozilla/5.0 Chrome/140 Safari/537.36", ...headers }, body: typeof body === "string" ? body : JSON.stringify(body) });
}
beforeEach(() => { vi.stubEnv("ANALYTICS_ALLOW_LOCAL", "true"); vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://sumankattel.com.np"); vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "http://localhost:54321"); vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "test"); insert.mockReset().mockResolvedValue({ error: null }); });
afterEach(() => vi.unstubAllEnvs());

describe("analytics collection endpoint", () => {
  it("records normalized page views and treats duplicate deliveries as success", async () => {
    expect((await POST(request())).status).toBe(204);
    expect(insert.mock.calls[0][0].path).toBe("/about");
    insert.mockResolvedValue({ error: { code: "23505" } });
    expect((await POST(request())).status).toBe(204);
  });
  it("does not report successful delivery when persistence fails", async () => {
    const logger = vi.spyOn(console, "error").mockImplementation(() => {});
    insert.mockResolvedValue({ error: { code: "42P01" } });
    expect((await POST(request())).status).toBe(503);
    logger.mockRestore();
  });
  it("rejects cross-origin traffic, invalid bodies and excessive payloads", async () => {
    expect((await POST(request(payload(), { origin: "https://unrelated.test" }))).status).toBe(403);
    expect((await POST(request("not json"))).status).toBe(400);
    expect((await POST(request({ ...payload(), path: "/preview/secret" }))).status).toBe(400);
    expect((await POST(request("x".repeat(2049)))).status).toBe(413);
    expect(insert).not.toHaveBeenCalled();
  });
  it("honors privacy signals and filters known bots", async () => {
    for (const headers of ([{ dnt: "1" }, { "sec-gpc": "1" }, { "user-agent": "Googlebot" }] as Record<string, string>[])) expect((await POST(request(payload(), headers))).status).toBe(204);
    expect(insert).not.toHaveBeenCalled();
  });
});
