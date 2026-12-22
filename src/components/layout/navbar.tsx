"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Mail, Menu, X } from "lucide-react"
import { SafeImage } from "@/components/ui/safe-image"
import { ASSETS_CONFIG, getBrandMarkImage } from "@/config/assets.config"
import { SITE_CONFIG } from "@/config/site.config"

interface NavbarProps {
  avatarUrl?: string | null
}

const UPLIFT_BASE =
  "border-2 transition-all duration-150 will-change-transform"
const UPLIFT_ACTIVE =
  "bg-[#FFC224] text-black border-black -translate-y-0.5 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
const UPLIFT_INACTIVE =
  "border-transparent hover:border-black hover:bg-[#FFC224]/30 hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"

export function Navbar({ avatarUrl }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  const isHome = pathname === "/"
  const isContact = pathname === "/contact" || pathname.startsWith("/contact/")
  const brandMarkSrc = getBrandMarkImage(avatarUrl)

  return (
    <header className="container mx-auto px-4 pt-8 pb-4">
      <nav
        aria-label="Main navigation"
        className="relative flex items-center justify-between gap-3 bg-white border-4 border-black rounded-xl px-4 py-2.5 max-w-4xl mx-auto shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
      >
        {/* Brand button — acts as Home link and highlights when pathname === "/" */}
        <Link
          href="/"
          aria-current={isHome ? "page" : undefined}
          aria-label={`${SITE_CONFIG.brandName} — Home`}
          className={`flex items-center gap-2.5 flex-shrink-0 rounded-lg px-2.5 py-1.5 ${UPLIFT_BASE} ${
            isHome ? UPLIFT_ACTIVE : UPLIFT_INACTIVE
          }`}
        >
          <span className="w-9 h-9 rounded-full overflow-hidden border-2 border-black bg-[#FFC224] flex-shrink-0 relative">
            <SafeImage
              src={brandMarkSrc}
              fallbackSrc={ASSETS_CONFIG.brand.faviconSvg}
              alt={SITE_CONFIG.brandName}
              fill
              className="object-cover"
              sizes="36px"
            />
          </span>
          <span className="font-bold text-[15px] leading-none whitespace-nowrap hidden sm:inline">
            {SITE_CONFIG.brandName}
          </span>
        </Link>

        {/* Center navigation links — strictly About, Projects, Skills, Articles */}
        <div className="hidden md:flex items-center gap-2 flex-1 justify-center">
          {SITE_CONFIG.navLinks.map((link) => {
            const isActive =
              pathname === link.href || pathname.startsWith(`${link.href}/`)

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`text-[15px] font-bold leading-[20px] whitespace-nowrap rounded-lg px-3.5 py-2 ${UPLIFT_BASE} ${
                  isActive ? UPLIFT_ACTIVE : UPLIFT_INACTIVE
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </div>

        {/* Right-side Contact button — highlights when pathname === "/contact" */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <Link
            href="/contact"
            aria-current={isContact ? "page" : undefined}
            aria-label={`Contact ${SITE_CONFIG.brandName}`}
            className={`inline-flex items-center justify-center rounded-lg px-3.5 h-11 min-w-[44px] border-2 transition-all duration-150 will-change-transform ${
              isContact
                ? "bg-[#FFC224] text-black border-black -translate-y-0.5 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                : "bg-black text-white border-black hover:bg-[#2F81F7] hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
            }`}
          >
            <Mail className="w-5 h-5" strokeWidth={2.5} />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="md:hidden w-11 h-11 rounded-lg border-2 border-black bg-white flex items-center justify-center hover:bg-[#FFC224]/30 hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all duration-150"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="absolute left-0 right-0 top-[calc(100%+12px)] z-50 md:hidden bg-white border-4 border-black rounded-xl p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex flex-col gap-2">
              {SITE_CONFIG.navLinks.map((link) => {
                const isActive =
                  pathname === link.href || pathname.startsWith(`${link.href}/`)
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`text-[17px] font-bold py-2.5 px-3.5 rounded-lg border-2 transition-all duration-150 ${
                      isActive ? UPLIFT_ACTIVE : "border-transparent hover:bg-[#FFC224]/30"
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
