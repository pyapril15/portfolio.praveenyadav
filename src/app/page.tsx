import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/features/home/hero-section";
import { StackMarquee } from "@/features/home/stack-marquee";
import { ServicesSection } from "@/features/home/services-section";
import { AboutPreviewSection } from "@/features/home/about-preview-section";
import { FeaturedProjectsSection } from "@/features/home/featured-projects-section";
import { JourneySection } from "@/features/home/journey-section";
import { PrinciplesSection } from "@/features/home/principles-section";
import { LatestArticlesSection } from "@/features/home/latest-articles-section";
import { OG_IMAGES } from "@/config/assets.config"
import { buildMetadata } from "@/lib/seo";
import { getArticlesBundleState } from "@/services/articles.service";
import { getSiteProfile } from "@/services/profile.service";
import { getProjectsState } from "@/services/projects.service";
import { getDerivedSkillsState } from "@/services/skills.service";

export const revalidate = 60;

export const metadata = buildMetadata({ path: "/", ogImage: OG_IMAGES.home });

export default async function HomePage() {
  const [profile, projectsState, skillsState, articlesState] =
    await Promise.all([
      getSiteProfile(),
      getProjectsState(),
      getDerivedSkillsState(),
      getArticlesBundleState(),
    ]);

  const projectCount =
    projectsState.status === "success" ? projectsState.data.length : 0;
  const skillCount =
    skillsState.status === "success" ? skillsState.data.length : 0;
  const marqueeTags = [
    ...(skillsState.status === "success"
      ? skillsState.data.map((s) => s.name)
      : []),
    ...(projectsState.status === "success"
      ? Array.from(new Set(projectsState.data.map((p) => p.category_label)))
      : []),
  ];

  return (
    <main className="min-h-screen bg-[#FFFFFF]">
      <Navbar avatarUrl={profile.hero_image_url} />
      <HeroSection profile={profile} />
      <StackMarquee items={marqueeTags} />
      <ServicesSection />
      <AboutPreviewSection
        profile={profile}
        projectCount={projectCount}
        skillCount={skillCount}
      />
      <FeaturedProjectsSection projectsState={projectsState} />
      <JourneySection profile={profile} />
      <PrinciplesSection avatarUrl={profile.hero_image_url} authorName={profile.full_name} />
      <LatestArticlesSection
        articlesState={articlesState}
        blogUrl={profile.blog_url}
        authorName={profile.full_name}
      />
      <Footer profile={profile} />
    </main>
  );
}
