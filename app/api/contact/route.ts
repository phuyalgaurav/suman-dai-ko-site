import { randomUUID } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { contactRecipients } from "@/lib/contact";
import type { Database } from "@/lib/database.types";
import { contactSchema, type ContactInput } from "@/lib/validation";

const submissionLimit = 24_000;

async function deliver(
  id: string,
  submission: Pick<ContactInput, "name" | "email" | "subject" | "message">,
) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) return false;

  const subject = submission.subject?.replace(/[\r\n]+/g, " ") || "New website message";
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `contact/${id}`,
      },
      body: JSON.stringify({
        from,
        to: contactRecipients,
        reply_to: submission.email,
        subject: `[Suman Kattel] ${subject}`,
        text: `From ${submission.name} (${submission.email})\n\n${submission.message}`,
      }),
      signal: AbortSignal.timeout(8_000),
    });
    if (response.ok) return true;
    console.error("Contact email rejected by provider", { status: response.status });
  } catch {
    console.error("Contact email provider unavailable");
  }
  return false;
}

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return NextResponse.json({ error: "Use the contact page to send a message." }, { status: 403 });
  }
  if (Number(request.headers.get("content-length")) > submissionLimit) {
    return NextResponse.json({ error: "Your message is too long." }, { status: 413 });
  }
  const body = await request.text().catch(() => "");
  if (body.length > submissionLimit) {
    return NextResponse.json({ error: "Your message is too long." }, { status: 413 });
  }
  const parsed = contactSchema.safeParse(await Promise.resolve().then(() => JSON.parse(body)).catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the form and try again." }, { status: 400 });
  }
  if (parsed.data.website) return NextResponse.json({ ok: true, delivery: "email" });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    return NextResponse.json({ error: "The website inbox is unavailable right now." }, { status: 503 });
  }

  const { id = randomUUID(), name, email, subject, message } = parsed.data;
  const submission = { name, email, subject: subject || null, message };
  const { error } = await createClient<Database>(url, key, { auth: { persistSession: false } })
    .from("contact_submissions")
    .insert({ id, ...submission });

  // A repeat of the same form submission can retry email without duplicating the inbox item.
  if (error && error.code !== "23505") {
    console.error("Contact message could not be saved", { code: error.code });
    return NextResponse.json({ error: "The website inbox is unavailable right now." }, { status: 503 });
  }

  const emailed = await deliver(id, { name, email, subject, message });
  return NextResponse.json({ ok: true, delivery: emailed ? "email" : "inbox" }, { status: error ? 200 : 201 });
}
