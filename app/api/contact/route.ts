import { createHash, randomUUID } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { contactRecipients, formatContact } from "@/lib/contact";
import type { Database } from "@/lib/database.types";
import { contactSchema, type ContactInput } from "@/lib/validation";

const submissionLimit = 24_000;

type Email = {
  to: string | readonly string[];
  reply_to: string;
  subject: string;
  text: string;
};

async function sendWithResend(
  sender: { apiKey: string; from: string },
  key: string,
  email: Email,
) {
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${sender.apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": key,
      },
      body: JSON.stringify({ from: sender.from, ...email }),
      signal: AbortSignal.timeout(7_000),
    });
    if (response.ok) return true;
    console.error("Contact email rejected by provider", { status: response.status });
  } catch {
    console.error("Contact email provider unavailable");
  }
  return false;
}

async function deliver(id: string, submission: ContactInput) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) return false;

  const sender = { apiKey, from };
  const { subject, message } = formatContact(submission);
  const subjectLine = subject.replace(/[\r\n]+/g, " ") || "New website message";
  const sent = await sendWithResend(sender, `contact/${id}`, {
    to: contactRecipients,
    reply_to: submission.email,
    subject: `[Suman Kattel] ${subjectLine}`,
    text: `From ${submission.name} (${submission.email})\n\n${message}`,
  });
  if (sent) {
    // Send one fixed receipt per address per UTC day. Visitor-written content
    // goes only to the site owners, never to the address entered in the form.
    const email = submission.email.toLowerCase();
    const today = new Date().toISOString().slice(0, 10);
    const recipientKey = createHash("sha256").update(email).digest("hex");
    await sendWithResend(sender, `contact-receipt/${today}/${recipientKey}`, {
      to: email,
      reply_to: contactRecipients[0],
      subject: "Suman Kattel received your inquiry",
      text: "Thanks for reaching out through sumankattel.com.np. Your message was sent to Suman’s team. You can reply to this email if you need to add anything.",
    });
  }
  return sent;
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
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Please check the form and try again." }, { status: 400 });
  }
  if (parsed.data.website) return NextResponse.json({ ok: true, delivery: "email" });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    return NextResponse.json({ error: "The website inbox is unavailable right now." }, { status: 503 });
  }

  const { id = randomUUID(), name, email } = parsed.data;
  const { subject, message } = formatContact(parsed.data);
  const { error } = await createClient<Database>(url, key, { auth: { persistSession: false } })
    .from("contact_submissions")
    .insert({ id, name, email, subject: subject || null, message });

  // A repeat of the same form submission can retry email without duplicating the inbox item.
  if (error && error.code !== "23505") {
    console.error("Contact message could not be saved", { code: error.code });
    return NextResponse.json({ error: "The website inbox is unavailable right now." }, { status: 503 });
  }

  const emailed = await deliver(id, parsed.data);
  return NextResponse.json({ ok: true, delivery: emailed ? "email" : "inbox" }, { status: error ? 200 : 201 });
}
