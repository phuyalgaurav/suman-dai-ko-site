import { z } from "zod";
import { contactTiming, contactTopics, formatContact, type ContactTiming, type ContactTopic } from "./contact";

export const contactSchema = z.object({
  id: z.uuid().optional(),
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email.").max(254),
  subject: z.string().trim().max(160).optional(),
  message: z.string().trim().min(10, "Please write at least 10 characters.").max(4000),
  website: z.string().max(200).optional(),
  topic: z.enum(Object.keys(contactTopics) as ContactTopic[]).optional(),
  timing: z.enum(Object.keys(contactTiming) as ContactTiming[]).optional(),
}).superRefine((draft, context) => {
  if (formatContact(draft).subject.length > 160) {
    context.addIssue({ code: "custom", path: ["subject"], message: "Please shorten the subject." });
  }
});
export type ContactInput = z.infer<typeof contactSchema>;
