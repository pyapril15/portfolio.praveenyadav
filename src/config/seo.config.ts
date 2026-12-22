import { OG_IMAGES } from "@/config/assets.config";
import { SITE_CONFIG } from "@/config/site.config";

export const SEO_CONFIG = {
  siteName: `${SITE_CONFIG.brandName} — Portfolio`,
  defaultTitle: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.headline}`,
  titleTemplate: `%s | ${SITE_CONFIG.brandName}`,
  defaultDescription: SITE_CONFIG.bio,
  defaultOgImage: OG_IMAGES.home,
  twitterCard: "summary_large_image" as const,
  locale: "en_IN",
  keywords: [
    "Praveen Yadav",
    "Full Stack Developer",
    "Next.js",
    "TypeScript",
    "Flutter",
    "Python",
    "MCA",
    "Lovely Professional University",
    "LPU Punjab",
    "Varanasi",
    "Portfolio",
  ],
  personJsonLd: {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.url,
    email: `mailto:${SITE_CONFIG.email}`,
    jobTitle: SITE_CONFIG.headline,
    homeLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Varanasi",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Lovely Professional University",
      address: {
        "@type": "PostalAddress",
        addressRegion: "Punjab",
        addressCountry: "IN",
      },
    },
    sameAs: [
      SITE_CONFIG.github.url,
      SITE_CONFIG.linkedin.url,
      SITE_CONFIG.ecosystem.mainSiteUrl,
      SITE_CONFIG.ecosystem.blogUrl,
    ],
  },
} as const;
