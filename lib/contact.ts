import type { ContactInput } from "@/lib/validation";

export const contactRecipients = [
  "sumankattel62@gmail.com",
  "phuyalgaurav90@gmail.com",
] as const;

export const contactTopics = {
  engineering: { label: "Engineering & construction", prompt: "What are you building, where is it, and what support would help?" },
  community: { label: "Community & volunteering", prompt: "Tell me about your initiative and how I can take part." },
  sport: { label: "Para cycling & sports", prompt: "Share the event or program, who it supports, and the kind of help you need." },
  media: { label: "Media, speaking & collaborations", prompt: "Tell me about the story, audience, or collaboration you have in mind." },
  other: { label: "Something else", prompt: "Tell me what you have in mind and how I can help." },
} as const;

export const contactTiming = {
  week: "This week",
  month: "This month",
  ahead: "Planning ahead",
} as const;

export type ContactTopic = keyof typeof contactTopics;
export type ContactTiming = keyof typeof contactTiming;
type Draft = Pick<ContactInput, "name" | "email" | "subject" | "message" | "topic" | "timing">;

export function formatContact(draft: Draft) {
  const topic = draft.topic && contactTopics[draft.topic]?.label;
  const timing = draft.timing && contactTiming[draft.timing];
  const subject = [topic, timing, draft.subject?.trim()].filter(Boolean).join(" · ");
  return { subject, message: draft.message };
}

export function contactEmailLink(submission?: Draft) {
  const address = `mailto:${contactRecipients.join(",")}`;
  if (!submission) return address;
  const { subject, message } = formatContact(submission);
  const body = `${message}\r\n\r\nFrom ${submission.name} (${submission.email})`;
  return `${address}?subject=${encodeURIComponent(subject || "Message for Suman Kattel")}&body=${encodeURIComponent(body)}`;
}
