"use client"

import { RefreshCw } from "lucide-react"
import { useRealtimeSync } from "@/hooks/use-realtime-sync"

/**
 * Invisible global listener that keeps open browser tabs synced with live
 * content updates, surfacing a subtle Neo-brutalist pill only on refresh.
 */
export function RealtimeSync() {
  const { lastSyncedAt } = useRealtimeSync()

  if (!lastSyncedAt) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 bg-[#FFC224] text-[#0B0B0B] border-2 border-black rounded-full px-4 py-2 text-xs font-bold shadow-[3px_3px_0_0_#000] pointer-events-none"
    >
      <RefreshCw className="w-3.5 h-3.5" strokeWidth={2.5} />
      <span>Content updated</span>
    </div>
  )
}
