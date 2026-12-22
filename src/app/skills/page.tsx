import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SkillsView } from "@/features/skills/skills-view";
import { OG_IMAGES } from "@/config/assets.config"
import { buildMetadata } from "@/lib/seo";
import { getSiteProfile } from "@/services/profile.service";
import { getProjectsState } from "@/services/projects.service";
import { getDerivedSkillsState } from "@/services/skills.service";

export const revalidate = 60;

export const metadata = buildMetadata({
  title: "Skills",
  description:
    "Core technologies and tools used across published web, Flutter, and Python projects by Praveen Yadav.",
  path: "/skills",
  ogImage: OG_IMAGES.skills,
});

export default async function SkillsPage() {
  const [profile, skillsState, projectsState] = await Promise.all([
    getSiteProfile(),
    getDerivedSkillsState(),
    getProjectsState(),
  ]);

  const projectCount =
    projectsState.status === "success" ? projectsState.data.length : 0;

  return (
    <main className="min-h-screen bg-[#FFFFFF] flex flex-col">
      <Navbar avatarUrl={profile.hero_image_url} />
      <SkillsView skillsState={skillsState} projectCount={projectCount} />
      <Footer profile={profile} />
    </main>
  );
}
