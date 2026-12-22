import { z } from "zod";

export const profileRowSchema = z.object({
  id: z.string().optional(),
  full_name: z.string().nullable().optional(),
  headline: z.string().nullable().optional(),
  location: z.string().nullable().optional(),
  bio: z.string().nullable().optional(),
  status_badge: z.string().nullable().optional(),
  hero_image_url: z.string().nullable().optional(),
  resume_pdf_url: z.string().nullable().optional(),
  email: z.string().nullable().optional(),
  github_url: z.string().nullable().optional(),
  linkedin_url: z.string().nullable().optional(),
  updated_at: z.string().nullable().optional(),
});

export const siteProfileSchema = z.object({
  full_name: z.string().min(1),
  headline: z.string().min(1),
  location: z.string().min(1),
  bio: z.string().min(1),
  status_badge: z.string().nullable(),
  hero_image_url: z.string().nullable(),
  resume_pdf_url: z.string().nullable(),
  email: z.string().email(),
  github_url: z.string().url(),
  linkedin_url: z.string().url(),
  website_url: z.string().url(),
  blog_url: z.string().url(),
  education_summary: z.string().min(1),
  updated_at: z.string(),
});

export type ProfileRow = z.infer<typeof profileRowSchema>;
export type SiteProfile = z.infer<typeof siteProfileSchema>;
