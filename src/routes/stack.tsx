import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/footer";
import { Reveal } from "@/components/site/reveal";
import { toolGroups, skillCategories } from "@/components/site/stack-data";
import { BrandIcon } from "@/components/site/brand-icon";
import { absoluteUrl, canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/stack")({
  head: () => ({
    meta: [
      { title: "Stack & Skills — Deo Siatah" },
      {
        name: "description",
        content:
          "The full toolkit and technical skills I work with — frontend, backend, databases, AI systems, and infrastructure.",
      },
      { property: "og:title", content: "Stack & Skills — Deo Siatah" },
      {
        property: "og:description",
        content:
          "The full toolkit and technical skills I work with — frontend, backend, databases, AI systems, and infrastructure.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: absoluteUrl("/stack") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [canonicalLink("/stack")],
  }),
  component: StackPage,
});

function IconGlyph({ name }: { name: string }) {
  return (
    <div
      className="flex h-10 w-10 shrink-0 items-center justify-center text-fog"
      title={name}
      aria-label={name}
    >
      <BrandIcon name={name} size={32} />
    </div>
  );
}

function StackPage() {
  return (
    <div className="min-h-screen bg-void text-snow">
      <SiteHeader />
      <main className="pt-[100px] pb-24">
        {/* Section A — Tools */}
        <section className="py-16">
          <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-12">
            <div className="mb-14">
              <p className="text-[9px] uppercase tracking-[0.2em] text-steel">Toolkit</p>
              <h1 className="mt-4 text-[42px] md:text-[64px] font-normal text-snow tracking-[-0.025em] leading-[1]">
                TOOLS
              </h1>
              <p className="mt-6 max-w-[60ch] text-[15px] text-fog tracking-[-0.017em] leading-[1.55]">
                The concrete tools I reach for daily, grouped by where they live in the stack.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              {toolGroups.map((group, i) => (
                <Reveal
                  key={group.label}
                  delay={i * 80}
                  className="card-elevated p-7 flex flex-col gap-6 min-h-[280px]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-steel">
                      {group.label}
                    </span>
                    <span className="text-[9px] text-fog border-hairline rounded-[5.26px] px-1.5 py-0.5">
                      {group.items.length}
                    </span>
                  </div>
                  <ul className="flex flex-col gap-4">
                    {group.items.map((item) => (
                      <li key={item.name} className="flex items-start gap-3">
                        <IconGlyph name={item.name} />
                        <div className="min-w-0">
                          <p className="text-[14px] text-snow/95 tracking-[-0.023em]">
                            {item.name}
                          </p>
                          <p className="mt-0.5 text-[12px] leading-[1.45] text-fog">{item.note}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Section B — Technical Skills */}
        <section className="border-hairline border-x-0 border-b-0 py-24">
          <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-12">
            <div className="mb-14">
              <p className="text-[9px] uppercase tracking-[0.2em] text-steel">Experience</p>
              <h2 className="mt-4 text-[42px] md:text-[52px] font-normal text-snow tracking-[-0.025em] leading-[1]">
                TECHNICAL SKILLS
              </h2>
              <p className="mt-6 max-w-[60ch] text-[15px] text-fog tracking-[-0.017em] leading-[1.55]">
                Broader capability areas — the kinds of problems I can pick up and ship on.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {skillCategories.map((cat, i) => (
                <Reveal
                  key={cat.label}
                  delay={i * 60}
                  className="card-elevated p-7 flex flex-col gap-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-steel">
                      {cat.label}
                    </span>
                    <span className="text-[9px] text-fog border-hairline rounded-[5.26px] px-1.5 py-0.5">
                      {cat.items.length}
                    </span>
                  </div>
                  <ul className="flex flex-wrap gap-1.5">
                    {cat.items.map((s) => (
                      <li
                        key={s}
                        className="text-[12px] text-snow/90 border-hairline rounded-[8px] px-2.5 py-1 bg-white/[0.03]"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
