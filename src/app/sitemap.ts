import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site.config";
import { getArticlesBundleState } from "@/services/articles.service";
import { getProjectsState } from "@/services/projects.service";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projectsState, articlesState] = await Promise.all([
    getProjectsState(),
    getArticlesBundleState(),
  ]);
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_CONFIG.url,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_CONFIG.url}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_CONFIG.url}/projects`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_CONFIG.url}/skills`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_CONFIG.url}/articles`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_CONFIG.url}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap =
    projectsState.status === "success"
      ? projectsState.data.map((project) => ({
          url: `${SITE_CONFIG.url}/projects/${project.slug}`,
          lastModified: new Date(project.updated_at || project.created_at),
          changeFrequency: "monthly",
          priority: 0.75,
        }))
      : [];

  const articleRoutes: MetadataRoute.Sitemap =
    articlesState.status === "success"
      ? articlesState.data.published.map((article) => ({
          url: `${SITE_CONFIG.url}/articles/${article.slug}`,
          lastModified: new Date(
            article.published_at || article.updated_at || article.created_at,
          ),
          changeFrequency: "monthly",
          priority: 0.65,
        }))
      : [];

  return [...staticRoutes, ...projectRoutes, ...articleRoutes];
}
