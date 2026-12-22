import Link from "next/link"
import Image from "next/image"
import {
  ArrowRight,
  BookOpen,
  FileText,
  FolderOpen,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { CONTENT_CONFIG } from "@/config/content.config"
import type { SiteProfile } from "@/schemas/profile.schema"

interface AboutViewProps {
  profile: SiteProfile
  counts: {
    projects: number
    articles: number
    skills: number
  }
}

export function AboutView({ profile, counts }: AboutViewProps) {
  const stats = [
    {
      label: "Published Projects",
      value: counts.projects,
      icon: FolderOpen,
      tone: "yellow" as const,
      href: "/projects",
    },
    {
      label: "Published Articles",
      value: counts.articles,
      icon: BookOpen,
      tone: "coral" as const,
      href: "/articles",
    },
    {
      label: "Unique Skills",
      value: counts.skills,
      icon: Layers,
      tone: "blue" as const,
      href: "/skills",
    },
  ]

  return (
    <section className="container mx-auto px-4 py-12 md:py-20 flex-1">
      <div className="max-w-6xl mx-auto space-y-16">
        <div className="grid md:grid-cols-[1.2fr_0.8fr] gap-10 md:gap-14 items-center">
          <div className="space-y-6">
            {profile.status_badge && (
              <span className="inline-flex items-center gap-2 bg-[#FFC224] border-2 border-black px-3.5 py-1 rounded-full text-xs font-bold tracking-wide cursor-default">
                <span className="w-2 h-2 rounded-full bg-emerald-500 border border-black" />
                {profile.status_badge}
              </span>
            )}

            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              About{" "}
              <span className="bg-[#2F81F7] text-white px-3 py-1 inline-block">
                {profile.full_name}
              </span>
            </h1>
            <p className="text-[#393939] text-base md:text-lg leading-relaxed">
              {CONTENT_CONFIG.hero.subtitle}
            </p>

            <div className="flex flex-wrap gap-3 text-sm md:text-base font-semibold text-[#0B0B0B]">
              <span className="inline-flex items-center gap-2 bg-[#EDEDED] border border-black/75 px-4 py-2 rounded-full cursor-default">
                <GraduationCap className="w-4 h-4" />
                {profile.education_summary}
              </span>
              <span className="inline-flex items-center gap-2 bg-[#EDEDED] border border-black/75 px-4 py-2 rounded-full cursor-default">
                <MapPin className="w-4 h-4" />
                {profile.location}
              </span>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <Button asChild variant="primary" size="lg">
                <Link href="/projects">
                  <FolderOpen className="w-4 h-4" />
                  View projects
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/skills">
                  <Layers className="w-4 h-4" />
                  Explore skills
                </Link>
              </Button>
              {profile.resume_pdf_url && (
                <Button asChild variant="accent-yellow" size="lg">
                  <a href={profile.resume_pdf_url} target="_blank" rel="noopener noreferrer">
                    <FileText className="w-4 h-4" />
                    Resume PDF
                  </a>
                </Button>
              )}
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative w-full max-w-sm aspect-square border-2 border-black rounded-full overflow-hidden bg-[#FF6B6B]">
              <Image
                src={CONTENT_CONFIG.about.illustration}
                alt={`${profile.full_name} illustration`}
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <Card key={stat.label} priority="strong" tone={stat.tone} interactive className="group">
                <Link href={stat.href} className="p-6 md:p-8 flex flex-col gap-3 cursor-pointer">
                  <div className="flex items-center justify-between">
                    <Icon className="w-6 h-6" />
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </div>
                  <div className="text-4xl md:text-5xl font-bold leading-none">{stat.value}</div>
                  <div className="font-bold text-sm md:text-base">{stat.label}</div>
                </Link>
              </Card>
            )
          })}
        </div>

        <section className="space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0B0B0B]">
            Education &amp;{" "}
            <span className="bg-[#FFC224] px-3 py-0.5 inline-block">Milestones</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {CONTENT_CONFIG.journey.milestones.map((item) => (
              <Card key={item.title} interactive className="p-6 md:p-8 space-y-3">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <span
                    className={`inline-block px-3.5 py-1 rounded-full text-xs font-bold border-2 border-black cursor-default ${item.accent}`}
                  >
                    {item.period}
                  </span>
                  <span className="text-xs font-bold text-gray-600">{item.org}</span>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-[#0B0B0B]">{item.title}</h3>
                <p className="text-[#393939] text-sm md:text-base leading-relaxed">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0B0B0B]">
            Engineering{" "}
            <span className="bg-[#6366F1] text-white px-3 py-0.5 inline-block">Philosophy</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {CONTENT_CONFIG.principles.items.map((principle) => (
              <Card key={principle.title} interactive className="p-6 md:p-7 space-y-3">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-black text-white font-bold text-sm">
                  {principle.number}
                </span>
                <h3 className="text-xl font-bold text-[#0B0B0B]">{principle.title}</h3>
                <p className="text-[#393939] text-sm md:text-base leading-relaxed">
                  {principle.description}
                </p>
              </Card>
            ))}
          </div>
        </section>

        <Card
          priority="strong"
          tone="dark"
          className="p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-bold">
              Open to opportunities &amp; collaboration
            </h2>
            <p className="text-gray-300 text-base md:text-lg">
              {profile.status_badge || "Available for internships, freelance builds, and collaboration."}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="accent-yellow">
              <Link href="/contact">
                <Mail className="w-4 h-4" />
                Contact
              </Link>
            </Button>
            <Button asChild variant="secondary">
              <a href={profile.github_url} target="_blank" rel="noopener noreferrer">
                <Github className="w-4 h-4" />
                GitHub
              </a>
            </Button>
            <Button asChild variant="accent-blue">
              <a href={profile.linkedin_url} target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
            </Button>
          </div>
        </Card>
      </div>
    </section>
  )
}
