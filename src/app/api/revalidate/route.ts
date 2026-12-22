import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { timingSafeEqual } from "crypto";
import { z } from "zod";
import { logger } from "@/lib/logger";
import { invalidateCacheKeys } from "@/lib/redis/cache";
import { CACHE_KEYS, CACHE_TAGS } from "@/lib/redis/keys";
import { getServerEnv } from "@/schemas/env.schema";

const revalidateBodySchema = z.object({
  scope: z
    .enum(["all", "profile", "projects", "skills", "articles", "sitemap"])
    .optional()
    .default("all"),
  slug: z.string().trim().min(1).optional(),
});

function safeEquals(a: string, b: string): boolean {
  const bufA = new TextEncoder().encode(a);
  const bufB = new TextEncoder().encode(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

function extractToken(request: Request): string | null {
  const headerToken = request.headers.get("x-revalidate-secret")?.trim();
  if (headerToken) return headerToken;

  const authHeader = request.headers.get("authorization")?.trim();
  if (authHeader?.toLowerCase().startsWith("bearer ")) {
    return authHeader.slice(7).trim() || null;
  }
  return null;
}

/**
 * Cache invalidation webhook for `admin.praveenyadav.in`.
 * Deletes targeted Upstash Redis keys and revalidates Next.js paths/tags.
 */
export async function POST(request: Request) {
  const env = getServerEnv();
  if (!env.REVALIDATE_SECRET) {
    return NextResponse.json(
      {
        status: "error",
        message: "Revalidation webhook is not configured.",
        code: "REVALIDATE_NOT_CONFIGURED",
        retryable: false,
      },
      { status: 503 },
    );
  }

  const providedToken = extractToken(request);
  if (!providedToken || !safeEquals(providedToken, env.REVALIDATE_SECRET)) {
    return NextResponse.json(
      {
        status: "error",
        message: "Unauthorized revalidation request.",
        code: "UNAUTHORIZED",
        retryable: false,
      },
      { status: 401 },
    );
  }

  const rawBody = await request.json().catch(() => ({}));
  const parsed = revalidateBodySchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        status: "error",
        message: "Invalid revalidation payload.",
        code: "VALIDATION_ERROR",
        retryable: false,
      },
      { status: 400 },
    );
  }

  const { scope, slug } = parsed.data;
  const keysToDelete: string[] = [];
  const pathsToRevalidate: string[] = [];
  const tagsToRevalidate: string[] = [];

  if (scope === "all" || scope === "profile") {
    keysToDelete.push(CACHE_KEYS.profile);
    pathsToRevalidate.push("/", "/about", "/contact");
    tagsToRevalidate.push(CACHE_TAGS.profile);
  }

  if (scope === "all" || scope === "projects" || scope === "skills") {
    keysToDelete.push(
      CACHE_KEYS.projectsAll,
      CACHE_KEYS.skillsDerived,
      CACHE_KEYS.sitemap,
    );
    pathsToRevalidate.push(
      "/",
      "/about",
      "/projects",
      "/skills",
      "/sitemap.xml",
    );
    tagsToRevalidate.push(
      CACHE_TAGS.projects,
      CACHE_TAGS.skills,
      CACHE_TAGS.sitemap,
    );
    if (slug) {
      keysToDelete.push(CACHE_KEYS.projectBySlug(slug));
      pathsToRevalidate.push(`/projects/${slug}`);
    }
  }

  if (scope === "all" || scope === "articles") {
    keysToDelete.push(CACHE_KEYS.articlesAll, CACHE_KEYS.sitemap);
    pathsToRevalidate.push("/", "/about", "/articles", "/sitemap.xml");
    tagsToRevalidate.push(CACHE_TAGS.articles, CACHE_TAGS.sitemap);
    if (slug) {
      pathsToRevalidate.push(`/articles/${slug}`);
    }
  }

  if (scope === "sitemap") {
    keysToDelete.push(CACHE_KEYS.sitemap);
    pathsToRevalidate.push("/sitemap.xml");
    tagsToRevalidate.push(CACHE_TAGS.sitemap);
  }

  const deletedCount = await invalidateCacheKeys(keysToDelete);
  for (const p of Array.from(new Set(pathsToRevalidate))) revalidatePath(p);
  for (const t of Array.from(new Set(tagsToRevalidate))) revalidateTag(t, { expire: 0 });

  logger.info("Cache revalidated via webhook.", {
    scope: "api.revalidate",
    targetScope: scope,
    slug: slug ?? null,
    deletedKeys: deletedCount,
  });

  return NextResponse.json({
    status: "success",
    source: "redis",
    updatedAt: new Date().toISOString(),
    data: {
      scope,
      slug: slug ?? null,
      deletedKeys: deletedCount,
      revalidatedPaths: Array.from(new Set(pathsToRevalidate)),
    },
  });
}
