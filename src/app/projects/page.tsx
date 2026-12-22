import Link from "next/link"
import { Code2, FolderKanban, Layers, Smartphone, Terminal } from "lucide-react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Suspense } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SafeImage } from "@/components/ui/safe-image"
import { LoadingState } from "@/components/states/loading-state"
import { StateBoundary } from "@/components/states/state-boundary"
import { ASSETS_CONFIG, OG_IMAGES } from "@/config/assets.config"
import { ProjectsGrid } from "@/features/projects/projects-grid"
import { buildMetadata } from "@/lib/seo"
import { getSiteProfile } from "@/services/profile.service"
import { getProjectsState } from "@/services/projects.service"

export const revalidate = 60

export const metadata = buildMetadata({
  title: "Projects",
  description: "Explore web development, Flutter mobile, and Python projects by Praveen Yadav.",
  path: "/projects",
  ogImage: OG_IMAGES.projects,
})

export default async function ProjectsPage() {
  const [profile, projectsState] = await Promise.all([getSiteProfile(), getProjectsState()])
  const projectCount = projectsState.status === "success" ? projectsState.data.length : 0

  return (
    <main className="min-h-screen bg-[#FFFFFF] flex flex-col">
      <Navbar avatarUrl={profile.hero_image_url} />

      <section className="container mx-auto px-4 py-10 md:py-16 flex-1">
        <div className="max-w-7xl mx-auto space-y-10 md:space-y-12">
          {/* Two-column Neo-brutalist hero banner */}
          <Card priority="strong" className="p-6 sm:p-8 md:p-12 overflow-visible">
            <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8 lg:gap-12 items-center">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 bg-[#FFC224] text-black border-2 border-black px-3.5 py-1 rounded-full text-xs font-bold cursor-default">
                    <FolderKanban className="w-3.5 h-3.5" />
                    Showcase
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-[#EDEDED] text-[#0B0B0B] border border-black/75 px-3.5 py-1 rounded-full text-xs font-bold cursor-default">
                    {projectCount} published
                  </span>
                </div>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  My{" "}
                  <span className="bg-[#FFC224] text-black px-3 py-0.5 inline-block">
                    projects
                  </span>
                </h1>

                <p className="text-[#393939] text-base md:text-lg font-medium max-w-xl leading-relaxed">
                  Web apps, Flutter mobile builds, and Python tools engineered end to end. Filter
                  by category, skill, or search instantly below.
                </p>

                <div className="flex flex-wrap gap-3 pt-1">
                  <Button asChild variant="accent-blue">
                    <Link href="/skills">
                      <Layers className="w-4 h-4" />
                      Browse skills
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="relative">
                <div className="relative aspect-[16/10] w-full rounded-2xl border-2 border-black overflow-hidden bg-[#6366F1]">
                  <SafeImage
                    src={ASSETS_CONFIG.fallbacks.projectDefault}
                    fallbackSrc={ASSETS_CONFIG.fallbacks.projectDefault}
                    alt="Projects showcase illustration"
                    fill
                    priority
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-wrap justify-center lg:justify-start gap-2.5 mt-4 lg:mt-0 lg:absolute lg:-bottom-4 lg:left-4">
                  <span className="inline-flex items-center gap-1.5 bg-white border-2 border-black px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_0_#000] cursor-default">
                    <Code2 className="w-3.5 h-3.5 text-[#2F81F7]" />
                    Web
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-white border-2 border-black px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_0_#000] cursor-default">
                    <Smartphone className="w-3.5 h-3.5 text-[#FF6B7A]" />
                    Mobile
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-white border-2 border-black px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_0_#000] cursor-default">
                    <Terminal className="w-3.5 h-3.5 text-[#6366F1]" />
                    Python
                  </span>
                </div>
              </div>
            </div>
          </Card>

          <StateBoundary state={projectsState} loadingLabel="Loading projects...">
            {(projects) => (
              <Suspense fallback={<LoadingState label="Preparing filters..." />}>
                <ProjectsGrid projects={projects} />
              </Suspense>
            )}
          </StateBoundary>
        </div>
      </section>

      <Footer profile={profile} />
    </main>
  )
}
