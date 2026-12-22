import Link from "next/link"
import { FolderOpen, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SafeImage } from "@/components/ui/safe-image"
import { ASSETS_CONFIG, getAvatarImage } from "@/config/assets.config"
import { CONTENT_CONFIG } from "@/config/content.config"
import type { SiteProfile } from "@/schemas/profile.schema"

interface HeroSectionProps {
  profile: SiteProfile
}

export function HeroSection({ profile }: HeroSectionProps) {
  return (
    <section id="home" className="container mx-auto px-4 py-14 md:py-22">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          {profile.status_badge && (
            <span className="inline-flex items-center gap-2 bg-[#FFC224] text-black border-2 border-black rounded-full px-4 py-1.5 text-xs md:text-sm font-bold tracking-wide cursor-default">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 border border-black" />
              {profile.status_badge}
            </span>
          )}

          <h1 className="text-[40px] leading-[50px] md:text-[58px] lg:text-[64px] font-bold md:leading-[76px] tracking-tight">
            {CONTENT_CONFIG.hero.greetingPrefix}{" "}
            <span className="whitespace-nowrap">
              <span className="bg-[#FF6B7A] text-white px-3 py-0.5 inline-block">
                {profile.full_name}
              </span>
              ,
            </span>{" "}
            {CONTENT_CONFIG.hero.roleLabel}
          </h1>

          <p className="text-[#393939] text-[16px] md:text-[18px] font-medium leading-[28px] md:leading-[30px] max-w-xl">
            {CONTENT_CONFIG.hero.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap gap-4 pt-3">
            <Button
              asChild
              variant="primary"
              size="lg"
              className="w-full sm:w-auto sm:min-w-[220px]"
            >
              <Link href={CONTENT_CONFIG.hero.primaryCta.href}>
                <Mail className="w-5 h-5" />
                {CONTENT_CONFIG.hero.primaryCta.label}
              </Link>
            </Button>
            <Button
              asChild
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto sm:min-w-[220px]"
            >
              <Link href={CONTENT_CONFIG.hero.secondaryCta.href}>
                <FolderOpen className="w-5 h-5" />
                {CONTENT_CONFIG.hero.secondaryCta.label}
              </Link>
            </Button>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <Card priority="strong" className="relative w-full max-w-md aspect-square bg-[#FDB927]">
            <SafeImage
              src={getAvatarImage(profile.hero_image_url)}
              fallbackSrc={ASSETS_CONFIG.fallbacks.avatarDefault}
              alt={`${profile.full_name} portrait`}
              fill
              priority
              className="object-cover"
            />
          </Card>
        </div>
      </div>
    </section>
  )
}
