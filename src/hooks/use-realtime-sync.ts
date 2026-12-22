"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { getBrowserSupabaseClient } from "@/lib/supabase/client"

const WATCHED_TABLES = ["projects", "posts", "site_profile"] as const
const REFRESH_DEBOUNCE_MS = 500
const TOAST_VISIBLE_MS = 2800

/**
 * Subscribes to Supabase Realtime `postgres_changes` on public tables and
 * triggers a debounced `router.refresh()` when content changes.
 * Properly unsubscribes and clears timers on unmount.
 */
export function useRealtimeSync(): { lastSyncedAt: number | null } {
  const router = useRouter()
  const [lastSyncedAt, setLastSyncedAt] = useState<number | null>(null)
  const refreshTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const supabase = getBrowserSupabaseClient()
    if (!supabase) return

    const scheduleRefresh = () => {
      if (refreshTimerRef.current) clearTimeout(refreshTimerRef.current)
      refreshTimerRef.current = setTimeout(() => {
        router.refresh()
        setLastSyncedAt(Date.now())

        if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
        toastTimerRef.current = setTimeout(() => {
          setLastSyncedAt(null)
        }, TOAST_VISIBLE_MS)
      }, REFRESH_DEBOUNCE_MS)
    }

    const channel = supabase.channel("pf-public-realtime-sync")
    for (const table of WATCHED_TABLES) {
      channel.on(
        "postgres_changes",
        { event: "*", schema: "public", table },
        scheduleRefresh,
      )
    }

    channel.subscribe()

    return () => {
      if (refreshTimerRef.current) clearTimeout(refreshTimerRef.current)
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
      void supabase.removeChannel(channel)
    }
  }, [router])

  return { lastSyncedAt }
}
