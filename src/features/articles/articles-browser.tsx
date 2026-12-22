"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  BookOpen,
  Clock,
  ExternalLink,
  PenTool,
  Sparkles,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SafeImage } from "@/components/ui/safe-image"
import { ASSETS_CONFIG, getArticleImage } from "@/config/assets.config"
import { formatDisplayDate } from "@/lib/format"
import type { Article } from "@/schemas/article.schema"

interface ArticlesBrowserProps {
  published: Article[]
  upcoming: Article[]
  blogUrl: string
}

export function ArticlesBrowser({ published, upcoming, blogUrl }: ArticlesBrowserProps) {
  const [selectedCategory, setSelectedCategory] = useState("All")

  const allPosts = useMemo(() => [...published, ...upcoming], [published, upcoming])

  const categories = useMemo(() => {
    const unique = new Set<string>()
    for (const post of allPosts) {
      if (post.category_label) unique.add(post.category_label)
    }
    return ["All", ...Array.from(unique)]
  }, [allPosts])

  const filteredPublished = useMemo(() => {
    if (selectedCategory === "All") return published
    return published.filter(
      (post) => post.category_label.toLowerCase() === selectedCategory.toLowerCase(),
    )
  }, [published, selectedCategory])

  const filteredUpcoming = useMemo(() => {
    if (selectedCategory === "All") return upcoming
    return upcoming.filter(
      (post) => post.category_label.toLowerCase() === selectedCategory.toLowerCase(),
    )
  }, [upcoming, selectedCategory])

  return (
    <div className="space-y-10 md:space-y-12">
      {/* Two-column Neo-brutalist hero banner with integrated category filter pills */}
      <Card priority="strong" className="p-6 sm:p-8 md:p-12 overflow-visible">
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8 lg:gap-12 items-center">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 bg-[#FF6B7A] text-white border-2 border-black px-3.5 py-1 rounded-full text-xs font-bold cursor-default">
                <BookOpen className="w-3.5 h-3.5" />
                Writing
              </span>
              <span className="inline-flex items-center gap-1.5 bg-[#EDEDED] text-[#0B0B0B] border border-black/75 px-3.5 py-1 rounded-full text-xs font-bold cursor-default">
                {published.length} published &middot; {upcoming.length} upcoming
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Articles &amp;{" "}
              <span className="bg-[#FF6B7A] text-white px-3 py-0.5 inline-block">Notes</span>
            </h1>

            <p className="text-[#393939] text-base md:text-lg font-medium max-w-xl leading-relaxed">
              Technical writeups, lessons learned, and upcoming guides. Full archive at{" "}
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

            {categories.length > 1 && (
              <div className="flex flex-wrap gap-2.5 pt-1">
                {categories.map((category) => {
                  const active = selectedCategory === category
                  return (
                    <Button
                      key={category}
                      type="button"
                      variant={active ? "accent-coral" : "secondary"}
                      size="pill"
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </Button>
                  )
                })}
              </div>
            )}
          </div>

          <div className="relative">
            <div className="relative aspect-[16/10] w-full rounded-2xl border-2 border-black overflow-hidden bg-[#EDEDED]">
              <SafeImage
                src={ASSETS_CONFIG.fallbacks.articleDefault}
                fallbackSrc={ASSETS_CONFIG.fallbacks.articleDefault}
                alt="Articles and notes illustration"
                fill
                priority
                className="object-cover"
              />
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start gap-2.5 mt-4 lg:mt-0 lg:absolute lg:-bottom-4 lg:left-4">
              <span className="inline-flex items-center gap-1.5 bg-white border-2 border-black px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_0_#000] cursor-default">
                <PenTool className="w-3.5 h-3.5 text-[#FF6B7A]" />
                Deep Dives
              </span>
              <span className="inline-flex items-center gap-1.5 bg-[#FFC224] border-2 border-black px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_0_#000] cursor-default">
                <Sparkles className="w-3.5 h-3.5 text-black" />
                Practical Notes
              </span>
            </div>
          </div>
        </div>
      </Card>

      {filteredPublished.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl md:text-3xl font-bold text-[#0B0B0B]">Published Articles</h2>
            <span className="text-sm font-bold text-gray-600 cursor-default">
              {filteredPublished.length} published
            </span>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPublished.map((article) => {
              const externalUrl = article.canonical_url || `${blogUrl}/articles/${article.slug}`
              return (
                <Card key={article.id} interactive className="group flex flex-col">
                  <Link
                    href={`/articles/${article.slug}`}
                    className="bg-[#EDEDED] relative h-52 border-b-2 border-black overflow-hidden block cursor-pointer"
                  >
                    <span className="absolute top-3 right-3 bg-black text-white text-xs font-semibold px-3 py-1.5 rounded-lg z-10 cursor-default">
                      {article.category_label}
                    </span>
                    <SafeImage
                      src={getArticleImage(article.cover_image_url)}
                      fallbackSrc={ASSETS_CONFIG.fallbacks.articleDefault}
                      alt={article.title}
                      fill
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </Link>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-[#0B0B0B] mb-3 leading-snug">
                      <Link
                        href={`/articles/${article.slug}`}
                        className="hover:underline decoration-2 underline-offset-4 decoration-[#2F81F7] cursor-pointer"
                      >
                        {article.title}
                      </Link>
                    </h3>
                    {article.excerpt && (
                      <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-5 line-clamp-3">
                        {article.excerpt}
                      </p>
                    )}
                    <div className="mt-auto pt-3 border-t-2 border-neutral-200 flex items-center justify-between gap-2 text-xs md:text-sm font-semibold text-gray-600">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        {article.published_at && (
                          <span>{formatDisplayDate(article.published_at)}</span>
                        )}
                        {article.read_time_minutes && (
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {article.read_time_minutes} min
                          </span>
                        )}
                      </div>
                      <a
                        href={externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Read ${article.title} on blog.praveenyadav.in`}
                        className="inline-flex items-center gap-1 text-[#0B0B0B] hover:text-[#2F81F7] cursor-pointer"
                      >
                        Blog
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        </section>
      )}

      {filteredUpcoming.length > 0 && (
        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#0B0B0B]">
                Coming Soon on the Blog
              </h2>
              <p className="text-sm md:text-base text-gray-600 font-medium mt-1">
                Upcoming topics in progress — full writeups will publish on{" "}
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
            <span className="inline-flex items-center gap-1.5 bg-[#FFC224] border-2 border-black px-3.5 py-1 rounded-full text-xs font-bold cursor-default">
              {filteredUpcoming.length} upcoming
            </span>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredUpcoming.map((article) => (
              <Card key={article.id} className="flex flex-col">
                <div className="bg-[#EDEDED] relative h-52 border-b-2 border-black overflow-hidden">
                  <span className="absolute top-3 left-3 bg-[#FFC224] text-black border-2 border-black text-xs font-bold px-3 py-1 rounded-lg z-10 cursor-default">
                    Coming Soon
                  </span>
                  <span className="absolute top-3 right-3 bg-black text-white text-xs font-semibold px-3 py-1.5 rounded-lg z-10 cursor-default">
                    {article.category_label}
                  </span>
                  <SafeImage
                    src={getArticleImage(article.cover_image_url)}
                    fallbackSrc={ASSETS_CONFIG.fallbacks.articleDefault}
                    alt={article.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-[#0B0B0B] mb-3 leading-snug">
                    {article.title}
                  </h3>
                  {article.excerpt && (
                    <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-5 line-clamp-3">
                      {article.excerpt}
                    </p>
                  )}
                  <div className="mt-auto pt-3 border-t-2 border-neutral-200 flex items-center justify-between text-xs md:text-sm font-semibold text-gray-600">
                    <span>
                      {article.read_time_minutes
                        ? `Est. ${article.read_time_minutes} min read`
                        : "In progress"}
                    </span>
                    <a
                      href={blogUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#0B0B0B] hover:text-[#2F81F7] cursor-pointer"
                    >
                      Visit blog
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
