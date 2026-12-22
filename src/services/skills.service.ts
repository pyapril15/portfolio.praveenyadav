import { logger } from "@/lib/logger";
import { withCache } from "@/lib/redis/cache";
import { CACHE_KEYS, CACHE_TTL } from "@/lib/redis/keys";
import {
  emptyState,
  errorState,
  successState,
  type DataState,
} from "@/schemas/common.schema";
import {
  skillsArraySchema,
  type Project,
  type SkillCategory,
  type SkillEntry,
} from "@/schemas/project.schema";
import { getProjectsState } from "@/services/projects.service";

export const SKILL_CATEGORY_ORDER: SkillCategory[] = [
  "Mobile & Cross-Platform",
  "Web & Frontend",
  "Backend, Cloud & APIs",
  "Python, AI & Desktop",
  "Tools & Other",
];

function classifySkill(name: string): SkillCategory {
  const lower = name.toLowerCase();
  if (
    /(flutter|dart|android|ios|react native|kotlin|swift|mobile)/.test(lower)
  ) {
    return "Mobile & Cross-Platform";
  }
  if (
    /(next|react|typescript|javascript|tailwind|html|css|vue|vite|redux|ui|frontend)/.test(
      lower,
    )
  ) {
    return "Web & Frontend";
  }
  if (
    /(firebase|supabase|postgres|sql|redis|upstash|node|express|rest|graphql|api|cloud|sync|mongo|prisma)/.test(
      lower,
    )
  ) {
    return "Backend, Cloud & APIs";
  }
  if (
    /(python|tkinter|nlp|pandas|numpy|fastapi|flask|django|ml|ai|data|desktop|opencv)/.test(
      lower,
    )
  ) {
    return "Python, AI & Desktop";
  }
  return "Tools & Other";
}

export function deriveSkillsFromProjects(projects: Project[]): SkillEntry[] {
  const map = new Map<string, { name: string; slugs: Set<string> }>();

  for (const project of projects) {
    if (!project.is_published) continue;
    for (const rawSkill of project.tech_stack) {
      const cleaned = rawSkill.trim();
      if (!cleaned) continue;
      const key = cleaned.toLowerCase();
      const existing = map.get(key);
      if (existing) {
        existing.slugs.add(project.slug);
      } else {
        map.set(key, { name: cleaned, slugs: new Set([project.slug]) });
      }
    }
  }

  return Array.from(map.values())
    .map(({ name, slugs }) => ({
      name,
      category: classifySkill(name),
      count: slugs.size,
      projectSlugs: Array.from(slugs),
    }))
    .sort((a, b) => {
      if (b.count !== a.count) return b.count - a.count;
      return a.name.localeCompare(b.name);
    });
}

export async function getDerivedSkillsState(): Promise<
  DataState<SkillEntry[]>
> {
  try {
    const result = await withCache(
      CACHE_KEYS.skillsDerived,
      skillsArraySchema,
      async () => {
        const projectsState = await getProjectsState();
        if (projectsState.status === "error") {
          throw new Error(projectsState.message);
        }
        if (projectsState.status !== "success") {
          return [];
        }
        return deriveSkillsFromProjects(projectsState.data);
      },
      CACHE_TTL.standard,
    );

    if (result.data.length === 0) {
      return emptyState(
        "Skills will appear here as soon as projects are published.",
        {
          actionLabel: "View projects",
          actionHref: "/projects",
        },
      );
    }

    return successState(result.data, result.source, result.updatedAt);
  } catch (error) {
    logger.error("Failed to derive skills from published projects.", {
      scope: "services.skills",
      error,
    });
    return errorState(
      "Could not load skills right now. Please try again shortly.",
      {
        code: "SKILLS_FETCH_ERROR",
        retryable: true,
      },
    );
  }
}
