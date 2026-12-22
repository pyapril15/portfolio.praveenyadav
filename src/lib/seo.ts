import type { Metadata } from "next"
import { OG_IMAGES, getProjectImage, isValidImageUrl } from "@/config/assets.config"
import { SEO_CONFIG } from "@/config/seo.config"
import { SITE_CONFIG } from "@/config/site.config"
import type { Project } from "@/schemas/project.schema"

interface BuildMetadataOptions {
  title?: string
  description?: string
  path?: string
  ogImage?: string | null
  canonical?: string
}

function toAbsoluteUrl(pathOrUrl: string): string {
  if (pathOrUrl.startsWith("https://") || pathOrUrl.startsWith("http://")) {
    return pathOrUrl
  }
  const normalizedPath = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`
  return `${SITE_CONFIG.url}${normalizedPath}`
}

export function buildMetadata(options: BuildMetadataOptions = {}): Metadata {
  const title = options.title || SEO_CONFIG.defaultTitle
  const description = options.description || SEO_CONFIG.defaultDescription
  const url = options.path ? toAbsoluteUrl(options.path) : SITE_CONFIG.url
  const resolvedOg = isValidImageUrl(options.ogImage) ? options.ogImage.trim() : OG_IMAGES.home
  const ogImageUrl = toAbsoluteUrl(resolvedOg)

  return {
    title,
    description,
    keywords: [...SEO_CONFIG.keywords],
    alternates: {
      canonical: options.canonical || url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SEO_CONFIG.siteName,
      locale: SEO_CONFIG.locale,
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  }
}

export function buildPersonJsonLd() {
  return SEO_CONFIG.personJsonLd
}

export function buildProjectJsonLd(project: Project) {
  const image = getProjectImage(project, project.category)
  const fullImageUrl = toAbsoluteUrl(image)

  return {
    "@context": "https://schema.org",
    "@type": project.repo_url ? "SoftwareSourceCode" : "CreativeWork",
    name: project.title,
    description: project.short_description,
    url: `${SITE_CONFIG.url}/projects/${project.slug}`,
    image: fullImageUrl,
    keywords: project.tech_stack.join(", "),
    genre: project.category_label,
    ...(project.repo_url ? { codeRepository: project.repo_url } : {}),
    ...(project.tech_stack.length > 0 ? { programmingLanguage: project.tech_stack } : {}),
    author: {
      "@type": "Person",
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.url,
    },
    dateCreated: project.created_at,
    dateModified: project.updated_at,
    ...(project.live_url ? { sameAs: [project.live_url] } : {}),
  }
}
