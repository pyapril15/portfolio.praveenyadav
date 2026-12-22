import Link from "next/link"
import { ArrowLeft, Clock, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SafeImage } from "@/components/ui/safe-image"
import { MarkdownContent } from "@/components/ui/markdown-content"
import { ASSETS_CONFIG, getArticleImage } from "@/config/assets.config"
import { formatDisplayDate } from "@/lib/format"
import type { Article } from "@/schemas/article.schema"

interface ArticleDetailViewProps {
  article: Article
  authorName: string
  blogUrl: string
}

export function ArticleDetailView({ article, authorName, blogUrl }: ArticleDetailViewProps) {
  const canonicalUrl = article.canonical_url || `${blogUrl}/articles/${article.slug}`

  return (
    <article className="container mx-auto px-4 py-10 md:py-16 flex-1">
      <div className="max-w-4xl mx-auto">
        <Button asChild variant="secondary" size="sm" className="mb-8">
          <Link href="/articles">
            <ArrowLeft className="w-4 h-4" />
            Back to articles
          </Link>
        </Button>

        <div className="space-y-5 mb-8">
          <span className="inline-block bg-black text-white text-xs md:text-sm font-semibold px-4 py-1.5 rounded-full cursor-default">
            {article.category_label}
          </span>

          <h1 className="text-3xl md:text-5xl font-bold leading-tight text-[#0B0B0B]">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-sm md:text-base text-gray-600 font-medium">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-[#FDB927] border-2 border-black rounded-full overflow-hidden relative">
                <SafeImage
                  src={ASSETS_CONFIG.brand.faviconSvg}
                  fallbackSrc={ASSETS_CONFIG.brand.faviconSvg}
                  alt={authorName}
                  fill
                  className="object-cover"
                />
              </div>
              <span className="text-[#0B0B0B] font-bold">{authorName}</span>
            </div>
            {article.published_at && (
              <>
                <span>&middot;</span>
                <span>{formatDisplayDate(article.published_at)}</span>
              </>
            )}
            {article.read_time_minutes && (
              <>
                <span>&middot;</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {article.read_time_minutes} min read
                </span>
              </>
            )}
          </div>
        </div>

        <Card className="relative aspect-[16/9] w-full bg-[#EDEDED] mb-10">
          <SafeImage
            src={getArticleImage(article.cover_image_url)}
            fallbackSrc={ASSETS_CONFIG.fallbacks.articleDefault}
            alt={article.title}
            fill
            className="object-cover"
            priority
          />
        </Card>

        <Card className="p-6 md:p-10 mb-8">
          {article.content_md ? (
            <MarkdownContent content={article.content_md} />
          ) : (
            <p className="text-[#393939] text-base md:text-lg leading-relaxed">
              Read the full article on{" "}
              <a
                href={canonicalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-bold text-[#2F81F7] cursor-pointer"
              >
                blog.praveenyadav.in
              </a>
              .
            </p>
          )}
        </Card>

        <Card
          tone="yellow"
          className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <p className="font-bold text-[#0B0B0B]">
            Canonical version hosted on blog.praveenyadav.in.
          </p>
          <Button asChild variant="primary" className="whitespace-nowrap">
            <a href={canonicalUrl} target="_blank" rel="noopener noreferrer">
              Read on blog
              <ExternalLink className="w-4 h-4" />
            </a>
          </Button>
        </Card>
      </div>
    </article>
  )
}
