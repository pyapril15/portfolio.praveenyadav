import { type z } from "zod"
import { getRedisClient } from "@/lib/redis/client"
import { CACHE_TTL } from "@/lib/redis/keys"
import { logger } from "@/lib/logger"

export interface CacheResult<T> {
  data: T
  source: "redis" | "supabase"
  updatedAt: string
}

/**
 * Read-through cache helper backed by Upstash Redis with Zod validation.
 * - Upstash REST returns parsed JSON directly, so no manual `JSON.parse()` is used.
 * - Corrupt or schema-mismatched cache entries are logged and auto-evicted.
 * - Writes use `{ ex: ttlSeconds }` and are strictly awaited for serverless safety.
 */
export async function withCache<T>(
  key: string,
  schema: z.ZodType<T>,
  fetcher: () => Promise<T>,
  ttlSeconds: number = CACHE_TTL.standard,
): Promise<CacheResult<T>> {
  const redis = getRedisClient()

  if (!redis) {
    logger.info("cache:bypass", { scope: "redis.cache", key })
    const freshData = await fetcher()
    return {
      data: freshData,
      source: "supabase",
      updatedAt: new Date().toISOString(),
    }
  }

  try {
    const raw = await redis.get<unknown>(key)
    if (raw === null || raw === undefined) {
      logger.info("cache:miss", { scope: "redis.cache", key })
    } else {
      const parsed = schema.safeParse(raw)
      if (parsed.success) {
        logger.info("cache:hit", { scope: "redis.cache", key })
        return {
          data: parsed.data,
          source: "redis",
          updatedAt: new Date().toISOString(),
        }
      }

      logger.warn("cache:evict", {
        scope: "redis.cache",
        key,
        rawType: Array.isArray(raw) ? "array" : typeof raw,
        issues: parsed.error.issues.slice(0, 3).map((i) => `${i.path.join(".")}: ${i.message}`),
      })
      await redis.del(key).catch(() => undefined)
    }
  } catch (error) {
    logger.warn("cache:bypass (Redis read error)", {
      scope: "redis.cache",
      key,
      error,
    })
  }

  const freshData = await fetcher()

  try {
    const validated = schema.safeParse(freshData)
    if (validated.success) {
      await redis.set(key, validated.data, { ex: ttlSeconds })
      logger.info("cache:set", { scope: "redis.cache", key, ttlSeconds })
    } else {
      logger.warn("cache:bypass (fresh data failed Zod validation before set)", {
        scope: "redis.cache",
        key,
        issues: validated.error.issues.slice(0, 3).map((i) => `${i.path.join(".")}: ${i.message}`),
      })
    }
  } catch (error) {
    logger.warn("cache:bypass (Redis write error)", {
      scope: "redis.cache",
      key,
      error,
    })
  }

  return {
    data: freshData,
    source: "supabase",
    updatedAt: new Date().toISOString(),
  }
}

export async function invalidateCacheKeys(keys: string[]): Promise<number> {
  const redis = getRedisClient()
  if (!redis || keys.length === 0) return 0

  try {
    const unique = Array.from(new Set(keys.filter(Boolean)))
    if (unique.length === 0) return 0
    const deleted = await redis.del(...unique)
    logger.info("cache:evict", { scope: "redis.cache", keys: unique, deleted })
    return deleted
  } catch (error) {
    logger.warn("Failed to invalidate Redis cache keys.", {
      scope: "redis.cache",
      keys,
      error,
    })
    return 0
  }
}
