export interface NavLink {
  label: string;
  href: string;
}

export interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

export const SITE_CONFIG = {
  brandName: "Praveen Yadav",
  domain: "portfolio.praveenyadav.in",
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") ||
    "https://portfolio.praveenyadav.in",
  headline: "Full Stack Developer",
  location: "Varanasi, Uttar Pradesh, India",
  shortLocation: "Varanasi",
  bio: "From Varanasi, Uttar Pradesh — currently pursuing my MCA at Lovely Professional University (LPU), Punjab. I build responsive web interfaces, cross-platform mobile apps, and Python-powered tools with clean engineering.",
  educationSummary: "MCA at Lovely Professional University (LPU), Punjab",
  availabilityBadge: "AVAILABLE FOR WORK & INTERNSHIP",
  email: "praveen885127@gmail.com",
  github: {
    handle: "@pyapril15",
    label: "github.com/pyapril15",
    url: "https://github.com/pyapril15",
  },
  linkedin: {
    label: "linkedin.com/in/praveenyadavme",
    url: "https://linkedin.com/in/praveenyadavme",
  },
  ecosystem: {
    mainSiteUrl: "https://praveenyadav.in",
    mainSiteLabel: "praveenyadav.in",
    blogUrl: "https://blog.praveenyadav.in",
    blogLabel: "blog.praveenyadav.in",
  },
  navLinks: [
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Skills", href: "/skills" },
    { label: "Articles", href: "/articles" },
  ] satisfies NavLink[],
  footerPages: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Skills", href: "/skills" },
    { label: "Articles", href: "/articles" },
    { label: "Contact", href: "/contact" },
  ] satisfies FooterLink[],
  footerEcosystem: [
    {
      label: "praveenyadav.in",
      href: "https://praveenyadav.in",
      external: true,
    },
    {
      label: "blog.praveenyadav.in",
      href: "https://blog.praveenyadav.in",
      external: true,
    },
    {
      label: "GitHub (@pyapril15)",
      href: "https://github.com/pyapril15",
      external: true,
    },
    {
      label: "LinkedIn (@praveenyadavme)",
      href: "https://linkedin.com/in/praveenyadavme",
      external: true,
    },
  ] satisfies FooterLink[],
  copyrightYear: 2026,
} as const;
