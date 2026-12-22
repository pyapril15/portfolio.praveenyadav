import Link from "next/link"
import { ArrowLeft, Compass, FolderOpen, Layers, SearchX } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface NotFoundStateProps {
  resource?: string
  identifier?: string
  backHref?: string
  backLabel?: string
}

export function NotFoundState({
  resource = "page",
  identifier,
  backHref = "/",
  backLabel = "Back Home",
}: NotFoundStateProps) {
  const isGenericPage = resource.toLowerCase() === "page"

  return (
    <Card priority="strong" className="max-w-xl w-full mx-auto p-8 sm:p-10 text-center space-y-6">
      {/* Visual 404 illustration badge composition */}
      <div className="flex items-center justify-center gap-4">
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#FFC224] border-2 border-black flex items-center justify-center -rotate-6">
          <Compass className="w-10 h-10 sm:w-12 sm:h-12 text-[#0B0B0B]" strokeWidth={2.2} />
          <span className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-white border-2 border-black flex items-center justify-center">
            <SearchX className="w-4 h-4 text-[#FF6B7A]" strokeWidth={2.5} />
          </span>
        </div>

        <span className="inline-block bg-[#FF6B7A] text-white border-2 border-black font-bold text-5xl sm:text-6xl px-5 py-2.5 rounded-2xl rotate-3 cursor-default">
          404
        </span>
      </div>

      <div className="space-y-2.5">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#0B0B0B] capitalize">
          {isGenericPage ? "Page Not Found" : `${resource} Not Found`}
        </h1>
        <p className="text-[#393939] text-base sm:text-lg max-w-md mx-auto leading-relaxed">
          {isGenericPage
            ? "This route may have moved, been renamed, or doesn't exist."
            : `We couldn't find the ${resource}${identifier ? ` "${identifier}"` : ""}. It may have moved or been unpublished.`}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center pt-2">
        <Button asChild variant="primary">
          <Link href={backHref}>
            <ArrowLeft className="w-4 h-4" />
            {backLabel}
          </Link>
        </Button>
        <Button asChild variant="secondary">
          <Link href="/projects">
            <FolderOpen className="w-4 h-4" />
            Explore Projects
          </Link>
        </Button>
        <Button asChild variant="accent-yellow">
          <Link href="/skills">
            <Layers className="w-4 h-4" />
            Browse Skills
          </Link>
        </Button>
      </div>
    </Card>
  )
}
