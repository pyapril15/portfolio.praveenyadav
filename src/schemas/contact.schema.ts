import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(120, "Name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Please enter a valid email address.")
    .max(254, "Email address is too long.")
    .transform((value) => value.toLowerCase()),
  subject: z
    .string()
    .trim()
    .min(2, "Please add a short subject.")
    .max(160, "Subject must be 160 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters in your message.")
    .max(5000, "Message must be 5000 characters or fewer."),
  /** Hidden honeypot field — bots fill it, humans leave it blank. */
  company: z.string().optional().default(""),
});

export const contactResultSchema = z.object({
  receivedAt: z.string(),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactResult = z.infer<typeof contactResultSchema>;
