import Link from "next/link"
import { ArrowLeft, ArrowRight, ExternalLink, Github, Layers } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SafeImage } from "@/components/ui/safe-image"
import { MarkdownContent } from "@/components/ui/markdown-content"
import { getProjectCategoryFallback, getProjectImage } from "@/config/assets.config"
import type { Project } from "@/schemas/project.schema"

interface ProjectDetailViewProps {
  project: Project
  prevProject: Project | null
  nextProject: Project | null
}

export function ProjectDetailView({
  project,
  prevProject,
  nextProject,
}: ProjectDetailViewProps) {
  const fallbackSrc = getProjectCategoryFallback(project.category)
  const imageSrc = getProjectImage(project, project.category)

  return (
    <article className="container mx-auto px-4 py-10 md:py-16 flex-1">
      <div className="max-w-5xl mx-auto">
        <Button asChild variant="secondary" size="sm" className="mb-8">
          <Link href="/projects">
            <ArrowLeft className="w-4 h-4" />
            Back to projects
          </Link>
        </Button>

        <div className="space-y-6 mb-10">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/projects?category=${encodeURIComponent(project.category_label)}`}
              className="inline-block bg-black text-white text-xs md:text-sm font-semibold px-4 py-1.5 rounded-full hover:bg-[#2F81F7] transition-colors cursor-pointer"
            >
              {project.category_label}
            </Link>
            {project.is_featured && (
              <span className="inline-block bg-[#FFC224] text-black border-2 border-black text-xs font-bold px-3.5 py-1 rounded-full cursor-default">
                Featured
              </span>
            )}
          </div>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight text-[#0B0B0B]">
            {project.title}
          </h1>

          {project.short_description && (
            <p className="text-[#393939] text-lg md:text-xl leading-relaxed max-w-3xl">
              {project.short_description}
            </p>
          )}

          <div className="flex flex-wrap gap-4 pt-2">
            {project.live_url && (
              <Button asChild variant="primary" size="lg">
                <a href={project.live_url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4" />
                  Live demo
                </a>
              </Button>
            )}
            {project.repo_url && (
              <Button asChild variant="secondary" size="lg">
                <a href={project.repo_url} target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4" />
                  Source code
                </a>
              </Button>
            )}
          </div>
        </div>

        <Card priority="strong" className="relative aspect-[16/9] w-full bg-[#6366F1] mb-12">
          <SafeImage
            src={imageSrc}
            fallbackSrc={fallbackSrc}
            alt={project.title}
            fill
            className="object-cover"
            priority
          />
        </Card>

        <div className="grid md:grid-cols-[1fr_290px] gap-10 items-start mb-12">
          <Card className="p-6 md:p-10">
            <h2 className="text-2xl md:text-3xl font-bold text-[#0B0B0B] mb-6">
              Project Writeup
            </h2>
            {project.content_md ? (
              <MarkdownContent content={project.content_md} />
            ) : (
              <p className="text-[#393939] text-base md:text-lg leading-relaxed">
                A detailed writeup for this project is coming soon.
              </p>
            )}
          </Card>

          <aside className="space-y-6 md:sticky md:top-8">
            {project.tech_stack.length > 0 && (
              <Card tone="yellow" className="p-6">
                <h3 className="text-xl font-bold text-[#0B0B0B] mb-4">Technologies</h3>
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tech_stack.map((tech) => (
                    <Link
                      key={tech}
                      href={`/projects?skill=${encodeURIComponent(tech)}`}
                      className="bg-white border-2 border-black px-3 py-1 rounded-full text-xs md:text-sm font-bold hover:bg-black hover:text-white transition-colors cursor-pointer"
                    >
                      {tech}
                    </Link>
                  ))}
                </div>
                <Link
                  href="/skills"
                  className="inline-flex items-center gap-1.5 text-sm font-bold underline underline-offset-4 hover:opacity-75 cursor-pointer"
                >
                  <Layers className="w-4 h-4" />
                  View all skills
                </Link>
              </Card>
            )}

            <Card priority="strong" className="p-6">
              <h3 className="text-lg font-bold text-[#0B0B0B] mb-3">Interested in this build?</h3>
              <p className="text-sm text-[#393939] mb-4">
                Have a question about the architecture or want to collaborate on something similar?
              </p>
              <Button asChild variant="primary" className="w-full">
                <Link href="/contact">Get in touch</Link>
              </Button>
            </Card>
          </aside>
        </div>

        {(prevProject || nextProject) && (
          <nav
            aria-label="Adjacent projects"
            className="grid sm:grid-cols-2 gap-6 pt-8 border-t-2 border-black"
          >
            {prevProject ? (
              <Card priority="low" interactive>
                <Link
                  href={`/projects/${prevProject.slug}`}
                  className="block p-6 cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Previous project
                  </span>
                  <div className="text-lg md:text-xl font-bold text-[#0B0B0B]">
                    {prevProject.title}
                  </div>
                </Link>
              </Card>
            ) : (
              <div className="hidden sm:block" />
            )}

            {nextProject && (
              <Card priority="low" interactive>
                <Link
                  href={`/projects/${nextProject.slug}`}
                  className="block p-6 text-left sm:text-right cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-600 mb-2 sm:ml-auto">
                    Next project
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                  <div className="text-lg md:text-xl font-bold text-[#0B0B0B]">
                    {nextProject.title}
                  </div>
                </Link>
              </Card>
            )}
          </nav>
        )}
      </div>
    </article>
  )
}
