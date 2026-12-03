import { createFileRoute } from "@tanstack/react-router";
import { Suspense } from "react";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/footer";
import { Hero } from "@/components/site/hero";
import { AboutMe } from "@/components/site/about-me";
import { StackMarquee } from "@/components/site/stack-marquee";
import { ProjectsGrid } from "@/components/site/projects-grid";
import { projectsQuery } from "@/lib/queries";
import { Reveal } from "@/components/site/reveal";
import { Sparkles } from "@/components/site/sparkles";
import { SITE_DESCRIPTION, SITE_TITLE, absoluteUrl, canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/")({
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(projectsQuery);
  },
  head: () => ({
    meta: [
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESCRIPTION },
      { property: "og:url", content: absoluteUrl("/") },
    ],
    links: [canonicalLink("/")],
  }),
  component: Index,
});

function SectionFallback() {
  return <div className="h-40" />;
}

function Index() {
  return (
    <div className="relative min-h-screen bg-void text-snow">
      <Sparkles count={8} />
      <SiteHeader />
      <main className="relative z-10">
        <Hero />
        <Reveal>
          <AboutMe />
        </Reveal>
        <Reveal>
          <StackMarquee />
        </Reveal>
        <Suspense fallback={<SectionFallback />}>
          <ProjectsGrid />
        </Suspense>
      </main>
      <Reveal>
        <SiteFooter />
      </Reveal>
    </div>
  );
}
