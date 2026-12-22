import { z } from "zod";

export const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Please enter a valid email address.")
    .max(254, "Email address is too long.")
    .transform((value) => value.toLowerCase()),
  /** Hidden honeypot field — bots fill it, humans leave it blank. */
  company: z.string().optional().default(""),
});

export const newsletterResultSchema = z.object({
  email: z.string().email(),
  alreadySubscribed: z.boolean().default(false),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;
export type NewsletterResult = z.infer<typeof newsletterResultSchema>;
