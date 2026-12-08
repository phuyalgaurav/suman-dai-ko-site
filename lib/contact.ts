import type { ContactInput } from "@/lib/validation";

export const contactRecipients = [
  "sumankattel62@gmail.com",
  "phuyalgaurav90@gmail.com",
] as const;

export function contactEmailLink(submission?: Pick<ContactInput, "name" | "email" | "subject" | "message">) {
  const address = `mailto:${contactRecipients.join(",")}`;
  if (!submission) return address;
  const subject = submission.subject?.trim() || "Message for Suman Kattel";
  const body = `${submission.message}\r\n\r\nFrom ${submission.name} (${submission.email})`;
  return `${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
