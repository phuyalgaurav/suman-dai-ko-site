import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/database.types";
export async function POST(request: Request) {
  const parsed = contactSchema.safeParse(
    await request.json().catch(() => null),
  );
  if (!parsed.success)
    return NextResponse.json(
      { error: "Please check the form and try again." },
      { status: 400 },
    );
  if (parsed.data.website) return NextResponse.json({ ok: true });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL,
    key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key)
    return NextResponse.json(
      { error: "The contact form is not configured yet." },
      { status: 503 },
    );
  const { website, ...submission } = parsed.data;
  const { error } = await createClient<Database>(url, key)
    .from("contact_submissions")
    .insert(submission);
  return error
    ? NextResponse.json(
        { error: "Unable to send your message right now." },
        { status: 500 },
      )
    : NextResponse.json({ ok: true }, { status: 201 });
}
