import { ASSETS_CONFIG } from "@/config/assets.config";

export interface ServiceItem {
  title: string;
  description: string;
  image: string;
}

export interface MilestoneItem {
  period: string;
  title: string;
  org: string;
  description: string;
  icon: string;
  accent: string;
}

export interface PrincipleItem {
  number: string;
  title: string;
  description: string;
}

export const CONTENT_CONFIG = {
  hero: {
    greetingPrefix: "I'm",
    roleLabel: "Full Stack Developer & MCA Student",
    subtitle:
      "I build responsive web interfaces, cross-platform mobile apps, and Python-powered tools with clean engineering. Currently pursuing my MCA at Lovely Professional University.",
    primaryCta: { label: "Get in touch", href: "/contact" },
    secondaryCta: { label: "View projects", href: "/projects" },
  },
  services: {
    headingPrefix: "My broad",
    headingHighlight: "set of services",
    subtitle:
      "From responsive web apps to cross-platform mobile builds and Python utilities, here is what I focus on day to day.",
    ctaCard: {
      title: "Get in touch",
      description:
        "Have a project idea, internship role, or collaboration in mind? Reach out and let's build something solid.",
      buttonLabel: "Get in touch",
      href: "/contact",
      image: ASSETS_CONFIG.illustrations.contactBanner,
    },
    items: [
      {
        title: "Full-Stack Web Dev",
        description:
          "End-to-end web applications built with Next.js, React, TypeScript, and PostgreSQL with clean, maintainable architecture.",
        image: ASSETS_CONFIG.illustrations.serviceWebDev,
      },
      {
        title: "Mobile Apps (Flutter)",
        description:
          "Responsive cross-platform Android and iOS apps focused on smooth navigation, clear UI states, and reliable cloud sync.",
        image: ASSETS_CONFIG.illustrations.serviceMobileApp,
      },
      {
        title: "Python & Data Tools",
        description:
          "Practical automation scripts, desktop utilities, and backend APIs that simplify everyday workflows and reporting.",
        image: ASSETS_CONFIG.illustrations.servicePythonTools,
      },
      {
        title: "UI Implementation",
        description:
          "Turning ideas and designs into accessible, responsive interfaces with Tailwind CSS and reusable component systems.",
        image: ASSETS_CONFIG.illustrations.serviceUiDesign,
      },
      {
        title: "Performance & Caching",
        description:
          "Faster page loads and resilient endpoints using server-side rendering, edge caching, and thoughtful query design.",
        image: ASSETS_CONFIG.illustrations.servicePerformance,
      },
    ] satisfies ServiceItem[],
  },
  about: {
    headingPrefix: "Who's behind all this",
    headingHighlight: "great work?",
    illustration: ASSETS_CONFIG.illustrations.aboutHero,
    educationHeading: "MCA at Lovely Professional University",
    educationNote:
      "Focused on software engineering, databases, full-stack web architecture, and practical problem solving.",
    projectsNote:
      "Shipping real-world apps across Flutter, Python, and modern web technologies with clean, maintainable code.",
  },
  journey: {
    headingPrefix: "Take a look at my",
    headingHighlight: "journey so far",
    subtitle:
      "Key academic milestones and hands-on engineering tracks shaping how I design, build, and ship software.",
    milestones: [
      {
        period: "2024 - Present",
        title: "Master of Computer Applications (MCA)",
        org: "Lovely Professional University (LPU), Punjab",
        description:
          "Pursuing MCA with focus on full-stack web engineering, database systems, algorithms, and software design.",
        icon: ASSETS_CONFIG.illustrations.milestoneMca,
        accent: "bg-[#6366F1] text-white",
      },
      {
        period: "2023 - Present",
        title: "Full-Stack Web Engineering",
        org: "Independent Projects",
        description:
          "Designing and shipping Next.js, React, and TypeScript apps with PostgreSQL backends, caching, and typed APIs.",
        icon: ASSETS_CONFIG.illustrations.milestoneWeb,
        accent: "bg-[#2F81F7] text-white",
      },
      {
        period: "2023 - Present",
        title: "Cross-Platform Flutter Apps",
        org: "Flutter & Firebase",
        description:
          "Building responsive mobile experiences with Flutter and Dart, focusing on clean state management and cloud sync.",
        icon: ASSETS_CONFIG.illustrations.milestoneMobile,
        accent: "bg-[#FF6B7A] text-white",
      },
      {
        period: "2022 - Present",
        title: "Python & Desktop Tooling",
        org: "Automation & NLP",
        description:
          "Creating offline utilities, NLP pipelines, Tkinter desktop applications, and automation scripts for practical problems.",
        icon: ASSETS_CONFIG.illustrations.milestonePython,
        accent: "bg-[#FFC224] text-black",
      },
    ] satisfies MilestoneItem[],
  },
  principles: {
    headingTop: "How I approach",
    headingHighlight: "building software",
    subtitle:
      "Simple engineering principles I follow on every web app, mobile build, and collaborative project.",
    quote:
      "Ship clear, readable code first; wire real data early; measure performance before guessing; and leave every repository easier for the next collaborator to run than you found it.",
    quoteCaption:
      "Open to internships, freelance builds & open-source collaboration",
    quoteIcon: ASSETS_CONFIG.illustrations.quoteMark,
    portraitImage: ASSETS_CONFIG.illustrations.principlesPortrait,
    items: [
      {
        number: "01",
        title: "Clarity over cleverness",
        description:
          "Write straightforward TypeScript, Dart, and Python code that collaborators can read, extend, and debug without guesswork.",
      },
      {
        number: "02",
        title: "Real data early",
        description:
          "Wire authentic schemas, explicit states, and resilient fallbacks from the start so edge cases surface during development.",
      },
      {
        number: "03",
        title: "Fast & resilient UX",
        description:
          "Combine server rendering, read-through caching, and graceful media fallbacks so every view stays responsive everywhere.",
      },
    ] satisfies PrincipleItem[],
  },
  newsletter: {
    heading: "Subscribe to my newsletter",
    placeholder: "Enter your email address",
    buttonLabel: "Subscribe",
    icon: ASSETS_CONFIG.illustrations.newsletterBadge,
  },
} as const;
