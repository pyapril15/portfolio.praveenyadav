import type { ReactNode } from "react";
import type { DataState } from "@/schemas/common.schema";
import { LoadingState } from "@/components/states/loading-state";
import { ErrorState } from "@/components/states/error-state";
import { EmptyState } from "@/components/states/empty-state";
import { NotFoundState } from "@/components/states/not-found-state";

interface StateBoundaryProps<T> {
  state: DataState<T>;
  loadingLabel?: string;
  notFoundBackHref?: string;
  notFoundBackLabel?: string;
  onRetry?: () => void;
  children: (
    data: T,
    meta: { source: "redis" | "supabase" | "static"; updatedAt: string },
  ) => ReactNode;
}

/**
 * Exhaustive 5-state renderer for `DataState<T>`:
 * `loading` | `error` | `empty` | `not_found` | `success`.
 */
export function StateBoundary<T>({
  state,
  loadingLabel,
  notFoundBackHref,
  notFoundBackLabel,
  onRetry,
  children,
}: StateBoundaryProps<T>) {
  switch (state.status) {
    case "loading":
      return <LoadingState label={loadingLabel} />;
    case "error":
      return (
        <ErrorState
          message={state.message}
          code={state.code}
          retryable={state.retryable}
          onRetry={onRetry}
        />
      );
    case "empty":
      return (
        <EmptyState
          message={state.message}
          actionLabel={state.actionLabel}
          actionHref={state.actionHref}
        />
      );
    case "not_found":
      return (
        <NotFoundState
          resource={state.resource}
          identifier={state.identifier}
          backHref={notFoundBackHref}
          backLabel={notFoundBackLabel}
        />
      );
    case "success":
      return (
        <>
          {children(state.data, {
            source: state.source,
            updatedAt: state.updatedAt,
          })}
        </>
      );
  }
}
