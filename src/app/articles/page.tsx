import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { StateBoundary } from "@/components/states/state-boundary"
import { ArticlesBrowser } from "@/features/articles/articles-browser"
import { OG_IMAGES } from "@/config/assets.config"
import { buildMetadata } from "@/lib/seo"
import { getArticlesBundleState } from "@/services/articles.service"
import { getSiteProfile } from "@/services/profile.service"

export const revalidate = 60

export const metadata = buildMetadata({
  title: "Articles",
  description: "Engineering notes and writeups on Next.js, Flutter, and Python.",
  path: "/articles",
  ogImage: OG_IMAGES.articles,
})

export default async function ArticlesPage() {
  const [profile, articlesState] = await Promise.all([
    getSiteProfile(),
    getArticlesBundleState(),
  ])

  return (
    <main className="min-h-screen bg-[#FFFFFF] flex flex-col">
      <Navbar avatarUrl={profile.hero_image_url} />

      <section className="container mx-auto px-4 py-10 md:py-16 flex-1">
        <div className="max-w-7xl mx-auto">
          <StateBoundary state={articlesState} loadingLabel="Loading articles...">
            {(bundle) => (
              <ArticlesBrowser
                published={bundle.published}
                upcoming={bundle.upcoming}
                blogUrl={profile.blog_url}
              />
            )}
          </StateBoundary>
        </div>
      </section>

      <Footer profile={profile} />
    </main>
  )
}
