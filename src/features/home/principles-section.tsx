import Image from "next/image"
import { Card } from "@/components/ui/card"
import { SafeImage } from "@/components/ui/safe-image"
import { ASSETS_CONFIG, getBrandMarkImage } from "@/config/assets.config"
import { CONTENT_CONFIG } from "@/config/content.config"
import { SITE_CONFIG } from "@/config/site.config"

interface PrinciplesSectionProps {
  avatarUrl?: string | null
  authorName?: string
}

export function PrinciplesSection({
  avatarUrl,
  authorName = SITE_CONFIG.brandName,
}: PrinciplesSectionProps) {
  const { principles } = CONTENT_CONFIG

  return (
    <section className="container mx-auto px-4 py-16 md:py-24 overflow-x-clip">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-[1.25]">
            {principles.headingTop}
            <br />
            <span className="bg-[#2F81F7] text-white px-3 py-1 inline-block mt-1">
              {principles.headingHighlight}
            </span>
          </h2>
          <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto">
            {principles.subtitle}
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto overflow-visible md:pr-12 lg:pr-20">
          <Card priority="strong" className="relative p-7 sm:p-10 md:p-12 md:pr-48 lg:pr-64 overflow-visible">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-[#FFC224] border-2 border-black p-2.5 flex items-center justify-center flex-shrink-0">
                <Image
                  src={principles.quoteIcon}
                  alt="Quote icon"
                  width={40}
                  height={40}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-xs md:text-sm font-bold uppercase tracking-wider px-3.5 py-1 rounded-full bg-[#EDEDED] border-2 border-black text-[#0B0B0B] cursor-default">
                Engineering Ethos
              </span>
            </div>

            <blockquote className="text-lg sm:text-xl md:text-2xl font-medium text-[#0B0B0B] leading-relaxed mb-8">
              &ldquo;{principles.quote}&rdquo;
            </blockquote>

            <div className="border-t-2 border-black pt-6 flex items-center gap-4">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden border-2 border-black bg-[#FFC224] flex-shrink-0 relative">
                <SafeImage
                  src={getBrandMarkImage(avatarUrl)}
                  fallbackSrc={ASSETS_CONFIG.brand.faviconSvg}
                  alt={authorName}
                  fill
                  className="object-cover"
                  sizes="56px"
                />
              </div>
              <div className="min-w-0">
                <div className="font-bold text-base md:text-lg text-[#0B0B0B] truncate">
                  {authorName}
                </div>
                <div className="text-gray-600 text-sm md:text-base">
                  {principles.quoteCaption}
                </div>
              </div>
            </div>
          </Card>

          <div className="hidden md:block absolute right-0 lg:-right-2 top-1/2 -translate-y-1/2 w-[230px] h-[230px] lg:w-[320px] lg:h-[320px] rounded-full overflow-hidden pointer-events-none z-10">
            <Image
              src={principles.portraitImage}
              alt="Character illustration"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 320px, 230px"
            />
          </div>

          <div className="md:hidden mt-8 flex justify-center">
            <div className="relative w-56 h-56 rounded-full overflow-hidden">
              <Image
                src={principles.portraitImage}
                alt="Character illustration"
                fill
                className="object-cover"
                sizes="224px"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
