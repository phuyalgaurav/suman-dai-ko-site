"use client";
import { useState } from "react";
export function ContactForm({ labels }: { labels: Record<string, string> }) {
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");
  async function submit(f: FormData) {
    setState("sending");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify(Object.fromEntries(f)),
        headers: { "Content-Type": "application/json" },
      });
      const d = await r.json();
      setState(r.ok ? "success" : "error");
      setMessage(
        r.ok ? labels.success_text : (d.error ?? "Something went wrong."),
      );
    } catch {
      setState("error");
      setMessage("Your message could not be sent. Please try again.");
    }
  }
  return (
    <form
      action={submit}
      className="max-w-xl space-y-5"
      aria-describedby="form-status"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 font-medium">
          {labels.name_label}
          <input
            required
            name="name"
            className="border border-[#aab3ad] bg-transparent p-3"
          />
        </label>
        <label className="grid gap-2 font-medium">
          {labels.email_label}
          <input
            required
            name="email"
            type="email"
            className="border border-[#aab3ad] bg-transparent p-3"
          />
        </label>
      </div>
      <label className="grid gap-2 font-medium">
        {labels.subject_label}
        <input
          name="subject"
          className="border border-[#aab3ad] bg-transparent p-3"
        />
      </label>
      <label className="grid gap-2 font-medium">
        {labels.message_label}
        <textarea
          required
          name="message"
          rows={6}
          className="border border-[#aab3ad] bg-transparent p-3"
        />
      </label>
      <label className="sr-only" aria-hidden="true">
        Website
        <input tabIndex={-1} name="website" autoComplete="off" />
      </label>
      <button
        disabled={state === "sending"}
        className="button primary"
        type="submit"
      >
        {state === "sending" ? labels.sending_label : labels.send_label}
      </button>
      <p id="form-status" aria-live="polite">
        {message}
      </p>
    </form>
  );
}
