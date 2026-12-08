"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import { contactEmailLink } from "@/lib/contact";

export function ContactForm({ labels }: { labels: Record<string, string> }) {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [emailLink, setEmailLink] = useState<string>();
  const previousRequest = useRef<{ body: string; id: string } | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const values = {
      name: String(fields.get("name") ?? ""),
      email: String(fields.get("email") ?? ""),
      subject: String(fields.get("subject") ?? ""),
      message: String(fields.get("message") ?? ""),
      website: String(fields.get("website") ?? ""),
    };
    const body = JSON.stringify(values);
    const id = previousRequest.current?.body === body
      ? previousRequest.current.id
      : crypto.randomUUID();
    previousRequest.current = { body, id };
    setPending(true);
    setMessage("");
    setEmailLink(undefined);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify({ ...values, id }),
        headers: { "Content-Type": "application/json" },
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Your message could not be saved.");
      }
      if (result.delivery === "email") {
        setMessage("Thank you. Your message was sent.");
      } else {
        setMessage("Your message was saved to the website inbox. You can also email a copy to both recipients.");
        setEmailLink(contactEmailLink(values));
      }
      form.reset();
      previousRequest.current = null;
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Your message could not be saved.");
      setEmailLink(contactEmailLink(values));
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} aria-describedby="form-status">
      <fieldset disabled={pending} className="max-w-xl space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="grid gap-2 font-medium">
            {labels.name_label || "Name"}
            <input required minLength={2} maxLength={100} name="name" autoComplete="name" className="contact-field" />
          </label>
          <label className="grid gap-2 font-medium">
            {labels.email_label || "Email"}
            <input required maxLength={254} name="email" type="email" autoComplete="email" className="contact-field" />
          </label>
        </div>
        <label className="grid gap-2 font-medium">
          {labels.subject_label || "Subject (optional)"}
          <input name="subject" maxLength={160} className="contact-field" />
        </label>
        <label className="grid gap-2 font-medium">
          {labels.message_label || "Message"}
          <textarea required name="message" minLength={10} maxLength={4000} rows={6} className="contact-field" />
        </label>
        <label className="sr-only" aria-hidden="true">
          Website
          <input tabIndex={-1} name="website" autoComplete="off" />
        </label>
        <button className="button primary" type="submit">
          <Send size={16} aria-hidden="true" />
          {pending ? labels.sending_label || "Sending…" : labels.send_label || "Send message"}
        </button>
      </fieldset>
      <p id="form-status" className="mt-4 text-sm text-muted" aria-live="polite">{message}</p>
      {emailLink && (
        <a className="text-link mt-2" href={emailLink}>
          Open email app <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      )}
    </form>
  );
}
