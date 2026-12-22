import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { JsonLdScript } from "@/components/seo/json-ld-script";
import { AboutView } from "@/features/about/about-view";
import { OG_IMAGES } from "@/config/assets.config"
import { buildMetadata, buildPersonJsonLd } from "@/lib/seo";
import { getArticlesBundleState } from "@/services/articles.service";
import { getSiteProfile } from "@/services/profile.service";
import { getProjectsState } from "@/services/projects.service";
import { getDerivedSkillsState } from "@/services/skills.service";

export const revalidate = 60;

export const metadata = buildMetadata({
  title: "About",
  description:
    "Praveen Yadav — Full Stack Developer from Varanasi, Uttar Pradesh, currently pursuing MCA at Lovely Professional University (LPU), Punjab.",
  path: "/about",
  ogImage: OG_IMAGES.about,
});

export default async function AboutPage() {
  const [profile, projectsState, articlesState, skillsState] =
    await Promise.all([
      getSiteProfile(),
      getProjectsState(),
      getArticlesBundleState(),
      getDerivedSkillsState(),
    ]);

  const counts = {
    projects:
      projectsState.status === "success" ? projectsState.data.length : 0,
    articles:
      articlesState.status === "success"
        ? articlesState.data.published.length
        : 0,
    skills: skillsState.status === "success" ? skillsState.data.length : 0,
  };

  return (
    <main className="min-h-screen bg-[#FFFFFF] flex flex-col">
      <JsonLdScript data={buildPersonJsonLd()} />
      <Navbar avatarUrl={profile.hero_image_url} />
      <AboutView profile={profile} counts={counts} />
      <Footer profile={profile} />
    </main>
  );
}
