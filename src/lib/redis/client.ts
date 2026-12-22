import { Redis } from "@upstash/redis";
import { getServerEnv } from "@/schemas/env.schema";
import { logger } from "@/lib/logger";

let redisInstance: Redis | null | undefined;

/**
 * Lazily creates an Upstash Redis client, returning `null` cleanly when
 * `UPSTASH_REDIS_REST_URL` or `UPSTASH_REDIS_REST_TOKEN` are missing or invalid.
 */
export function getRedisClient(): Redis | null {
  if (redisInstance !== undefined) return redisInstance;

  // Skip Redis HTTP calls during `next build` static prerendering so ISR routes
  // stay cleanly static with zero `no-store` dynamic-usage warnings.
  if (process.env.NEXT_PHASE === "phase-production-build") {
    return null;
  }

  const env = getServerEnv();
  if (!env.UPSTASH_REDIS_REST_URL || !env.UPSTASH_REDIS_REST_TOKEN) {
    redisInstance = null;
    return null;
  }

  try {
    redisInstance = new Redis({
      url: env.UPSTASH_REDIS_REST_URL,
      token: env.UPSTASH_REDIS_REST_TOKEN,
    });
    return redisInstance;
  } catch (error) {
    logger.warn(
      "Failed to initialize Upstash Redis client; falling back to Supabase.",
      {
        scope: "redis.client",
        error,
      },
    );
    redisInstance = null;
    return null;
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
  const redis = getRedisClient();
  if (!redis) return { allowed: true, remaining: limit };

  try {
    const count = await redis.incr(key);
    if (count === 1) {
      await redis.expire(key, windowSeconds);
    }
    return {
      allowed: count <= limit,
      remaining: Math.max(0, limit - count),
    };
  } catch (error) {
    logger.warn("Rate limit check failed; allowing request.", {
      scope: "redis.ratelimit",
      key,
      error,
    });
    return { allowed: true, remaining: limit };
  }
}
