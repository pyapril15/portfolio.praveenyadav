import Link from "next/link"
import { ArrowRight, FolderOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { StateBoundary } from "@/components/states/state-boundary"
import { SafeImage } from "@/components/ui/safe-image"
import { getProjectCategoryFallback, getProjectImage } from "@/config/assets.config"
import type { DataState } from "@/schemas/common.schema"
import type { Project } from "@/schemas/project.schema"

const CARD_BG_COLORS = ["bg-[#6366F1]", "bg-[#2F81F7]", "bg-[#FF6B7A]", "bg-[#FFC224]"]

interface FeaturedProjectsSectionProps {
  projectsState: DataState<Project[]>
}

export function FeaturedProjectsSection({ projectsState }: FeaturedProjectsSectionProps) {
  return (
    <section id="projects" className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Take a look at my <br />
            <span className="bg-[#FFC224] text-black px-3 py-1 inline-block">
              featured projects
            </span>
          </h2>
        </div>

        <StateBoundary state={projectsState} loadingLabel="Loading projects...">
          {(projects) => {
            const featured = projects.filter((p) => p.is_featured)
            const display = (featured.length > 0 ? featured : projects).slice(0, 3)

            return (
              <div className="space-y-8 mb-12">
                {display.map((project, index) => {
                  const bgColor = CARD_BG_COLORS[index % CARD_BG_COLORS.length]
                  const fallbackSrc = getProjectCategoryFallback(project.category)
                  const imageSrc = getProjectImage(project, project.category)

                  return (
                    <Card
                      key={project.id}
                      interactive
                      className="group grid md:grid-cols-2"
                    >
                      <div className="p-6 md:p-12 flex flex-col justify-center bg-white">
                        <span className="inline-block bg-black text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-5 w-fit cursor-default">
                          {project.category_label}
                        </span>

                        <h3 className="text-xl md:text-[28px] font-bold mb-4 leading-tight md:leading-[38px] text-[#0B0B0B]">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="hover:underline decoration-2 underline-offset-4 decoration-[#2F81F7]"
                          >
                            {project.title}
                          </Link>
                        </h3>

                        <p className="text-base md:text-[17px] text-[#393939] mb-6 leading-relaxed font-medium line-clamp-3">
                          {project.short_description}
                        </p>

                        {project.tech_stack.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-7">
                            {project.tech_stack.map((tech) => (
                              <Link
                                key={tech}
                                href={`/projects?skill=${encodeURIComponent(tech)}`}
                                className="text-xs font-bold px-3 py-1 rounded-full bg-[#EDEDED] border-2 border-black hover:bg-[#FFC224] transition-colors cursor-pointer"
                              >
                                {tech}
                              </Link>
                            ))}
                          </div>
                        )}

                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-2 font-bold text-[#0B0B0B] hover:gap-3 transition-all text-sm md:text-base w-fit cursor-pointer"
                        >
                          View case study
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>

                      <Link
                        href={`/projects/${project.slug}`}
                        className={`${bgColor} relative overflow-hidden min-h-[260px] md:min-h-[400px] border-t-2 md:border-t-0 md:border-l-2 border-black block cursor-pointer`}
                      >
                        <SafeImage
                          src={imageSrc}
                          fallbackSrc={fallbackSrc}
                          alt={project.title}
                          fill
                          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      </Link>
                    </Card>
                  )
                })}
              </div>
            )
          }}
        </StateBoundary>

        <div className="flex justify-center mt-10">
          <Button asChild variant="primary" size="lg" className="w-full sm:w-auto">
            <Link href="/projects">
              <FolderOpen className="w-5 h-5" />
              Browse all projects
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
