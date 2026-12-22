import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { StateBoundary } from "@/components/states/state-boundary";
import { OG_IMAGES } from "@/config/assets.config";
import { ArticleDetailView } from "@/features/articles/article-detail-view";
import { buildMetadata } from "@/lib/seo";
import {
  getArticlesBundleState,
  getPublishedArticleBySlugState,
} from "@/services/articles.service";
import { getSiteProfile } from "@/services/profile.service";

export const revalidate = 60;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const bundleState = await getArticlesBundleState();
  if (bundleState.status !== "success") return [];
  return bundleState.data.published.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const [profile, state] = await Promise.all([
    getSiteProfile(),
    getPublishedArticleBySlugState(slug),
  ]);

  if (state.status !== "success") {
    return buildMetadata({
      title: "Article Not Found",
      path: `/articles/${slug}`,
      ogImage: OG_IMAGES.articles,
    });
  }

  return buildMetadata({
    title: state.data.title,
    description: state.data.excerpt || state.data.content_md.slice(0, 160),
    path: `/articles/${state.data.slug}`,
    ogImage: state.data.cover_image_url || OG_IMAGES.articles,
    canonical:
      state.data.canonical_url || `${profile.blog_url}/articles/${state.data.slug}`,
  });
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [profile, articleState] = await Promise.all([
    getSiteProfile(),
    getPublishedArticleBySlugState(slug),
  ]);

  if (articleState.status === "not_found") {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#FFFFFF] flex flex-col">
      <Navbar avatarUrl={profile.hero_image_url} />

      <div className="flex-1 flex flex-col">
        <StateBoundary
          state={articleState}
          loadingLabel="Loading article..."
          notFoundBackHref="/articles"
          notFoundBackLabel="Back to articles"
        >
          {(article) => (
            <ArticleDetailView
              article={article}
              authorName={profile.full_name}
              blogUrl={profile.blog_url}
            />
          )}
        </StateBoundary>
      </div>

      <Footer profile={profile} />
    </main>
  );
}
