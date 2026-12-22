import { z } from "zod";

/**
 * Exact Supabase `projects` row schema (keeping every DB column name intact).
 */
export const projectRowSchema = z.object({
  id: z.union([z.string(), z.number()]).transform(String),
  slug: z.string().min(1),
  title: z.string().min(1),
  category: z.string().nullable().optional(),
  short_description: z.string().nullable().optional(),
  content_md: z.string().nullable().optional(),
  tech_stack: z.array(z.string()).nullable().optional(),
  thumbnail_url: z.string().nullable().optional(),
  portfolio_image_url: z.string().nullable().optional(),
  cover_image_url: z.string().nullable().optional(),
  live_url: z.string().nullable().optional(),
  repo_url: z.string().nullable().optional(),
  is_featured: z.boolean().nullable().optional(),
  is_published: z.boolean().nullable().optional(),
  sort_order: z.number().nullable().optional(),
  created_at: z.string().nullable().optional(),
  updated_at: z.string().nullable().optional(),
});

export const projectSchema = z.object({
  id: z.string(),
  slug: z.string().min(1),
  title: z.string().min(1),
  category: z.string(),
  category_label: z.string(),
  short_description: z.string(),
  content_md: z.string(),
  tech_stack: z.array(z.string()),
  portfolio_image_url: z.string().nullable(),
  cover_image_url: z.string().nullable(),
  thumbnail_url: z.string().nullable(),
  live_url: z.string().nullable(),
  repo_url: z.string().nullable(),
  is_featured: z.boolean(),
  is_published: z.boolean(),
  sort_order: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const projectsArraySchema = z.array(projectSchema);

export const skillCategorySchema = z.enum([
  "Mobile & Cross-Platform",
  "Web & Frontend",
  "Backend, Cloud & APIs",
  "Python, AI & Desktop",
  "Tools & Other",
]);

export const skillEntrySchema = z.object({
  name: z.string().min(1),
  category: skillCategorySchema,
  count: z.number().int().positive(),
  projectSlugs: z.array(z.string()),
});

export const skillsArraySchema = z.array(skillEntrySchema);

export type ProjectRow = z.infer<typeof projectRowSchema>;
export type Project = z.infer<typeof projectSchema>;
export type SkillCategory = z.infer<typeof skillCategorySchema>;
export type SkillEntry = z.infer<typeof skillEntrySchema>;
