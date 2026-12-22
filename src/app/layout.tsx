import type React from "react"
import type { Metadata } from "next"
import { Onest } from "next/font/google"
import { RealtimeSync } from "@/components/realtime/realtime-sync"
import { JsonLdScript } from "@/components/seo/json-ld-script"
import { ASSETS_CONFIG, OG_IMAGES } from "@/config/assets.config"
import { SEO_CONFIG } from "@/config/seo.config"
import { SITE_CONFIG } from "@/config/site.config"
import { buildMetadata, buildPersonJsonLd } from "@/lib/seo"
import "./globals.css"

const onest = Onest({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-onest",
})

const baseMeta = buildMetadata({ path: "/", ogImage: OG_IMAGES.home })

export const metadata: Metadata = {
  ...baseMeta,
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: SEO_CONFIG.defaultTitle,
    template: SEO_CONFIG.titleTemplate,
  },
  manifest: ASSETS_CONFIG.brand.manifest,
  icons: {
    icon: [
      { url: ASSETS_CONFIG.brand.faviconIco, sizes: "any" },
      { url: ASSETS_CONFIG.brand.faviconSvg, type: "image/svg+xml" },
      { url: ASSETS_CONFIG.brand.favicon96, sizes: "96x96", type: "image/png" },
    ],
    apple: [{ url: ASSETS_CONFIG.brand.appleTouchIcon, sizes: "180x180", type: "image/png" }],
    shortcut: [ASSETS_CONFIG.brand.faviconIco],
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${onest.variable} font-sans antialiased overflow-x-hidden`}>
        <JsonLdScript data={buildPersonJsonLd()} />
        <RealtimeSync />
        {children}
      </body>
    </html>
  )
}
