/**
 * Versioned Upstash Redis cache key registry.
 * Bump the version segment (`v1` → `v2`) if serialized shapes change.
 */
export const CACHE_KEYS = {
  profile: "pf:v1:profile",
  projectsAll: "pf:v1:projects:all",
  projectBySlug: (slug: string) => `pf:v1:project:${slug}`,
  skillsDerived: "pf:v1:skills:derived",
  articlesAll: "pf:v1:articles:all",
  sitemap: "pf:v1:sitemap",
} as const;

export const CACHE_TTL = {
  short: 120,
  standard: 300,
  long: 900,
} as const;

export const CACHE_TAGS = {
  profile: "profile",
  projects: "projects",
  skills: "skills",
  articles: "articles",
  sitemap: "sitemap",
} as const;
