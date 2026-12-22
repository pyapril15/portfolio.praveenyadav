import { z } from "zod";

export type DataSource = "redis" | "supabase" | "static";

/**
 * Strict 5-state discriminated union used across every service, route,
 * and `StateBoundary` renderer in the application.
 */
export type DataState<T> =
  | { status: "loading" }
  | { status: "error"; message: string; code?: string; retryable?: boolean }
  | {
      status: "empty";
      message: string;
      actionLabel?: string;
      actionHref?: string;
    }
  | { status: "not_found"; resource: string; identifier?: string }
  | { status: "success"; data: T; source: DataSource; updatedAt: string };

export const apiResponseSchema = <T extends z.ZodTypeAny>(dataSchema: T) =>
  z.discriminatedUnion("status", [
    z.object({
      status: z.literal("success"),
      data: dataSchema,
      message: z.string().optional(),
      duplicate: z.boolean().optional(),
    }),
    z.object({
      status: z.literal("error"),
      message: z.string(),
      code: z.string().optional(),
      fieldErrors: z.record(z.string(), z.string()).optional(),
      retryable: z.boolean().optional(),
    }),
    z.object({
      status: z.literal("empty"),
      message: z.string(),
    }),
    z.object({
      status: z.literal("not_found"),
      resource: z.string(),
      identifier: z.string().optional(),
    }),
    z.object({
      status: z.literal("loading"),
    }),
  ]);

/** Converts `"MOBILE APP | FLUTTER, FIREBASE"` → `"Mobile App"`. */
export function normalizeCategoryLabel(raw: string): string {
  const primary = raw.split("|")[0]?.trim() || "General";
  return primary
    .toLowerCase()
    .split(/\s+/)
    .map((word) =>
      word.length <= 2
        ? word.toUpperCase()
        : word[0].toUpperCase() + word.slice(1),
    )
    .join(" ");
}

export function loadingState<T>(): DataState<T> {
  return { status: "loading" };
}

export function errorState<T>(
  message: string,
  options?: { code?: string; retryable?: boolean },
): DataState<T> {
  return {
    status: "error",
    message,
    code: options?.code,
    retryable: options?.retryable ?? true,
  };
}

export function emptyState<T>(
  message: string,
  options?: { actionLabel?: string; actionHref?: string },
): DataState<T> {
  return {
    status: "empty",
    message,
    actionLabel: options?.actionLabel,
    actionHref: options?.actionHref,
  };
}

export function notFoundState<T>(
  resource: string,
  identifier?: string,
): DataState<T> {
  return { status: "not_found", resource, identifier };
}

export function successState<T>(
  data: T,
  source: DataSource,
  updatedAt: string = new Date().toISOString(),
): DataState<T> {
  return { status: "success", data, source, updatedAt };
}
