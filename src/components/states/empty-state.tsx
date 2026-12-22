import Link from "next/link"
import { ArrowRight, Inbox } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface EmptyStateProps {
  message: string
  actionLabel?: string
  actionHref?: string
}

export function EmptyState({ message, actionLabel, actionHref }: EmptyStateProps) {
  const isExternal = actionHref?.startsWith("http")

  return (
    <Card priority="medium" className="p-10 md:p-14 text-center space-y-5">
      <div className="w-12 h-12 mx-auto rounded-2xl bg-[#FFC224] border-2 border-black flex items-center justify-center">
        <Inbox className="w-6 h-6 text-black" />
      </div>
      <p className="text-[#393939] text-base md:text-lg font-medium max-w-xl mx-auto">
        {message}
      </p>
      {actionLabel && actionHref && (
        <Button asChild variant="primary">
          {isExternal ? (
            <a href={actionHref} target="_blank" rel="noopener noreferrer">
              {actionLabel}
              <ArrowRight className="w-4 h-4" />
            </a>
          ) : (
            <Link href={actionHref}>
              {actionLabel}
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </Button>
      )}
    </Card>
  )
}
