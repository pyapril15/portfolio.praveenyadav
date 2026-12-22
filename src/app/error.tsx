"use client"

import { useEffect } from "react"
import { ErrorState } from "@/components/states/error-state"
import { logger } from "@/lib/logger"

interface ErrorPageProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    logger.error("Unhandled route error.", {
      scope: "app.error-boundary",
      code: error.digest,
      error,
    })
  }, [error])

  return (
    <main className="min-h-screen bg-[#FFFFFF] flex items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full">
        <ErrorState
          message="An unexpected error occurred while loading this page. Please try again."
          code={error.digest}
          retryable
          onRetry={reset}
        />
      </div>
    </main>
  )
}
