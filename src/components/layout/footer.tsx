import Link from "next/link";
import { BookOpen, Github, Globe, Linkedin, Mail, MapPin } from "lucide-react";
import { NewsletterBar } from "@/components/layout/newsletter-bar";
import { SafeImage } from "@/components/ui/safe-image";
import { ASSETS_CONFIG, getBrandMarkImage } from "@/config/assets.config";
import { SITE_CONFIG } from "@/config/site.config";
import type { SiteProfile } from "@/schemas/profile.schema";

interface FooterProps {
  profile: SiteProfile;
}

export function Footer({ profile }: FooterProps) {
  return (
    <footer className="bg-black text-white py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <NewsletterBar />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12">
            <div>
              <Link href="/" className="flex items-center gap-3 mb-4 w-fit group">
                <span className="w-10 h-10 bg-[#FFC224] rounded-full overflow-hidden border-2 border-white flex-shrink-0 relative group-hover:scale-105 transition-transform">
                  <SafeImage
                    src={getBrandMarkImage(profile.hero_image_url)}
                    fallbackSrc={ASSETS_CONFIG.brand.faviconSvg}
                    alt={profile.full_name}
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </span>
                <span className="text-lg md:text-xl font-bold">
                  {profile.full_name}
                </span>
              </Link>
              <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                From {profile.location} — pursuing MCA at LPU, Punjab. Building
                web apps, Flutter mobile experiences, and practical Python tools.
              </p>
              <div className="flex gap-3">
                <a
                  href={profile.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 bg-[#2F81F7] rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={profile.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 bg-[#2F81F7] rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={profile.website_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={SITE_CONFIG.ecosystem.mainSiteLabel}
                  className="w-10 h-10 bg-[#FF6B7A] rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
                >
                  <Globe className="w-5 h-5" />
                </a>
                <a
                  href={profile.blog_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={SITE_CONFIG.ecosystem.blogLabel}
                  className="w-10 h-10 bg-[#FF6B7A] rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
                >
                  <BookOpen className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-bold mb-4">Pages</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                {SITE_CONFIG.footerPages.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4">Ecosystem</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                {SITE_CONFIG.footerEcosystem.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4">Contact</h3>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <a
                    href={`mailto:${profile.email}`}
                    className="hover:text-white transition-colors break-all"
                  >
                    {profile.email}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 flex-shrink-0" />
                  <span>{profile.location}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>
              &copy; {SITE_CONFIG.copyrightYear} {profile.full_name}. All rights
              reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
