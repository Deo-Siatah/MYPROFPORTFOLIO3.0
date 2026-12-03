export const SITE_URL = "https://www.deosiatah.me";
export const SITE_NAME = "Siatah Deogracious";
export const SITE_TITLE = "Siatah Deogracious — Fullstack Developer & SOC Analyst";
export const SITE_DESCRIPTION =
  "Portfolio of Siatah Deogracious — Fullstack Developer and Tier-1 SOC Analyst building secure, future-proof digital solutions.";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

// TODO: add your GitHub / LinkedIn / X profile URLs here.
export const SOCIAL_PROFILES: string[] = [];

export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function canonicalLink(path: string) {
  return { rel: "canonical", href: absoluteUrl(path) };
}

export function jsonLdScript(data: unknown) {
  return {
    type: "application/ld+json",
    children: JSON.stringify(data),
  } as const;
}

export function personJsonLd() {
  const sameAs = SOCIAL_PROFILES.filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_NAME,
    url: SITE_URL,
    image: DEFAULT_OG_IMAGE,
    jobTitle: "Fullstack Developer & SOC Analyst",
    description: SITE_DESCRIPTION,
    knowsAbout: ["Fullstack Development", "Agentic AI Engineering", "Security Operations (SOC)"],
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "en",
    publisher: {
      "@type": "Person",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

export type SeoProject = {
  title: string;
  slug: string;
  description?: string | null;
  image_url?: string | null;
  year?: string | null;
  tech_stack?: string[];
  project_url?: string | null;
  github_url?: string | null;
};

export function projectJsonLd(project: SeoProject) {
  const url = absoluteUrl(`/projects/${project.slug}`);
  const sameAs = [project.project_url, project.github_url].filter((value): value is string =>
    Boolean(value),
  );
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    headline: project.title,
    description: project.description || `${project.title} — a project by ${SITE_NAME}.`,
    url,
    image: project.image_url ? [project.image_url] : [DEFAULT_OG_IMAGE],
    author: { "@type": "Person", name: SITE_NAME, url: SITE_URL },
    creator: { "@type": "Person", name: SITE_NAME, url: SITE_URL },
    ...(project.year ? { dateCreated: project.year } : {}),
    ...(project.tech_stack?.length ? { keywords: project.tech_stack.join(", ") } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}
