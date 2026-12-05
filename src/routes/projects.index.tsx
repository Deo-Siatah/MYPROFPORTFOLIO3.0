import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/footer";
import { ProjectsGrid } from "@/components/site/projects-grid";
import { projectsQuery } from "@/lib/queries";
import { absoluteUrl, canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/projects/")({
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(projectsQuery);
  },
  head: () => ({
    meta: [
      { title: "Projects — Deo Siatah" },
      {
        name: "description",
        content: "The full project archive — every shipped build, experiment, and case study.",
      },
      { property: "og:title", content: "Projects — Deo Siatah" },
      {
        property: "og:description",
        content: "The full project archive — every shipped build, experiment, and case study.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: absoluteUrl("/projects") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [canonicalLink("/projects")],
  }),
  errorComponent: ({ error }) => (
    <div className="min-h-screen bg-void text-snow p-8" role="alert">
      {error instanceof Error ? error.message : String(error)}
    </div>
  ),
  notFoundComponent: () => (
    <div className="min-h-screen bg-void text-snow p-8">No projects found.</div>
  ),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <div className="min-h-screen bg-void text-snow">
      <SiteHeader />
      <main className="pt-[72px]">
        <ProjectsGrid variant="all" heading="ALL PROJECTS" eyebrow="Archive" />
      </main>
      <SiteFooter />
    </div>
  );
}
