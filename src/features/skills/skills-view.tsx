import Link from "next/link"
import { ArrowRight, Cpu, Database, FolderOpen, Globe, Layers, Smartphone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { StateBoundary } from "@/components/states/state-boundary"
import { SKILL_CATEGORY_ORDER } from "@/services/skills.service"
import type { DataState } from "@/schemas/common.schema"
import type { SkillEntry } from "@/schemas/project.schema"

const BADGE_COLORS = [
  "bg-[#2F81F7] text-white",
  "bg-[#FF6B7A] text-white",
  "bg-[#FFC224] text-black",
  "bg-[#6366F1] text-white",
  "bg-black text-white",
]

const STACK_CLUSTER = [
  { label: "Frontend", icon: Globe, color: "bg-[#2F81F7] text-white" },
  { label: "Mobile", icon: Smartphone, color: "bg-[#FF6B7A] text-white" },
  { label: "Data", icon: Database, color: "bg-[#FFC224] text-black" },
  { label: "Systems", icon: Cpu, color: "bg-[#6366F1] text-white" },
]

interface SkillsViewProps {
  skillsState: DataState<SkillEntry[]>
  projectCount: number
}

export function SkillsView({ skillsState, projectCount }: SkillsViewProps) {
  const uniqueCount = skillsState.status === "success" ? skillsState.data.length : 0

  return (
    <section className="container mx-auto px-4 py-10 md:py-16 flex-1">
      <div className="max-w-7xl mx-auto space-y-10 md:space-y-12">
        {/* Two-column Neo-brutalist hero banner */}
        <Card priority="strong" className="p-6 sm:p-8 md:p-12">
          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8 lg:gap-12 items-center">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 bg-[#2F81F7] text-white border-2 border-black px-3.5 py-1 rounded-full text-xs font-bold cursor-default">
                  <Layers className="w-3.5 h-3.5" />
                  Tech Stack
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Core{" "}
                <span className="bg-[#2F81F7] text-white px-3 py-0.5 inline-block">
                  skills
                </span>
              </h1>

              <p className="text-[#393939] text-base md:text-lg font-medium max-w-xl leading-relaxed">
                Technologies and tools drawn directly from my published work. Select any skill
                below to explore the projects built with it.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Button asChild variant="accent-yellow" size="pill" className="h-10">
                  <Link href="#skills-grid">
                    <Layers className="w-4 h-4" />
                    {uniqueCount} unique skills
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="pill" className="h-10">
                  <Link href="/projects">
                    <FolderOpen className="w-4 h-4" />
                    Across {projectCount} projects
                  </Link>
                </Button>
              </div>
            </div>

            {/* Interactive icon cluster frame */}
            <div className="bg-[#EDEDED] border-2 border-black rounded-2xl p-6 sm:p-7">
              <div className="grid grid-cols-2 gap-4">
                {STACK_CLUSTER.map((item) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={item.label}
                      className={`${item.color} border-2 border-black rounded-2xl p-5 flex flex-col items-center justify-center gap-2.5 transition-all duration-150 hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#000] cursor-default`}
                    >
                      <Icon className="w-7 h-7" strokeWidth={2.2} />
                      <span className="font-bold text-sm">{item.label}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </Card>

        <div id="skills-grid">
          <StateBoundary state={skillsState} loadingLabel="Loading skills...">
            {(skills) => {
              const grouped = SKILL_CATEGORY_ORDER.map((category) => ({
                category,
                items: skills.filter((skill) => skill.category === category),
              })).filter((group) => group.items.length > 0)

              return (
                <div className="grid md:grid-cols-2 gap-8">
                  {grouped.map((group, groupIdx) => (
                    <Card key={group.category} className="p-6 md:p-8 space-y-5">
                      <div className="flex items-center justify-between gap-4">
                        <span
                          className={`inline-block px-4 py-1.5 rounded-full text-xs md:text-sm font-bold border-2 border-black cursor-default ${BADGE_COLORS[groupIdx % BADGE_COLORS.length]}`}
                        >
                          {group.category}
                        </span>
                        <span className="text-xs font-bold text-gray-600 cursor-default">
                          {group.items.length} {group.items.length === 1 ? "skill" : "skills"}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-3">
                        {group.items.map((skill) => (
                          <Button
                            key={skill.name}
                            asChild
                            variant="secondary"
                            className="h-auto py-2 px-4 rounded-xl bg-[#EDEDED] hover:bg-[#FFC224]"
                          >
                            <Link href={`/projects?skill=${encodeURIComponent(skill.name)}`}>
                              <span>{skill.name}</span>
                              <span className="inline-flex items-center justify-center min-w-[24px] h-6 px-2 rounded-full bg-black text-white text-xs font-bold">
                                {skill.count}
                              </span>
                            </Link>
                          </Button>
                        ))}
                      </div>
                    </Card>
                  ))}
                </div>
              )
            }}
          </StateBoundary>
        </div>

        <Card
          priority="strong"
          tone="dark"
          className="p-8 md:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          <div className="space-y-1">
            <h2 className="text-2xl font-bold">See these skills in action</h2>
            <p className="text-gray-300">
              Filter every published project by technology or category.
            </p>
          </div>
          <Button asChild variant="accent-yellow" size="lg" className="whitespace-nowrap">
            <Link href="/projects">
              Browse all projects
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </Card>
      </div>
    </section>
  )
}
