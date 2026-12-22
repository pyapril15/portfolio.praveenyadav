import { Github, Globe, Linkedin, Mail, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SITE_CONFIG } from "@/config/site.config"
import { ContactForm } from "@/features/contact/contact-form"
import type { SiteProfile } from "@/schemas/profile.schema"

interface ContactViewProps {
  profile: SiteProfile
}

export function ContactView({ profile }: ContactViewProps) {
  return (
    <section className="container mx-auto px-4 py-12 md:py-20 flex-1">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-5 leading-tight">
            Get in{" "}
            <span className="bg-[#FF4A60] text-white px-3 py-1 inline-block">touch</span>
          </h1>
          <p className="text-[#393939] text-base md:text-lg font-medium max-w-2xl mx-auto">
            {profile.status_badge || "Open to full-stack internships, freelance projects, and collaborations."}{" "}
            Send a message below and I&apos;ll get back to you promptly.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8 md:gap-12 items-start">
          <ContactForm />

          <aside className="space-y-6">
            <Card priority="medium" tone="yellow" className="p-6 md:p-8 space-y-5">
              <h2 className="text-2xl font-bold text-[#0B0B0B]">Direct Contact</h2>
              <ul className="space-y-4 text-[#0B0B0B] font-semibold">
                <li className="flex items-center gap-3">
                  <span className="w-10 h-10 bg-white border-2 border-black rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </span>
                  <a
                    href={`mailto:${profile.email}`}
                    className="hover:underline break-all cursor-pointer"
                  >
                    {profile.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-10 h-10 bg-white border-2 border-black rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </span>
                  <span>{profile.location}</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-10 h-10 bg-white border-2 border-black rounded-xl flex items-center justify-center flex-shrink-0">
                    <Globe className="w-5 h-5" />
                  </span>
                  <a
                    href={profile.website_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline cursor-pointer"
                  >
                    {SITE_CONFIG.ecosystem.mainSiteLabel}
                  </a>
                </li>
              </ul>
            </Card>

            <Card priority="low" className="p-6 md:p-8 space-y-4">
              <h2 className="text-xl font-bold text-[#0B0B0B]">Find me online</h2>
              <div className="flex flex-col gap-3">
                <Button asChild variant="secondary" className="justify-start w-full">
                  <a href={profile.github_url} target="_blank" rel="noopener noreferrer">
                    <Github className="w-5 h-5" />
                    {SITE_CONFIG.github.label}
                  </a>
                </Button>
                <Button asChild variant="accent-blue" className="justify-start w-full">
                  <a href={profile.linkedin_url} target="_blank" rel="noopener noreferrer">
                    <Linkedin className="w-5 h-5" />
                    {SITE_CONFIG.linkedin.label}
                  </a>
                </Button>
              </div>
            </Card>
          </aside>
        </div>
      </div>
    </section>
  )
}
