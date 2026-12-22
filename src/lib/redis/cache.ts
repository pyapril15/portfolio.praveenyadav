import { type z } from "zod";
import { getRedisClient } from "@/lib/redis/client";
import { CACHE_TTL } from "@/lib/redis/keys";
import { logger } from "@/lib/logger";

export interface CacheResult<T> {
  data: T;
  source: "redis" | "supabase";
  updatedAt: string;
}

/**
 * Read-through cache helper backed by Upstash Redis with Zod validation.
 * Corrupt or schema-mismatched cache entries are automatically evicted.
 * If Redis is unavailable or throws, transparently invokes `fetcher()`.
 */
export async function withCache<T>(
  key: string,
  schema: z.ZodType<T>,
  fetcher: () => Promise<T>,
  ttlSeconds: number = CACHE_TTL.standard,
): Promise<CacheResult<T>> {
  const redis = getRedisClient();

  if (redis) {
    try {
      const raw = await redis.get<unknown>(key);
      if (raw !== null && raw !== undefined) {
        const parsed = schema.safeParse(raw);
        if (parsed.success) {
          return {
            data: parsed.data,
            source: "redis",
            updatedAt: new Date().toISOString(),
          };
        }

        // Auto-evict corrupt or outdated cache entries
        logger.warn("Evicting corrupt Redis cache entry.", {
          scope: "redis.cache",
          key,
        });
        await redis.del(key).catch(() => undefined);
      }
    } catch (error) {
      logger.warn("Redis read failed; falling back to Supabase.", {
        scope: "redis.cache",
        key,
        error,
      });
    }
  }

  const freshData = await fetcher();

  if (redis) {
    try {
      const validated = schema.safeParse(freshData);
      if (validated.success) {
        await redis.set(key, validated.data, { ex: ttlSeconds });
      }
    } catch (error) {
      logger.warn("Redis write failed; returning fresh Supabase data.", {
        scope: "redis.cache",
        key,
        error,
      });
    }
  }

  return {
    data: freshData,
    source: "supabase",
    updatedAt: new Date().toISOString(),
  };
}

export async function invalidateCacheKeys(keys: string[]): Promise<number> {
  const redis = getRedisClient();
  if (!redis || keys.length === 0) return 0;

  try {
    const unique = Array.from(new Set(keys.filter(Boolean)));
    if (unique.length === 0) return 0;
    return await redis.del(...unique);
  } catch (error) {
    logger.warn("Failed to invalidate Redis cache keys.", {
      scope: "redis.cache",
      keys,
      error,
    });
    return 0;
  }
}
