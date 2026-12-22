import Link from "next/link"
import { ArrowRight, Clock, Pencil } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { StateBoundary } from "@/components/states/state-boundary"
import { SafeImage } from "@/components/ui/safe-image"
import { ASSETS_CONFIG, getArticleImage } from "@/config/assets.config"
import { formatDisplayDate } from "@/lib/format"
import type { Article, ArticlesBundle } from "@/schemas/article.schema"
import type { DataState } from "@/schemas/common.schema"

interface LatestArticlesSectionProps {
  articlesState: DataState<ArticlesBundle>
  blogUrl: string
  authorName: string
}

export function LatestArticlesSection({
  articlesState,
  blogUrl,
  authorName,
}: LatestArticlesSectionProps) {
  return (
    <section id="articles" className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">Articles &amp; Notes</h2>
            <p className="text-gray-600 text-sm md:text-base mt-2 font-medium">
              Technical writeups and upcoming stories for{" "}
              <a
                href={blogUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-bold hover:text-[#2F81F7] cursor-pointer"
              >
                blog.praveenyadav.in
              </a>
              .
            </p>
          </div>
          <Button asChild variant="secondary" size="default" className="w-full sm:w-auto">
            <Link href="/articles">
              <Pencil className="w-4 h-4" />
              Browse all articles
            </Link>
          </Button>
        </div>

        <StateBoundary state={articlesState} loadingLabel="Loading articles...">
          {(bundle) => {
            const showPublished = bundle.published.length > 0
            const displayPosts = (showPublished ? bundle.published : bundle.upcoming).slice(0, 3)
            const [featuredPost, ...sidePosts] = displayPosts

            if (!featuredPost) return null

            return (
              <div className="grid md:grid-cols-[0.9fr_1.1fr] gap-6 mb-4">
                {showPublished ? (
                  <Card interactive className="group flex flex-col">
                    <Link href={`/articles/${featuredPost.slug}`} className="flex flex-col flex-1 cursor-pointer">
                      <FeaturedCard article={featuredPost} authorName={authorName} isPublished />
                    </Link>
                  </Card>
                ) : (
                  <Card className="group flex flex-col">
                    <FeaturedCard
                      article={featuredPost}
                      authorName={authorName}
                      isPublished={false}
                    />
                  </Card>
                )}

                <div className="space-y-6 md:space-y-8">
                  {sidePosts.length > 0 ? (
                    sidePosts.map((article) =>
                      showPublished ? (
                        <Card key={article.id} interactive className="group">
                          <Link href={`/articles/${article.slug}`} className="block cursor-pointer">
                            <SideCard article={article} isPublished />
                          </Link>
                        </Card>
                      ) : (
                        <Card key={article.id} className="group">
                          <SideCard article={article} isPublished={false} />
                        </Card>
                      ),
                    )
                  ) : (
                    <Card interactive className="group h-full">
                      <a
                        href={blogUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-8 md:p-12 flex flex-col justify-center h-full cursor-pointer"
                      >
                        <span className="inline-block bg-black text-white text-xs font-semibold px-3 py-1.5 rounded-lg w-fit mb-4">
                          Blog
                        </span>
                        <h3 className="text-xl md:text-2xl font-bold mb-3">
                          Read more notes on blog.praveenyadav.in
                        </h3>
                        <p className="text-gray-600 text-sm md:text-lg leading-relaxed mb-6">
                          Deep dives on web engineering, Flutter builds, Python automation, and
                          lessons from shipping projects.
                        </p>
                        <span className="inline-flex items-center gap-2 font-semibold text-[#0B0B0B] group-hover:gap-3 transition-all">
                          Open blog
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </a>
                    </Card>
                  )}
                </div>
              </div>
            )
          }}
        </StateBoundary>
      </div>
    </section>
  )
}

function FeaturedCard({
  article,
  authorName,
  isPublished,
}: {
  article: Article
  authorName: string
  isPublished: boolean
}) {
  return (
    <>
      <div className="bg-[#EDEDED] relative min-h-[220px] md:min-h-[300px] border-b-2 border-black overflow-hidden">
        <span className="absolute top-3 right-3 md:top-4 md:right-4 inline-block bg-black text-white text-xs font-semibold px-3 py-1.5 rounded-lg z-10 cursor-default">
          {article.category_label}
        </span>
        {!isPublished && (
          <span className="absolute top-3 left-3 md:top-4 md:left-4 inline-block bg-[#FFC224] text-black border-2 border-black text-xs font-bold px-3 py-1 rounded-lg z-10 cursor-default">
            Coming Soon
          </span>
        )}
        <SafeImage
          src={getArticleImage(article.cover_image_url)}
          fallbackSrc={ASSETS_CONFIG.fallbacks.articleDefault}
          alt={article.title}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>
      <div className="p-6 md:p-8 flex-1 flex flex-col">
        <h3 className="text-xl md:text-2xl font-bold mb-3">{article.title}</h3>
        {article.excerpt && (
          <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-5 line-clamp-2">
            {article.excerpt}
          </p>
        )}
        <div className="mt-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-[#FDB927] border-2 border-black rounded-full overflow-hidden flex-shrink-0 relative">
              <SafeImage
                src={ASSETS_CONFIG.brand.faviconSvg}
                fallbackSrc={ASSETS_CONFIG.brand.faviconSvg}
                alt={authorName}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <div className="font-bold text-sm md:text-base text-[#0B0B0B]">{authorName}</div>
              <div className="text-xs md:text-sm text-gray-600">
                {isPublished ? formatDisplayDate(article.published_at) : "Coming soon"}
              </div>
            </div>
          </div>
          {article.read_time_minutes && (
            <span className="inline-flex items-center gap-1 text-xs font-bold text-gray-600">
              <Clock className="w-3.5 h-3.5" />
              {article.read_time_minutes} min
            </span>
          )}
        </div>
      </div>
    </>
  )
}

function SideCard({ article, isPublished }: { article: Article; isPublished: boolean }) {
  return (
    <div className="flex flex-col sm:flex-row">
      <div className="bg-[#EDEDED] min-w-full sm:min-w-[200px] md:min-w-[260px] min-h-[180px] sm:min-h-[200px] relative border-b-2 sm:border-b-0 sm:border-r-2 border-black overflow-hidden flex-shrink-0">
        <span className="absolute top-3 right-3 md:top-4 md:right-4 inline-block bg-black text-white text-xs font-semibold px-3 py-1.5 rounded-lg z-10 cursor-default">
          {article.category_label}
        </span>
        {!isPublished && (
          <span className="absolute top-3 left-3 md:top-4 md:left-4 inline-block bg-[#FFC224] text-black border-2 border-black text-xs font-bold px-2.5 py-1 rounded-lg z-10 cursor-default">
            Coming Soon
          </span>
        )}
        <SafeImage
          src={getArticleImage(article.cover_image_url)}
          fallbackSrc={ASSETS_CONFIG.fallbacks.articleDefault}
          alt={article.title}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>
      <div className="p-6 md:p-8 flex flex-col justify-center">
        <h3 className="text-lg md:text-2xl font-bold mb-2 md:mb-3">{article.title}</h3>
        <p className="text-gray-600 text-sm md:text-base leading-relaxed line-clamp-2 mb-3">
          {article.excerpt || (isPublished ? formatDisplayDate(article.published_at) : "Coming soon")}
        </p>
        <div className="flex items-center gap-3 text-xs font-bold text-gray-600">
          <span>{isPublished ? formatDisplayDate(article.published_at) : "Upcoming"}</span>
          {article.read_time_minutes && (
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {article.read_time_minutes} min read
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
