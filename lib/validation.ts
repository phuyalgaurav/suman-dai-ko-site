import { z } from "zod";
export const contactSchema = z.object({ id: z.uuid().optional(), name: z.string().trim().min(2, "Please enter your name.").max(100), email: z.string().trim().email("Please enter a valid email.").max(254), subject: z.string().trim().max(160).optional().or(z.literal("")), message: z.string().trim().min(10, "Please write at least 10 characters.").max(4000), website: z.string().max(200).optional() });
export type ContactInput = z.infer<typeof contactSchema>;
