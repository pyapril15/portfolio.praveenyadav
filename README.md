# portfolio.praveenyadav.in

Public developer portfolio for Praveen Yadav built with Next.js App Router, TypeScript, Tailwind CSS, Supabase (read-only + Realtime sync), and Upstash Redis caching.

[portfolio.praveenyadav.in](https://portfolio.praveenyadav.in) · [praveenyadav.in](https://praveenyadav.in) · [blog.praveenyadav.in](https://blog.praveenyadav.in)

![Home preview](./public/og-image/home.png)

## Features

- 100% public showcase with zero login, auth routes, or session middleware
- Schema-driven single source of truth (`src/config/` for static data, `src/schemas/` for Zod validation and inferred TypeScript types)
- Strict 5-state UI contract (`loading`, `error`, `empty`, `not_found`, `success`) rendered exhaustively via `StateBoundary`
- Neo-brutalist design system built on a unified `Button` component and a 3-tier `Card` priority scale (`strong`, `medium`, `low`)
- Upstash Redis read-through caching with Zod validation, corrupt-entry eviction, graceful fallback to Supabase, and `POST /api/revalidate` invalidation
- Supabase Realtime sync (`use-realtime-sync.ts`) for debounced live updates across open tabs with clean channel teardown on unmount
- Dynamic `sitemap.xml`, `robots.txt`, canonical URLs, JSON-LD (`Person` and `CreativeWork` / `SoftwareSourceCode`), and route-specific `1200x630` Open Graph images
- Category-specific fallback images inside `public/images/fallbacks/` and `/brand/favicon.svg` via `SafeImage` (`onError` fallback)

![Projects preview](./public/og-image/projects.png)

## Services & Focus Areas

- **Full-Stack Web Development:** Next.js, React, TypeScript, and PostgreSQL applications with clean server/client boundaries.
- **Cross-Platform Mobile Apps (Flutter):** Responsive Android and iOS apps focused on clear state flows and reliable cloud sync.
- **Python & Data Tools:** Automation scripts, desktop utilities (Tkinter + NLP), and backend APIs.
- **UI Implementation:** Accessible, responsive interfaces styled with Tailwind CSS and reusable primitives.
- **Performance & Caching:** Server rendering, ISR, Redis read-through caching, and resilient media/API fallbacks.

![Skills preview](./public/og-image/skills.png)

## Case Studies & Writing

### Project Case Studies (`/projects/[slug]`)

Each published project renders a high-contrast cover image (with category fallback), rich Markdown writeup (`content_md`), clickable technology badges linking to `/projects?skill=<name>`, live demo and GitHub links, and Previous/Next project navigation.

![Project detail preview](./public/og-image/project-detail.png)

### Articles & Notes (`/articles`)

Category-filtered article browser displaying published writeups and upcoming topics, with reading times, fallback thumbnails, canonical metadata, and direct links to [blog.praveenyadav.in](https://blog.praveenyadav.in).

![Articles preview](./public/og-image/articles.png)

## Architecture & Project Structure

```text
public/
  brand/                    Favicons & PWA manifest (favicon.ico/svg, 96x96, apple-touch-icon, site.webmanifest)
  illustrations/            Section & service illustrations
  images/fallbacks/         project-default/mobile/web/desktop.png, article-default.png, avatar-default.png
  og-image/                 Per-route 1200x630 Open Graph PNGs
src/
  app/                      Thin route shells, sitemap.ts, robots.ts, loading/error/not-found, API routes
  config/                   site.config.ts, seo.config.ts, content.config.ts, assets.config.ts
  schemas/                  common, env, profile, project, article, contact, newsletter Zod schemas
  services/                 profile, projects, skills, articles, contact, newsletter services
  lib/
    supabase/               server.ts (read-only/RLS) & client.ts (Realtime-only)
    redis/                  client.ts, keys.ts, cache.ts
    logger.ts  seo.ts  format.ts  utils.ts
  hooks/                    use-realtime-sync.ts
  components/
    ui/                     Button, Card, Input, SafeImage, MarkdownContent
    states/                 LoadingState, ErrorState, EmptyState, NotFoundState, StateBoundary
    layout/                 Navbar, Footer, NewsletterBar
    realtime/               RealtimeSync
    seo/                    JsonLdScript
  features/                 home, about, projects, skills, articles, contact, newsletter
```

### Upstash Redis Cache Keys & Revalidation

All server reads check Upstash Redis first (auto-skipped during `next build` so ISR pages build cleanly) and fall back transparently to Supabase if Redis is unset or unreachable.

| Key | TTL | Scope |
|---|---|---|
| `pf:v1:profile` | `300s` | `profile` |
| `pf:v1:projects:all` | `300s` | `projects` |
| `pf:v1:project:{slug}` | `300s` | `projects` |
| `pf:v1:skills:derived` | `300s` | `skills` |
| `pf:v1:articles:all` | `300s` | `articles` |
| `pf:v1:sitemap` | `300s` | `sitemap` |

To trigger instant cache invalidation from `admin.praveenyadav.in`, send a `POST /api/revalidate` request with `x-revalidate-secret` (or `Authorization: Bearer <token>`):

```bash
curl -X POST https://portfolio.praveenyadav.in/api/revalidate \
  -H "Content-Type: application/json" \
  -H "x-revalidate-secret: YOUR_REVALIDATE_SECRET" \
  -d '{"scope":"projects","slug":"my-project"}'
```

Valid `scope` values: `all`, `profile`, `projects`, `skills`, `articles`, `sitemap`.

### `DataState<T>` & `Card` Priority System

- **5-State Contract (`DataState<T>`):** Services return `loading`, `error`, `empty`, `not_found`, or `success` (`source: "redis" | "supabase" | "static"`), rendered exhaustively by `<StateBoundary />`.
- **3-Tier Card Priority (`src/components/ui/card.tsx`):**
  - `strong`: `border-[3px] border-black shadow-[6px_6px_0_0_#000]` — hero portrait/banners, primary CTAs, forms, state cards
  - `medium` (default): `border-2 border-black shadow-[3px_3px_0_0_#000]` — services, projects, articles, milestones, skills
  - `low`: `border border-black/75 shadow-none` — filter toolbars, prev/next nav, social sidebar

![About preview](./public/og-image/about.png)

## Setup, Environment & Commands

```bash
pnpm install
cp .env.example .env.local
pnpm dev
pnpm exec tsc --noEmit
pnpm build
```

Environment variables (placeholders in `.env.example`, no secrets committed):

- **Required:** `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- **Optional:** `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `REVALIDATE_SECRET`

### Environment Separation

| Variable | Development (`.env.local`) | Production (Vercel Env Vars) |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | `https://portfolio.praveenyadav.in` |
| `NEXT_PUBLIC_SUPABASE_URL` | Project Supabase URL | Same project Supabase URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Public `sb_publishable_...` key | Same public `sb_publishable_...` key |
| `UPSTASH_REDIS_REST_URL` | Optional dev Upstash REST URL | Production Upstash REST URL |
| `UPSTASH_REDIS_REST_TOKEN` | Optional dev Upstash REST token | Production Upstash REST token |
| `REVALIDATE_SECRET` | Dev random secret | Strong 32+ char random secret |

Legacy `/portfolio` and `/portfolio/:path*` routes permanently redirect (`308`) to `/projects`.

## Author & Contact

- **Praveen Yadav** (`@pyapril15`)
- Full Stack Developer & MCA Student at Lovely Professional University (LPU), Punjab — from Varanasi, Uttar Pradesh, India
- Email: `praveen885127@gmail.com`
- Links: [praveenyadav.in](https://praveenyadav.in) · [portfolio.praveenyadav.in](https://portfolio.praveenyadav.in) · [blog.praveenyadav.in](https://blog.praveenyadav.in) · [GitHub](https://github.com/pyapril15) · [LinkedIn](https://linkedin.com/in/praveenyadavme)

![Contact preview](./public/og-image/contact.png)

## License

MIT — see [LICENSE](./LICENSE) (`© 2026 Praveen Yadav`).
