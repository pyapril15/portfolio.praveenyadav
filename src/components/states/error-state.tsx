"use client"

import { AlertTriangle, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface ErrorStateProps {
  message: string
  code?: string
  retryable?: boolean
  onRetry?: () => void
}

export function ErrorState({ message, code, retryable = true, onRetry }: ErrorStateProps) {
  return (
    <Card
      priority="strong"
      role="alert"
      className="p-8 md:p-12 text-center space-y-5"
    >
      <span className="inline-flex items-center gap-2 bg-[#FF6B7A] text-white border-2 border-black px-4 py-1.5 rounded-full text-xs md:text-sm font-bold cursor-default">
        <AlertTriangle className="w-4 h-4" />
        Unable to load
      </span>
      <p className="text-[#0B0B0B] text-base md:text-lg font-medium max-w-xl mx-auto">
        {message}
      </p>
      {code && <p className="text-xs font-mono text-gray-500">Ref: {code}</p>}
      {retryable && onRetry && (
        <Button type="button" variant="primary" onClick={onRetry}>
          <RotateCcw className="w-4 h-4" />
          Try again
        </Button>
      )}
    </Card>
  )
}
