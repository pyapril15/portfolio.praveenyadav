import { Redis } from "@upstash/redis"
import { getServerEnv } from "@/schemas/env.schema"
import { logger } from "@/lib/logger"

let redisInstance: Redis | null = null
let lastMissingWarningAt = 0

/**
 * Lazily creates an Upstash Redis client, returning `null` cleanly when
 * `UPSTASH_REDIS_REST_URL` or `UPSTASH_REDIS_REST_TOKEN` are missing or invalid.
 * Only caches live instances so late-loaded env vars are never permanently ignored.
 */
export function getRedisClient(): Redis | null {
  if (redisInstance) return redisInstance

  // Skip Redis HTTP calls during `next build` static prerendering so ISR routes
  // stay cleanly static with zero `no-store` dynamic-usage warnings.
  if (process.env.NEXT_PHASE === "phase-production-build") {
    logger.info("cache:bypass (build phase)", {
      scope: "redis.client",
      reason: "phase-production-build",
    })
    return null
  }

  const env = getServerEnv()
  if (!env.UPSTASH_REDIS_REST_URL || !env.UPSTASH_REDIS_REST_TOKEN) {
    const now = Date.now()
    if (now - lastMissingWarningAt > 30_000) {
      lastMissingWarningAt = now
      logger.warn("cache:bypass (missing Upstash Redis env vars)", {
        scope: "redis.client",
        hasUrl: Boolean(env.UPSTASH_REDIS_REST_URL),
        hasToken: Boolean(env.UPSTASH_REDIS_REST_TOKEN),
      })
    }
    return null
  }

  try {
    redisInstance = new Redis({
      url: env.UPSTASH_REDIS_REST_URL,
      token: env.UPSTASH_REDIS_REST_TOKEN,
    })
    return redisInstance
  } catch (error) {
    logger.warn("cache:bypass (failed to initialize Upstash Redis client)", {
      scope: "redis.client",
      error,
    })
    return null
  }
}

/**
 * Fixed-window rate limiter backed by Upstash Redis.
 * Fails open gracefully if Redis is unavailable so forms continue to work.
 */
export async function checkRateLimit(
  key: string,
  limit: number,
  windowSeconds: number,
): Promise<{ allowed: boolean; remaining: number }> {
  const redis = getRedisClient()
  if (!redis) return { allowed: true, remaining: limit }

  try {
    const count = await redis.incr(key)
    if (count === 1) {
      await redis.expire(key, windowSeconds)
    }
    return {
      allowed: count <= limit,
      remaining: Math.max(0, limit - count),
    }
  } catch (error) {
    logger.warn("Rate limit check failed; allowing request.", {
      scope: "redis.ratelimit",
      key,
      error,
    })
    return { allowed: true, remaining: limit }
  }
}
