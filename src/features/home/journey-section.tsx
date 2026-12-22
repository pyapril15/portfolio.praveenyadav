import Link from "next/link"
import Image from "next/image"
import { FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { CONTENT_CONFIG } from "@/config/content.config"
import type { SiteProfile } from "@/schemas/profile.schema"

interface JourneySectionProps {
  profile: SiteProfile
}

export function JourneySection({ profile }: JourneySectionProps) {
  const { journey } = CONTENT_CONFIG

  return (
    <section id="journey" className="bg-black py-16 md:py-24 overflow-x-clip">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div className="text-white lg:sticky lg:top-28 lg:self-start space-y-6 md:space-y-8">
            <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-[1.2]">
              {journey.headingPrefix}{" "}
              <span className="bg-[#6366F1] text-white px-3 py-1 inline-block mt-1">
                {journey.headingHighlight}
              </span>
            </h2>
            <p className="text-gray-300 leading-relaxed text-base md:text-lg max-w-lg">
              {journey.subtitle}
            </p>
            <div>
              {profile.resume_pdf_url ? (
                <Button
                  asChild
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto sm:min-w-[220px] hover:bg-[#FFC224]"
                >
                  <a href={profile.resume_pdf_url} target="_blank" rel="noopener noreferrer">
                    <FileText className="w-5 h-5" />
                    See full resume
                  </a>
                </Button>
              ) : (
                <Button
                  asChild
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto sm:min-w-[220px] hover:bg-[#FFC224]"
                >
                  <Link href="/about">
                    <FileText className="w-5 h-5" />
                    See full profile
                  </Link>
                </Button>
              )}
            </div>
          </div>

          <div className="space-y-6 w-full">
            {journey.milestones.map((item) => (
              <Card key={item.title} interactive className="flex flex-col">
                <div className="flex items-center justify-between gap-4 px-6 md:px-8 py-5 border-b-2 border-black">
                  <div className="space-y-0.5 min-w-0">
                    <div className="text-lg md:text-[20px] font-bold text-[#0B0B0B] leading-tight">
                      {item.period}
                    </div>
                    <div className="text-xs md:text-sm font-semibold text-gray-500 truncate">
                      {item.org}
                    </div>
                  </div>
                  <div className="w-12 h-12 rounded-full border-2 border-black overflow-hidden bg-white flex-shrink-0">
                    <Image
                      src={item.icon}
                      alt={item.title}
                      width={48}
                      height={48}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="px-6 md:px-8 py-6 md:py-7 flex-1">
                  <h3 className="text-xl md:text-[24px] leading-snug font-bold text-[#0B0B0B] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-[#393939] text-base md:text-[17px] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
