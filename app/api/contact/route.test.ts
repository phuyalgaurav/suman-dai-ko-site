import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const { insert } = vi.hoisted(() => ({ insert: vi.fn() }));
vi.mock("@supabase/supabase-js", () => ({
  createClient: () => ({ from: () => ({ insert }) }),
}));

const id = "16118a7e-db61-4666-8a10-f603cda9b702";
const message = {
  id,
  name: "Example Client",
  email: "client@example.com",
  subject: "Project inquiry",
  message: "I would like to discuss a project.",
};

function request(data = message) {
  return new Request("https://sumankattel.com.np/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(data),
  });
}

describe("contact delivery", () => {
  const provider = vi.fn<typeof fetch>();

  beforeEach(() => {
    vi.stubGlobal("fetch", provider);
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://example.supabase.co");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "test");
    vi.stubEnv("RESEND_API_KEY", "test");
    vi.stubEnv("CONTACT_FROM_EMAIL", "Website <contact@example.com>");
    insert.mockResolvedValue({ error: null });
    provider.mockResolvedValue(new Response(JSON.stringify({ id: "email-id" })));
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    vi.resetAllMocks();
  });

  it("emails both owners and sends a fixed receipt to the visitor", async () => {
    const res = await POST(request());

    expect(res.status).toBe(201);
    await expect(res.json()).resolves.toEqual({ ok: true, delivery: "email" });
    expect(insert).toHaveBeenCalledWith(message);
    const [url, options] = provider.mock.calls[0];
    expect(url).toBe("https://api.resend.com/emails");
    expect(JSON.parse(String(options?.body))).toMatchObject({
      to: ["sumankattel62@gmail.com", "phuyalgaurav90@gmail.com"],
      reply_to: "client@example.com",
    });
    expect(new Headers(options?.headers).get("Idempotency-Key")).toBe(`contact/${id}`);
    const [, receiptOptions] = provider.mock.calls[1];
    const receipt = JSON.parse(String(receiptOptions?.body));
    expect(receipt.to).toBe("client@example.com");
    expect(receipt.text).not.toContain(message.message);
    expect(new Headers(receiptOptions?.headers).get("Idempotency-Key")).toMatch(/^contact-receipt\/\d{4}-\d{2}-\d{2}\/[a-f0-9]{64}$/);

  });

  it("reuses the delivery key when retrying an existing inbox entry", async () => {
    insert.mockResolvedValue({ error: { code: "23505" } });
    expect((await POST(request())).status).toBe(200);
    expect(new Headers(provider.mock.calls[0][1]?.headers).get("Idempotency-Key")).toBe(`contact/${id}`);
  });

  it("requires the visitor’s email and keeps topic and timing with the submission", async () => {
    expect((await POST(request({ ...message, email: "" }))).status).toBe(400);
    const response = await POST(request({ ...message, topic: "engineering", timing: "month" } as typeof message));
    expect(response.status).toBe(201);
    expect(insert).toHaveBeenCalledWith(expect.objectContaining({
      subject: "Engineering & construction · This month · Project inquiry",
    }));
  });

  it("reports inbox-only delivery when the sender is unavailable", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    const res = await POST(request());

    await expect(res.json()).resolves.toEqual({ ok: true, delivery: "inbox" });
    expect(insert).toHaveBeenCalledOnce();
    expect(provider).not.toHaveBeenCalled();
  });
});
