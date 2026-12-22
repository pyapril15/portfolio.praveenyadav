import { z } from "zod"
import { logger } from "@/lib/logger"

export const serverEnvSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url().optional(),
  NEXT_PUBLIC_SUPABASE_URL: z.string().url().optional(),
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: z.string().min(1).optional(),
  UPSTASH_REDIS_REST_URL: z.string().url().optional(),
  UPSTASH_REDIS_REST_TOKEN: z.string().min(1).optional(),
  REVALIDATE_SECRET: z.string().min(1).optional(),
})

export type ServerEnv = z.infer<typeof serverEnvSchema>

function emptyToUndefined(value: string | undefined): string | undefined {
  const trimmed = value?.trim()
  return trimmed && trimmed.length > 0 ? trimmed : undefined
}

function parseField<T extends z.ZodTypeAny>(
  name: keyof ServerEnv,
  schema: T,
  value: string | undefined,
): z.infer<T> | undefined {
  if (value === undefined) return undefined
  const parsed = schema.safeParse(value)
  if (!parsed.success) {
    logger.warn("Invalid environment variable format; treating as unset.", {
      scope: "env.schema",
      variable: name,
    })
    return undefined
  }
  return parsed.data
}

/**
 * Safely parses runtime env vars per field so one invalid optional variable
 * never silently disables Supabase or Upstash Redis.
 */
export function getServerEnv(): ServerEnv {
  return {
    NEXT_PUBLIC_SITE_URL: parseField(
      "NEXT_PUBLIC_SITE_URL",
      z.string().url(),
      emptyToUndefined(process.env.NEXT_PUBLIC_SITE_URL),
    ),
    NEXT_PUBLIC_SUPABASE_URL: parseField(
      "NEXT_PUBLIC_SUPABASE_URL",
      z.string().url(),
      emptyToUndefined(process.env.NEXT_PUBLIC_SUPABASE_URL),
    ),
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: parseField(
      "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
      z.string().min(1),
      emptyToUndefined(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY),
    ),
    UPSTASH_REDIS_REST_URL: parseField(
      "UPSTASH_REDIS_REST_URL",
      z.string().url(),
      emptyToUndefined(process.env.UPSTASH_REDIS_REST_URL),
    ),
    UPSTASH_REDIS_REST_TOKEN: parseField(
      "UPSTASH_REDIS_REST_TOKEN",
      z.string().min(1),
      emptyToUndefined(process.env.UPSTASH_REDIS_REST_TOKEN),
    ),
    REVALIDATE_SECRET: parseField(
      "REVALIDATE_SECRET",
      z.string().min(1),
      emptyToUndefined(process.env.REVALIDATE_SECRET),
    ),
  }
}
