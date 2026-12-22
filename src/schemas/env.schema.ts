import { z } from "zod";

export const serverEnvSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url().optional(),
  NEXT_PUBLIC_SUPABASE_URL: z.string().url().optional(),
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: z.string().min(1).optional(),
  UPSTASH_REDIS_REST_URL: z.string().url().optional(),
  UPSTASH_REDIS_REST_TOKEN: z.string().min(1).optional(),
  REVALIDATE_SECRET: z.string().min(1).optional(),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

function emptyToUndefined(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : undefined;
}

/**
 * Safely parses runtime env vars without throwing during `pnpm build`
 * when optional services (Upstash Redis, REVALIDATE_SECRET) are not configured.
 */
export function getServerEnv(): ServerEnv {
  const raw = {
    NEXT_PUBLIC_SITE_URL: emptyToUndefined(process.env.NEXT_PUBLIC_SITE_URL),
    NEXT_PUBLIC_SUPABASE_URL: emptyToUndefined(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
    ),
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: emptyToUndefined(
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    ),
    UPSTASH_REDIS_REST_URL: emptyToUndefined(
      process.env.UPSTASH_REDIS_REST_URL,
    ),
    UPSTASH_REDIS_REST_TOKEN: emptyToUndefined(
      process.env.UPSTASH_REDIS_REST_TOKEN,
    ),
    REVALIDATE_SECRET: emptyToUndefined(process.env.REVALIDATE_SECRET),
  };

  const parsed = serverEnvSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      NEXT_PUBLIC_SITE_URL: undefined,
      NEXT_PUBLIC_SUPABASE_URL: undefined,
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: undefined,
      UPSTASH_REDIS_REST_URL: undefined,
      UPSTASH_REDIS_REST_TOKEN: undefined,
      REVALIDATE_SECRET: undefined,
    };
  }
  return parsed.data;
}
