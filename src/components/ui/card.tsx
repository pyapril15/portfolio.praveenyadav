import * as React from "react"
import { cn } from "@/lib/utils"

export type CardPriority = "strong" | "medium" | "low"

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 3-tier resting visual priority for clear hierarchy across the page. */
  priority?: CardPriority
  /** Enables tactile Neo-brutalist hover uplift and active press feedback. */
  interactive?: boolean
  /** Visual surface tint while keeping the unified rounded-2xl geometry. */
  tone?: "default" | "yellow" | "blue" | "coral" | "dark"
}

const TONE_CLASSES: Record<NonNullable<CardProps["tone"]>, string> = {
  default: "bg-white text-[#0B0B0B]",
  yellow: "bg-[#FFC224] text-[#0B0B0B]",
  blue: "bg-[#2F81F7] text-white",
  coral: "bg-[#FF6B7A] text-white",
  dark: "bg-[#0B0B0B] text-white",
}

const PRIORITY_CLASSES: Record<CardPriority, { base: string; interactive: string }> = {
  strong: {
    base: "border-[3px] border-black shadow-[6px_6px_0_0_#000]",
    interactive:
      "hover:-translate-y-1 hover:shadow-[8px_8px_0_0_#000] active:-translate-y-0.5 active:shadow-[4px_4px_0_0_#000] cursor-pointer",
  },
  medium: {
    base: "border-2 border-black shadow-[3px_3px_0_0_#000]",
    interactive:
      "hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#000] active:-translate-y-0.5 active:shadow-[2px_2px_0_0_#000] cursor-pointer",
  },
  low: {
    base: "border border-black/75 shadow-none",
    interactive:
      "hover:-translate-y-0.5 hover:border-black hover:shadow-[3px_3px_0_0_#000] active:translate-y-0 active:shadow-[1px_1px_0_0_#000] cursor-pointer",
  },
}

/**
 * Unified Neo-brutalist Card container with a 3-tier resting visual priority
 * system (`strong` | `medium` | `low`).
 */
function Card({
  className,
  priority = "medium",
  interactive = false,
  tone = "default",
  ...props
}: CardProps) {
  const tier = PRIORITY_CLASSES[priority]
  return (
    <div
      data-slot="card"
      data-priority={priority}
      className={cn(
        "rounded-2xl overflow-hidden transition-all duration-200",
        TONE_CLASSES[tone],
        tier.base,
        interactive ? tier.interactive : "cursor-default",
        className,
      )}
      {...props}
    />
  )
}

export { Card }
