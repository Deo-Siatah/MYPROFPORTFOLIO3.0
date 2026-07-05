import { useState } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { projectsQuery } from "@/lib/queries";
import { Reveal } from "./reveal";

function Placeholder({ label }: { label?: string }) {
  return (
    <div className="w-full aspect-video rounded-[8.77px] bg-charcoal border-hairline flex flex-col items-center justify-center gap-3">
      <div className="grid grid-cols-8 gap-1 opacity-30">
        {Array.from({ length: 32 }).map((_, i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 rounded-sm bg-signal-blue"
            style={{ opacity: ((i * 37) % 100) / 200 + 0.1 }}
          />
        ))}
      </div>
      <span className="text-[9px] uppercase tracking-[0.2em] text-steel">{label ?? "Preview coming soon"}</span>
    </div>
  );
}

function ProjectImage({ src, alt }: { src: string | null; alt: string }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return <Placeholder />;
  return (
    <div className="w-full aspect-video rounded-[8.77px] overflow-hidden bg-charcoal border-hairline">
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover"
        onError={() => setFailed(true)}
      />
    </div>
  );
}

export function ProjectsGrid({
  variant = "featured",
  heading = "SELECTED PROJECTS",
  eyebrow = "Work",
}: {
  variant?: "featured" | "all";
  heading?: string;
  eyebrow?: string;
} = {}) {
  const { data: projects } = useSuspenseQuery(projectsQuery);
  const [category, setCategory] = useState<"all" | "fullstack" | "backend" | "ai">("all");
  const baseList =
    variant === "featured"
      ? projects.filter((p) => p.featured).slice(0, 3)
      : projects;
  const list =
    variant === "all" && category !== "all"
      ? baseList.filter((p) => (p as any).category === category)
      : baseList;

  return (
    <section id="projects" className="border-hairline border-x-0 border-b-0 py-24">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-12">
        <div className="flex items-end justify-between mb-14">
          <div>
            <p className="text-[9px] uppercase tracking-[0.2em] text-steel">{eyebrow}</p>
            <h2 className="mt-4 text-[42px] md:text-[52px] font-normal text-snow tracking-[-0.025em] leading-[1]">
              {heading}
            </h2>
          </div>
          <span className="hidden md:inline text-[12px] text-steel border-hairline rounded-[5.26px] px-2 py-1">
            {projects.length} shipped
          </span>
        </div>

        {variant === "all" ? (
          <div className="flex flex-wrap gap-2 mb-10">
            {([
              { id: "all", label: "All" },
              { id: "fullstack", label: "Full Stack" },
              { id: "backend", label: "Backend" },
              { id: "ai", label: "AI" },
            ] as const).map((c) => {
              const active = category === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCategory(c.id)}
                  aria-pressed={active}
                  className={`rounded-full px-4 py-1.5 text-[12px] tracking-[-0.01em] border-hairline transition-colors ${
                    active
                      ? "bg-bone text-ink border-transparent"
                      : "bg-white/[0.03] text-fog hover:text-snow"
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        ) : null}

        <ul
          key={category}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-300"
        >
          {list.map((p, i) => (
            <Reveal as="li" key={p.id} delay={i * 80}>
              <Link
                to="/projects/$slug"
                params={{ slug: p.slug }}
                className="group flex h-full flex-col card-elevated p-5 transition-transform hover:-translate-y-0.5"
              >
                <ProjectImage src={p.image_url} alt={`${p.title} preview`} />
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-[9px] uppercase tracking-[0.2em] text-steel">{p.year ?? "—"}</p>
                    <h3 className="mt-2 text-[24px] font-normal text-snow tracking-[-0.02em] leading-[1.1]">
                      {p.title}
                    </h3>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-fog group-hover:text-signal-blue transition-colors" />
                </div>
                {p.description ? (
                  <p className="mt-3 text-[13px] leading-[1.5] text-fog tracking-[-0.017em] line-clamp-4">
                    {p.description}
                  </p>
                ) : (
                  <div className="mt-3 flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-mint" />
                    <span className="text-[10px] text-mint uppercase tracking-[0.15em]">
                      Outcome copy needed
                    </span>
                  </div>
                )}
                <span className="mt-auto pt-4 text-[11px] uppercase tracking-[0.18em] text-steel group-hover:text-snow transition-colors">
                  View project →
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>

        {variant === "featured" && (
          <div className="mt-14 flex justify-center">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-[10px] border-hairline bg-white/[0.03] px-5 py-2.5 text-[13px] text-snow/90 hover:bg-white/[0.06] transition-colors"
            >
              View more projects
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}