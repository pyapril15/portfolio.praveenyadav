export const OG_IMAGES = {
  home: "/og-image/home.png",
  about: "/og-image/about.png",
  projects: "/og-image/projects.png",
  projectDetail: "/og-image/project-detail.png",
  skills: "/og-image/skills.png",
  articles: "/og-image/articles.png",
  contact: "/og-image/contact.png",
} as const

export const ASSETS_CONFIG = {
  brand: {
    faviconIco: "/brand/favicon.ico",
    faviconSvg: "/brand/favicon.svg",
    favicon96: "/brand/favicon-96x96.png",
    appleTouchIcon: "/brand/apple-touch-icon.png",
    manifest: "/brand/site.webmanifest",
    manifestIcon192: "/brand/web-app-manifest-192x192.png",
    manifestIcon512: "/brand/web-app-manifest-512x512.png",
  },
  og: OG_IMAGES,
  illustrations: {
    aboutHero: "/illustrations/about-hero.svg",
    contactBanner: "/illustrations/contact-banner.svg",
    serviceWebDev: "/illustrations/service-web-dev.svg",
    serviceMobileApp: "/illustrations/service-mobile-app.svg",
    servicePythonTools: "/illustrations/service-python-tools.svg",
    serviceUiDesign: "/illustrations/service-ui-design.svg",
    servicePerformance: "/illustrations/service-performance.svg",
    newsletterBadge: "/illustrations/newsletter-badge.png",
    quoteMark: "/illustrations/quote-mark.png",
    principlesPortrait: "/illustrations/principles-portrait.png",
    milestoneMca: "/illustrations/milestone-mca.png",
    milestoneWeb: "/illustrations/milestone-web.png",
    milestoneMobile: "/illustrations/milestone-mobile.png",
    milestonePython: "/illustrations/milestone-python.png",
  },
  fallbacks: {
    projectDefault: "/images/fallbacks/project-default.png",
    projectMobile: "/images/fallbacks/project-mobile.png",
    projectWeb: "/images/fallbacks/project-web.png",
    projectDesktop: "/images/fallbacks/project-desktop.png",
    articleDefault: "/images/fallbacks/article-default.png",
    avatarDefault: "/images/fallbacks/avatar-default.png",
  },
} as const

export function isValidImageUrl(url?: string | null): url is string {
  if (!url) return false
  const trimmed = url.trim()
  if (!trimmed) return false
  return (
    trimmed.startsWith("/") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("data:image/")
  )
}

/**
 * Selects a category-specific fallback illustration from `public/images/fallbacks/`.
 */
export function getProjectCategoryFallback(category?: string | null): string {
  const lower = (category || "").toLowerCase()
  if (/(mobile|flutter|android|ios|react native)/.test(lower)) {
    return ASSETS_CONFIG.fallbacks.projectMobile
  }
  if (/(desktop|python|tkinter|cli|tool|nlp)/.test(lower)) {
    return ASSETS_CONFIG.fallbacks.projectDesktop
  }
  if (/(web|next|react|frontend|full[\s-]?stack|saas)/.test(lower)) {
    return ASSETS_CONFIG.fallbacks.projectWeb
  }
  return ASSETS_CONFIG.fallbacks.projectDefault
}

/**
 * Resolves a project image strictly in order:
 * `portfolio_image_url` → `cover_image_url` → `thumbnail_url` → category fallback.
 */
export function getProjectImage(
  candidates:
    | string
    | null
    | undefined
    | {
        portfolio_image_url?: string | null
        cover_image_url?: string | null
        thumbnail_url?: string | null
      },
  category?: string | null,
): string {
  const fallback = getProjectCategoryFallback(category)
  if (!candidates) return fallback
  if (typeof candidates === "string") {
    return isValidImageUrl(candidates) ? candidates.trim() : fallback
  }

  for (const url of [
    candidates.portfolio_image_url,
    candidates.cover_image_url,
    candidates.thumbnail_url,
  ]) {
    if (isValidImageUrl(url)) return url.trim()
  }
  return fallback
}

export function getArticleImage(url?: string | null): string {
  return isValidImageUrl(url) ? url.trim() : ASSETS_CONFIG.fallbacks.articleDefault
}

export function getBrandMarkImage(url?: string | null): string {
  return isValidImageUrl(url) ? url.trim() : ASSETS_CONFIG.brand.faviconSvg
}

export function getAvatarImage(url?: string | null): string {
  return isValidImageUrl(url) ? url.trim() : ASSETS_CONFIG.fallbacks.avatarDefault
}
