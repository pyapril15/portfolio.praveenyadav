import Link from "next/link"
import Image from "next/image"
import { Layers, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CONTENT_CONFIG } from "@/config/content.config"
import type { SiteProfile } from "@/schemas/profile.schema"

interface AboutPreviewSectionProps {
  profile: SiteProfile
  projectCount: number
  skillCount: number
}

export function AboutPreviewSection({
  profile,
  projectCount,
  skillCount,
}: AboutPreviewSectionProps) {
  const { about } = CONTENT_CONFIG

  return (
    <section id="about" className="container mx-auto px-4 py-16 md:py-28">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div className="flex justify-center">
          <div className="relative w-full max-w-lg aspect-square border-2 border-black rounded-full overflow-hidden bg-[#FF6B6B]">
            <Image
              src={about.illustration}
              alt={`About ${profile.full_name} illustration`}
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="space-y-6 md:space-y-8">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              {about.headingPrefix}{" "}
              <span className="bg-[#2F81F7] text-white px-3 py-1 inline-block">
                {about.headingHighlight}
              </span>
            </h2>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              {CONTENT_CONFIG.hero.subtitle}
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex gap-4 items-start">
              <div className="w-5 h-5 bg-[#6366F1] border-2 border-black rounded-[5px] flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg md:text-xl font-bold mb-2">
                  {profile.education_summary}
                </h3>
                <p className="text-gray-600 text-sm md:text-base">{about.educationNote}</p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-5 h-5 bg-[#FF6B7A] border-2 border-black rounded-[5px] flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg md:text-xl font-bold mb-2">
                  {projectCount} published projects &middot; {skillCount} core technologies
                </h3>
                <p className="text-gray-600 text-sm md:text-base">{about.projectsNote}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap gap-4">
            <Button asChild variant="primary" size="lg" className="w-full sm:w-auto sm:min-w-[210px]">
              <Link href="/about">
                <User className="w-5 h-5" />
                More about me
              </Link>
            </Button>
            <Button
              asChild
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto sm:min-w-[180px]"
            >
              <Link href="/skills">
                <Layers className="w-5 h-5" />
                Explore skills
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
