import { z } from "zod";

/**
 * Exact Supabase `posts` row schema (keeping every DB column name intact).
 */
export const articleRowSchema = z.object({
  id: z.union([z.string(), z.number()]).transform(String),
  slug: z.string().min(1),
  title: z.string().min(1),
  category: z.string().nullable().optional(),
  excerpt: z.string().nullable().optional(),
  content_md: z.string().nullable().optional(),
  cover_image_url: z.string().nullable().optional(),
  status: z.string().nullable().optional(),
  is_featured: z.boolean().nullable().optional(),
  published_at: z.string().nullable().optional(),
  read_time_minutes: z.number().nullable().optional(),
  canonical_url: z.string().nullable().optional(),
  created_at: z.string().nullable().optional(),
  updated_at: z.string().nullable().optional(),
});

export const articleSchema = z.object({
  id: z.string(),
  slug: z.string().min(1),
  title: z.string().min(1),
  category: z.string(),
  category_label: z.string(),
  excerpt: z.string(),
  content_md: z.string(),
  cover_image_url: z.string().nullable(),
  status: z.string(),
  is_featured: z.boolean(),
  is_published: z.boolean(),
  published_at: z.string().nullable(),
  read_time_minutes: z.number().nullable(),
  canonical_url: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const articlesArraySchema = z.array(articleSchema);

export const articlesBundleSchema = z.object({
  published: articlesArraySchema,
  upcoming: articlesArraySchema,
});

export type ArticleRow = z.infer<typeof articleRowSchema>;
export type Article = z.infer<typeof articleSchema>;
export type ArticlesBundle = z.infer<typeof articlesBundleSchema>;
