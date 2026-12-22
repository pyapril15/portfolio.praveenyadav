import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { getServerEnv } from "@/schemas/env.schema";

/**
 * Server-side Supabase client for public read-only queries and anonymous RLS inserts.
 * Zero authentication middleware, cookies, or session routes are used in this showcase.
 */
export function createServerSupabaseClient(): SupabaseClient | null {
  const env = getServerEnv();
  if (
    !env.NEXT_PUBLIC_SUPABASE_URL ||
    !env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  ) {
    return null;
  }

  return createClient(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
        detectSessionInUrl: false,
      },
    },
  );
}
