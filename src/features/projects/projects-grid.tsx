"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { ArrowRight, ExternalLink, Github, Search, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SafeImage } from "@/components/ui/safe-image"
import { getProjectCategoryFallback, getProjectImage } from "@/config/assets.config"
import type { Project } from "@/schemas/project.schema"

const CARD_ACCENTS = ["bg-[#6366F1]", "bg-[#2F81F7]", "bg-[#FF6B7A]", "bg-[#FFC224]"]

interface ProjectsGridProps {
  projects: Project[]
}

export function ProjectsGrid({ projects }: ProjectsGridProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const selectedCategory = searchParams.get("category") || "All"
  const selectedSkill = searchParams.get("skill") || ""
  const [searchQuery, setSearchQuery] = useState("")

  const categories = useMemo(() => {
    const unique = new Set<string>()
    for (const p of projects) {
      if (p.category_label) unique.add(p.category_label)
    }
    return ["All", ...Array.from(unique)]
  }, [projects])

  const allSkills = useMemo(() => {
    const unique = new Map<string, string>()
    for (const p of projects) {
      for (const s of p.tech_stack) {
        const key = s.trim().toLowerCase()
        if (key && !unique.has(key)) unique.set(key, s.trim())
      }
    }
    return Array.from(unique.values()).sort((a, b) => a.localeCompare(b))
  }, [projects])

  function updateFilters(next: { category?: string; skill?: string }) {
    const params = new URLSearchParams(searchParams.toString())

    if (next.category !== undefined) {
      if (!next.category || next.category === "All") params.delete("category")
      else params.set("category", next.category)
    }

    if (next.skill !== undefined) {
      if (!next.skill) params.delete("skill")
      else params.set("skill", next.skill)
    }

    const qs = params.toString()
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
  }

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    const skillLower = selectedSkill.trim().toLowerCase()

    return projects.filter((project) => {
      if (
        selectedCategory !== "All" &&
        project.category_label.toLowerCase() !== selectedCategory.toLowerCase()
      ) {
        return false
      }

      if (skillLower) {
        const hasSkill = project.tech_stack.some((t) => t.trim().toLowerCase() === skillLower)
        if (!hasSkill) return false
      }

      if (q) {
        const haystack = [
          project.title,
          project.short_description,
          project.category,
          ...project.tech_stack,
        ]
          .join(" ")
          .toLowerCase()
        if (!haystack.includes(q)) return false
      }

      return true
    })
  }, [projects, selectedCategory, selectedSkill, searchQuery])

  const hasActiveFilters =
    selectedCategory !== "All" || Boolean(selectedSkill) || Boolean(searchQuery.trim())

  return (
    <div className="space-y-8">
      <Card priority="low" className="p-5 md:p-7 space-y-5">
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          <div className="relative flex-1 max-w-lg">
            <Search className="w-5 h-5 text-gray-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects by title, summary, or skill..."
              aria-label="Search projects"
              className="w-full h-11 pl-12 pr-4 rounded-xl border-2 border-black bg-white text-sm md:text-base font-medium placeholder:text-gray-500 cursor-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
            />
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <label htmlFor="skill-filter" className="text-sm font-bold text-[#0B0B0B]">
              Skill:
            </label>
            <select
              id="skill-filter"
              value={selectedSkill}
              onChange={(e) => updateFilters({ skill: e.target.value })}
              className="h-11 px-4 rounded-xl border-2 border-black bg-white font-bold text-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
            >
              <option value="">All skills</option>
              {allSkills.map((skill) => (
                <option key={skill} value={skill}>
                  {skill}
                </option>
              ))}
            </select>

            {hasActiveFilters && (
              <Button
                type="button"
                variant="accent-coral"
                size="default"
                onClick={() => {
                  setSearchQuery("")
                  updateFilters({ category: "All", skill: "" })
                }}
              >
                <X className="w-4 h-4" />
                Clear
              </Button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {categories.map((category) => {
            const active = selectedCategory.toLowerCase() === category.toLowerCase()
            return (
              <Button
                key={category}
                type="button"
                variant={active ? "accent-yellow" : "secondary"}
                size="pill"
                onClick={() => updateFilters({ category })}
              >
                {category}
              </Button>
            )
          })}

          <span className="ml-auto text-sm font-bold text-gray-600 cursor-default">
            Showing {filteredProjects.length} of {projects.length}
          </span>
        </div>
      </Card>

      {filteredProjects.length === 0 ? (
        <Card className="p-10 md:p-14 text-center space-y-4">
          <h2 className="text-xl md:text-2xl font-bold text-[#0B0B0B]">
            No projects match your filters
          </h2>
          <p className="text-[#393939] text-base">
            Try clearing the search query or selecting a different category or skill.
          </p>
          <Button
            type="button"
            variant="primary"
            onClick={() => {
              setSearchQuery("")
              updateFilters({ category: "All", skill: "" })
            }}
          >
            Reset filters
          </Button>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => {
            const accent = CARD_ACCENTS[index % CARD_ACCENTS.length]
            const fallbackSrc = getProjectCategoryFallback(project.category)
            const imageSrc = getProjectImage(project, project.category)

            return (
              <Card key={project.id} interactive className="group flex flex-col">
                <Link
                  href={`/projects/${project.slug}`}
                  className={`${accent} relative h-64 md:h-72 overflow-hidden border-b-2 border-black block cursor-pointer`}
                >
                  <SafeImage
                    src={imageSrc}
                    fallbackSrc={fallbackSrc}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 bg-black text-white text-xs font-semibold px-3.5 py-1.5 rounded-full cursor-default">
                    {project.category_label}
                  </span>
                </Link>

                <div className="p-6 md:p-8 flex-1 flex flex-col">
                  <h2 className="text-2xl font-bold text-[#0B0B0B] mb-3 leading-snug">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="hover:underline decoration-2 underline-offset-4 decoration-[#2F81F7] cursor-pointer"
                    >
                      {project.title}
                    </Link>
                  </h2>

                  <p className="text-[#393939] text-base leading-relaxed mb-6 line-clamp-3">
                    {project.short_description}
                  </p>

                  {project.tech_stack.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech_stack.map((tech) => {
                        const isSelected =
                          selectedSkill.toLowerCase() === tech.trim().toLowerCase()
                        return (
                          <Button
                            key={tech}
                            type="button"
                            variant={isSelected ? "accent-yellow" : "secondary"}
                            size="pill"
                            onClick={() => updateFilters({ skill: isSelected ? "" : tech })}
                            className="h-7 px-3 text-xs"
                          >
                            {tech}
                          </Button>
                        )
                      })}
                    </div>
                  )}

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-4 border-t-2 border-neutral-200">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 font-bold text-[#0B0B0B] hover:gap-3 transition-all cursor-pointer"
                    >
                      View case study
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    <div className="flex items-center gap-2.5">
                      {project.repo_url && (
                        <Button asChild variant="icon" size="icon-sm">
                          <a
                            href={project.repo_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} source code on GitHub`}
                          >
                            <Github className="w-4 h-4" />
                          </a>
                        </Button>
                      )}
                      {project.live_url && (
                        <Button asChild variant="accent-blue" size="icon-sm">
                          <a
                            href={project.live_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} live demo`}
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
