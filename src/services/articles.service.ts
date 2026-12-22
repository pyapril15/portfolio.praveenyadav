import { SITE_CONFIG } from "@/config/site.config";
import { logger } from "@/lib/logger";
import { withCache } from "@/lib/redis/cache";
import { CACHE_KEYS, CACHE_TTL } from "@/lib/redis/keys";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import {
  articleRowSchema,
  articlesBundleSchema,
  type Article,
  type ArticlesBundle,
} from "@/schemas/article.schema";
import {
  emptyState,
  errorState,
  normalizeCategoryLabel,
  notFoundState,
  successState,
  type DataState,
} from "@/schemas/common.schema";

function mapArticleRow(raw: unknown): Article | null {
  const parsed = articleRowSchema.safeParse(raw);
  if (!parsed.success) {
    logger.warn("Skipped malformed article row.", {
      scope: "services.articles",
      error: parsed.error.message,
    });
    return null;
  }

  const row = parsed.data;
  const category = row.category?.trim() || "Articles";
  const status = (row.status || "draft").trim().toLowerCase();
  const excerpt = row.excerpt?.trim() || "";

  return {
    id: row.id,
    slug: row.slug.trim(),
    title: row.title.trim(),
    category,
    category_label: normalizeCategoryLabel(category),
    excerpt,
    content_md: row.content_md?.trim() || excerpt,
    cover_image_url: row.cover_image_url?.trim() || null,
    status,
    is_featured: Boolean(row.is_featured),
    is_published: status === "published",
    published_at: row.published_at || null,
    read_time_minutes: row.read_time_minutes ?? null,
    canonical_url: row.canonical_url?.trim() || null,
    created_at: row.created_at || new Date(0).toISOString(),
    updated_at: row.updated_at || row.created_at || new Date(0).toISOString(),
  };
}

export async function getArticlesBundleState(): Promise<
  DataState<ArticlesBundle>
> {
  const supabase = createServerSupabaseClient();
  if (!supabase) {
    return errorState(
      "Articles are temporarily unavailable. Please try again soon.",
      {
        code: "MISSING_BACKEND_CONFIG",
        retryable: false,
      },
    );
  }

  try {
    const result = await withCache(
      CACHE_KEYS.articlesAll,
      articlesBundleSchema,
      async () => {
        const { data, error } = await supabase.from("posts").select("*");
        if (error) throw new Error(error.message);

        const mapped = (data || [])
          .map(mapArticleRow)
          .filter((item): item is Article => item !== null)
          .sort((a, b) => {
            const aTime = new Date(a.published_at || a.created_at).getTime();
            const bTime = new Date(b.published_at || b.created_at).getTime();
            return bTime - aTime;
          });

        return {
          published: mapped.filter((post) => post.is_published),
          upcoming: mapped.filter((post) => post.status === "coming_soon"),
        };
      },
      CACHE_TTL.standard,
    );

    if (
      result.data.published.length === 0 &&
      result.data.upcoming.length === 0
    ) {
      return emptyState("Fresh engineering writeups are on the way.", {
        actionLabel: "Visit the blog",
        actionHref: SITE_CONFIG.ecosystem.blogUrl,
      });
    }

    return successState(result.data, result.source, result.updatedAt);
  } catch (error) {
    logger.error("Failed to fetch articles.", {
      scope: "services.articles",
      error,
    });
    return errorState(
      "Could not load articles right now. Please try again shortly.",
      {
        code: "ARTICLES_FETCH_ERROR",
        retryable: true,
      },
    );
  }
}

export async function getPublishedArticleBySlugState(
  slug: string,
): Promise<DataState<Article>> {
  const bundleState = await getArticlesBundleState();
  if (bundleState.status === "error") return bundleState;
  if (bundleState.status === "loading") return bundleState;
  if (bundleState.status !== "success") return notFoundState("article", slug);

  const match = bundleState.data.published.find(
    (item) => item.slug === slug.trim(),
  );
  if (!match) return notFoundState("article", slug);

  return successState(match, bundleState.source, bundleState.updatedAt);
}
