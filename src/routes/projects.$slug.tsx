import { createFileRoute, Link, notFound, useRouter } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/footer";
import { projectBySlugQuery } from "@/lib/queries";
import {
  DEFAULT_OG_IMAGE,
  absoluteUrl,
  canonicalLink,
  jsonLdScript,
  projectJsonLd,
  type SeoProject,
} from "@/lib/seo";

export const Route = createFileRoute("/projects/$slug")({
  loader: async ({ context, params }) => {
    const project = await context.queryClient.ensureQueryData(projectBySlugQuery(params.slug));
    if (!project) throw notFound();
    return {
      slug: project.slug,
      title: project.title,
      description: project.description,
      image: project.image_url,
      year: project.year,
      tech_stack: project.tech_stack,
      project_url: project.project_url,
      github_url: project.github_url,
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Project not found" }, { name: "robots", content: "noindex" }],
      };
    }
    const url = absoluteUrl(`/projects/${loaderData.slug}`);
    const image =
      loaderData.image && loaderData.image.startsWith("http") ? loaderData.image : DEFAULT_OG_IMAGE;
    const description = loaderData.description || `${loaderData.title} — a project by Deo Siatah.`;
    const meta = [
      { title: `${loaderData.title} — Deo Siatah` },
      { name: "description", content: description },
      { property: "og:title", content: `${loaderData.title} — Deo Siatah` },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: `${loaderData.title} — Deo Siatah` },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ];
    return {
      meta,
      links: [canonicalLink(`/projects/${loaderData.slug}`)],
      scripts: [jsonLdScript(projectJsonLd(loaderData as SeoProject))],
    };
  },
  component: ProjectDetail,
  errorComponent: ({ error, reset }) => (
    <div className="min-h-screen bg-void text-snow">
      <SiteHeader />
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-12 pt-40 pb-24">
        <h1 className="text-[32px] tracking-[-0.02em]">Something went wrong</h1>
        <p className="mt-3 text-fog">{error instanceof Error ? error.message : String(error)}</p>
        <button
          onClick={() => reset()}
          className="mt-6 inline-flex rounded-[10px] bg-bone px-5 py-2 text-[14px] text-ink"
        >
          Try again
        </button>
      </div>
    </div>
  ),
  notFoundComponent: () => (
    <div className="min-h-screen bg-void text-snow">
      <SiteHeader />
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-12 pt-40 pb-24">
        <p className="text-[9px] uppercase tracking-[0.2em] text-steel">404</p>
        <h1 className="mt-4 text-[42px] tracking-[-0.025em]">Project not found</h1>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-[10px] bg-bone px-5 py-2 text-[14px] text-ink"
        >
          Back home
        </Link>
      </div>
    </div>
  ),
});

function ProjectDetail() {
  const { slug } = Route.useParams();
  const router = useRouter();
  const { data: project } = useSuspenseQuery(projectBySlugQuery(slug));
  if (!project) return null;

  const hasImage = Boolean(project.image_url);

  return (
    <div className="min-h-screen bg-void text-snow">
      <SiteHeader />
      <main className="pt-[100px] pb-20">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-12">
          <button
            type="button"
            onClick={() => router.history.back()}
            className="inline-flex items-center gap-2 text-[13px] text-fog hover:text-snow transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back
          </button>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-10">
            <div>
              <p className="text-[9px] uppercase tracking-[0.2em] text-steel">
                Year — {project.year ?? "—"}
              </p>
              <h1 className="mt-4 text-[52px] md:text-[64px] font-normal text-snow tracking-[-0.025em] leading-[0.94]">
                {project.title}
              </h1>
              {project.description ? (
                <p className="mt-8 text-[18px] text-fog leading-[1.5] tracking-[-0.017em] max-w-[65ch]">
                  {project.description}
                </p>
              ) : (
                <p className="mt-8 text-[15px] text-steel italic">Details coming soon.</p>
              )}

              <div className="mt-8 flex flex-wrap gap-3">
                {project.project_url ? (
                  <a
                    href={project.project_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-[10px] bg-bone px-5 py-2.5 text-[14px] text-ink hover:bg-snow transition-colors"
                  >
                    Live Link
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : null}
                {project.github_url ? (
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-[10px] border-hairline bg-white/[0.05] px-5 py-2.5 text-[14px] text-snow hover:bg-white/[0.08] transition-colors"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Github
                  </a>
                ) : null}
              </div>
            </div>

            <div className="panel-elevated p-4 self-start">
              {hasImage ? (
                <div className="aspect-video rounded-[8.77px] overflow-hidden bg-charcoal border-hairline">
                  <img
                    src={project.image_url!}
                    alt={`${project.title} preview`}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div className="aspect-video rounded-[8.77px] bg-charcoal border-hairline flex items-center justify-center">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-steel">preview</span>
                </div>
              )}
            </div>
          </div>

          {project.tech_stack.length > 0 ? (
            <section className="mt-20">
              <p className="text-[9px] uppercase tracking-[0.2em] text-steel">Stack</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech_stack.map((t) => (
                  <span
                    key={t}
                    className="text-[12px] text-snow/90 border-hairline rounded-[8.77px] px-3 py-1.5 bg-white/[0.03]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </section>
          ) : null}

          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-3">
            <DetailPanel title="Key Features" items={project.features} />
            <DetailPanel title="Technical Highlights" items={project.highlights} />
            <DetailPanel title="My Role" items={project.role} />
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function DetailPanel({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="card-elevated p-7 h-full">
      <p className="text-[10px] uppercase tracking-[0.2em] text-steel">{title}</p>
      {items.length === 0 ? (
        <p className="mt-6 text-[13px] text-steel italic">Coming soon.</p>
      ) : (
        <ul className="mt-6 flex flex-col gap-3">
          {items.map((item, i) => (
            <li key={i} className="text-[13px] leading-[1.5] text-snow/90 tracking-[-0.023em]">
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
