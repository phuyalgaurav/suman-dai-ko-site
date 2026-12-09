"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, ChevronDown, Send } from "lucide-react";
import { ContactBridge, type BridgePhase } from "./contact-bridge";
import { contactEmailLink, contactTiming, contactTopics, type ContactTiming, type ContactTopic } from "@/lib/contact";

export function ContactForm({ labels }: { labels: Record<string, string> }) {
  const [phase, setPhase] = useState<BridgePhase>("ready");
  const [attempt, setAttempt] = useState(0);
  const [topic, setTopic] = useState<ContactTopic | "">("");
  const [message, setMessage] = useState("");
  const [emailLink, setEmailLink] = useState<string>();
  const previousRequest = useRef<{ body: string; id: string } | null>(null);
  const bridge = useRef<HTMLDivElement>(null);
  const pending = phase === "sending";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const timing = String(fields.get("timing") ?? "") as ContactTiming | "";
    const values = {
      name: String(fields.get("name") ?? ""),
      email: String(fields.get("email") ?? ""),
      subject: String(fields.get("subject") ?? ""),
      message: String(fields.get("message") ?? ""),
      website: String(fields.get("website") ?? ""),
      topic: topic || undefined,
      timing: timing || undefined,
    };
    const body = JSON.stringify(values);
    const id = previousRequest.current?.body === body
      ? previousRequest.current.id
      : crypto.randomUUID();
    previousRequest.current = { body, id };
    setAttempt((current) => current + 1);
    setPhase("sending");
    setMessage("");
    setEmailLink(undefined);
    if (window.matchMedia("(max-width: 760px)").matches) {
      bridge.current?.scrollIntoView({
        block: "nearest",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify({ ...values, id }),
        headers: { "Content-Type": "application/json" },
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Your message could not be saved.");
      if (result.delivery === "email") {
        setPhase("sent");
        setMessage("Thank you. Your message was sent.");
      } else {
        setPhase("saved");
        setMessage("Your message was saved to the website inbox. You can also email a copy to both recipients.");
        setEmailLink(contactEmailLink(values));
      }
      form.reset();
      setTopic("");
      previousRequest.current = null;
    } catch (error) {
      setPhase("error");
      setMessage(error instanceof Error ? error.message : "Your message could not be saved.");
      setEmailLink(contactEmailLink(values));
    }
  }

  return (
    <div className="contact-workbench">
      <form onSubmit={submit} aria-describedby="form-status" aria-busy={pending}>
        <fieldset disabled={pending} className="contact-fields">
          <div className="contact-field-pair">
            <label>
              {labels.name_label || "Name"}
              <input required minLength={2} maxLength={100} name="name" autoComplete="name" placeholder="Your name" className="contact-field" />
            </label>
            <label>
              {labels.email_label || "Email"}
              <input required maxLength={254} name="email" type="email" autoComplete="email" placeholder="you@example.com" className="contact-field" />
            </label>
          </div>
          <label>
            Topic
            <span className="contact-select">
              <select className="contact-field" name="topic" required value={topic} onChange={(event) => setTopic(event.target.value as ContactTopic | "")}>
                <option value="" disabled>Choose a topic</option>
                {Object.entries(contactTopics).map(([value, item]) => <option key={value} value={value}>{item.label}</option>)}
              </select>
              <ChevronDown size={17} aria-hidden="true" />
            </span>
          </label>
          <label>
            {labels.message_label || "Message"}
            <textarea
              required name="message" minLength={10} maxLength={4000} rows={5} className="contact-field"
              placeholder={topic ? contactTopics[topic].prompt : "Tell me what you have in mind."}
            />
          </label>
          <details className="contact-subject">
            <summary>Add a subject or timeline <span>(optional)</span></summary>
            <div className="contact-field-pair">
              <label>
                Subject
                <input maxLength={94} name="subject" className="contact-field" />
              </label>
              <label>
                Preferred timing
                <span className="contact-select">
                  <select className="contact-field" name="timing" defaultValue="">
                    <option value="">No deadline</option>
                    {Object.entries(contactTiming).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                  </select>
                  <ChevronDown size={17} aria-hidden="true" />
                </span>
              </label>
            </div>
          </details>
          <label className="sr-only" aria-hidden="true">
            Website
            <input tabIndex={-1} name="website" autoComplete="off" />
          </label>
          <button className="button primary contact-submit" type="submit">
            <Send size={17} aria-hidden="true" />
            {pending ? labels.sending_label || "Sending…" : labels.send_label || "Send message"}
          </button>
        </fieldset>
        <p id="form-status" className="contact-feedback" data-phase={phase} aria-live="polite">{message}</p>
        {emailLink && (
          <a className="text-link mt-2" href={emailLink}>
            Open email app <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        )}
      </form>
      <div className="bridge-column" data-phase={phase} ref={bridge}>
        <ContactBridge phase={phase} attempt={attempt} />
      </div>
    </div>
  );
}
