import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { JsonLdScript } from "@/components/seo/json-ld-script";
import { StateBoundary } from "@/components/states/state-boundary";
import { OG_IMAGES } from "@/config/assets.config";
import { ProjectDetailView } from "@/features/projects/project-detail-view";
import { buildMetadata, buildProjectJsonLd } from "@/lib/seo";
import { getSiteProfile } from "@/services/profile.service";
import {
  getProjectBySlugState,
  getProjectsState,
} from "@/services/projects.service";

export const revalidate = 60;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projectsState = await getProjectsState();
  if (projectsState.status !== "success") return [];
  return projectsState.data.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const state = await getProjectBySlugState(slug);
  if (state.status !== "success") {
    return buildMetadata({
      title: "Project Not Found",
      path: `/projects/${slug}`,
      ogImage: OG_IMAGES.projectDetail,
    });
  }

  return buildMetadata({
    title: state.data.title,
    description:
      state.data.short_description || state.data.content_md.slice(0, 160),
    path: `/projects/${state.data.slug}`,
    ogImage:
      state.data.portfolio_image_url ||
      state.data.cover_image_url ||
      OG_IMAGES.projectDetail,
  });
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [profile, projectState, allProjectsState] = await Promise.all([
    getSiteProfile(),
    getProjectBySlugState(slug),
    getProjectsState(),
  ]);

  if (projectState.status === "not_found") {
    notFound();
  }

  const allProjects =
    allProjectsState.status === "success" ? allProjectsState.data : [];
  const idx = allProjects.findIndex((p) => p.slug === slug);
  const prevProject = idx > 0 ? allProjects[idx - 1] : null;
  const nextProject =
    idx >= 0 && idx < allProjects.length - 1 ? allProjects[idx + 1] : null;

  return (
    <main className="min-h-screen bg-[#FFFFFF] flex flex-col">
      <Navbar avatarUrl={profile.hero_image_url} />

      <div className="flex-1 flex flex-col">
        <StateBoundary
          state={projectState}
          loadingLabel="Loading project..."
          notFoundBackHref="/projects"
          notFoundBackLabel="Back to projects"
        >
          {(project) => (
            <>
              <JsonLdScript data={buildProjectJsonLd(project)} />
              <ProjectDetailView
                project={project}
                prevProject={prevProject}
                nextProject={nextProject}
              />
            </>
          )}
        </StateBoundary>
      </div>

      <Footer profile={profile} />
    </main>
  );
}
