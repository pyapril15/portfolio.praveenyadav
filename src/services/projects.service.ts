import { logger } from "@/lib/logger";
import { withCache } from "@/lib/redis/cache";
import { CACHE_KEYS, CACHE_TTL } from "@/lib/redis/keys";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import {
  emptyState,
  errorState,
  normalizeCategoryLabel,
  notFoundState,
  successState,
  type DataState,
} from "@/schemas/common.schema";
import {
  projectRowSchema,
  projectSchema,
  projectsArraySchema,
  type Project,
} from "@/schemas/project.schema";

function mapProjectRow(raw: unknown): Project | null {
  const parsed = projectRowSchema.safeParse(raw);
  if (!parsed.success) {
    logger.warn("Skipped malformed project row.", {
      scope: "services.projects",
      error: parsed.error.message,
    });
    return null;
  }

  const row = parsed.data;
  const category = row.category?.trim() || "Web Development";
  const shortDescription = row.short_description?.trim() || "";

  return {
    id: row.id,
    slug: row.slug.trim(),
    title: row.title.trim(),
    category,
    category_label: normalizeCategoryLabel(category),
    short_description: shortDescription,
    content_md: row.content_md?.trim() || shortDescription,
    tech_stack: (row.tech_stack || []).map((t) => t.trim()).filter(Boolean),
    portfolio_image_url: row.portfolio_image_url?.trim() || null,
    cover_image_url: row.cover_image_url?.trim() || null,
    thumbnail_url: row.thumbnail_url?.trim() || null,
    live_url: row.live_url?.trim() || null,
    repo_url: row.repo_url?.trim() || null,
    is_featured: Boolean(row.is_featured),
    is_published: row.is_published ?? true,
    sort_order: row.sort_order ?? 999,
    created_at: row.created_at || new Date(0).toISOString(),
    updated_at: row.updated_at || row.created_at || new Date(0).toISOString(),
  };
}

export async function getProjectsState(): Promise<DataState<Project[]>> {
  const supabase = createServerSupabaseClient();
  if (!supabase) {
    return errorState(
      "Projects are temporarily unavailable. Please try again soon.",
      {
        code: "MISSING_BACKEND_CONFIG",
        retryable: false,
      },
    );
  }

  try {
    const result = await withCache(
      CACHE_KEYS.projectsAll,
      projectsArraySchema,
      async () => {
        const { data, error } = await supabase.from("projects").select("*");
        if (error) throw new Error(error.message);

        return (data || [])
          .map(mapProjectRow)
          .filter((item): item is Project => item !== null && item.is_published)
          .sort((a, b) => {
            if (a.sort_order !== b.sort_order)
              return a.sort_order - b.sort_order;
            return (
              new Date(b.created_at).getTime() -
              new Date(a.created_at).getTime()
            );
          });
      },
      CACHE_TTL.standard,
    );

    if (result.data.length === 0) {
      return emptyState(
        "No published projects are available yet. Check back soon!",
        {
          actionLabel: "Visit GitHub",
          actionHref: "https://github.com/pyapril15",
        },
      );
    }

    return successState(result.data, result.source, result.updatedAt);
  } catch (error) {
    logger.error("Failed to fetch projects.", {
      scope: "services.projects",
      error,
    });
    return errorState(
      "Could not load projects right now. Please try again shortly.",
      {
        code: "PROJECTS_FETCH_ERROR",
        retryable: true,
      },
    );
  }
}

export async function getProjectBySlugState(
  slug: string,
): Promise<DataState<Project>> {
  const normalizedSlug = slug.trim();
  if (!normalizedSlug) return notFoundState("project", slug);

  const supabase = createServerSupabaseClient();
  if (!supabase) {
    return errorState("Project details are temporarily unavailable.", {
      code: "MISSING_BACKEND_CONFIG",
      retryable: false,
    });
  }

  try {
    const result = await withCache(
      CACHE_KEYS.projectBySlug(normalizedSlug),
      projectSchema,
      async () => {
        const { data, error } = await supabase
          .from("projects")
          .select("*")
          .eq("slug", normalizedSlug)
          .eq("is_published", true)
          .limit(1);

        if (error) throw new Error(error.message);
        if (!data || data.length === 0) {
          throw new ProjectNotFoundSignal(normalizedSlug);
        }

        const mapped = mapProjectRow(data[0]);
        if (!mapped || !mapped.is_published) {
          throw new ProjectNotFoundSignal(normalizedSlug);
        }
        return mapped;
      },
      CACHE_TTL.standard,
    );

    return successState(result.data, result.source, result.updatedAt);
  } catch (error) {
    if (error instanceof ProjectNotFoundSignal) {
      return notFoundState("project", normalizedSlug);
    }
    logger.error("Failed to fetch project by slug.", {
      scope: "services.projects",
      slug: normalizedSlug,
      error,
    });
    return errorState(
      "Could not load this project right now. Please try again.",
      {
        code: "PROJECT_DETAIL_ERROR",
        retryable: true,
      },
    );
  }
}

class ProjectNotFoundSignal extends Error {
  constructor(slug: string) {
    super(`Project not found: ${slug}`);
    this.name = "ProjectNotFoundSignal";
  }
}
