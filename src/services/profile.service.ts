import { SITE_CONFIG } from "@/config/site.config";
import { logger } from "@/lib/logger";
import { withCache } from "@/lib/redis/cache";
import { CACHE_KEYS, CACHE_TTL } from "@/lib/redis/keys";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { successState, type DataState } from "@/schemas/common.schema";
import {
  profileRowSchema,
  siteProfileSchema,
  type SiteProfile,
} from "@/schemas/profile.schema";

export function getDefaultProfile(): SiteProfile {
  return {
    full_name: SITE_CONFIG.brandName,
    headline: SITE_CONFIG.headline,
    location: SITE_CONFIG.location,
    bio: SITE_CONFIG.bio,
    status_badge: SITE_CONFIG.availabilityBadge,
    hero_image_url: null,
    resume_pdf_url: null,
    email: SITE_CONFIG.email,
    github_url: SITE_CONFIG.github.url,
    linkedin_url: SITE_CONFIG.linkedin.url,
    website_url: SITE_CONFIG.ecosystem.mainSiteUrl,
    blog_url: SITE_CONFIG.ecosystem.blogUrl,
    education_summary: SITE_CONFIG.educationSummary,
    updated_at: new Date().toISOString(),
  };
}

export async function getSiteProfileState(): Promise<DataState<SiteProfile>> {
  const supabase = createServerSupabaseClient();
  if (!supabase) {
    return successState(getDefaultProfile(), "static");
  }

  try {
    const result = await withCache(
      CACHE_KEYS.profile,
      siteProfileSchema,
      async () => {
        const { data, error } = await supabase
          .from("site_profile")
          .select("*")
          .limit(1);
        if (error || !data || data.length === 0) {
          return getDefaultProfile();
        }

        const parsedRow = profileRowSchema.safeParse(data[0]);
        if (!parsedRow.success) {
          logger.warn(
            "site_profile row failed schema check; using site defaults.",
            {
              scope: "services.profile",
              error: parsedRow.error.message,
            },
          );
          return getDefaultProfile();
        }

        const row = parsedRow.data;
        const fallback = getDefaultProfile();

        return {
          full_name: row.full_name?.trim() || fallback.full_name,
          headline: row.headline?.trim() || fallback.headline,
          location: row.location?.trim() || fallback.location,
          bio: row.bio?.trim() || fallback.bio,
          status_badge: row.status_badge?.trim() || fallback.status_badge,
          hero_image_url: row.hero_image_url?.trim() || null,
          resume_pdf_url: row.resume_pdf_url?.trim() || null,
          email: row.email?.trim() || fallback.email,
          github_url: row.github_url?.trim() || fallback.github_url,
          linkedin_url: row.linkedin_url?.trim() || fallback.linkedin_url,
          website_url: fallback.website_url,
          blog_url: fallback.blog_url,
          education_summary: fallback.education_summary,
          updated_at: row.updated_at || fallback.updated_at,
        };
      },
      CACHE_TTL.standard,
    );

    return successState(result.data, result.source, result.updatedAt);
  } catch (error) {
    logger.error("Failed to fetch site profile; returning static defaults.", {
      scope: "services.profile",
      error,
    });
    return successState(getDefaultProfile(), "static");
  }
}

export async function getSiteProfile(): Promise<SiteProfile> {
  const state = await getSiteProfileState();
  return state.status === "success" ? state.data : getDefaultProfile();
}
