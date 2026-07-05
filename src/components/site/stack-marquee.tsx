import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { toolGroups } from "./stack-data";
import { BrandIcon } from "./brand-icon";

const allTools = toolGroups.flatMap((g) => g.items);

function IconBadge({ name }: { name: string }) {
  return (
    <span
      title={name}
      aria-label={name}
      className="group/icon relative flex h-10 w-10 shrink-0 items-center justify-center text-fog transition-colors hover:text-snow"
    >
      <BrandIcon name={name} size={32} />
      <span className="pointer-events-none absolute -top-8 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-[6px] border-hairline bg-graphite px-2 py-0.5 text-[10px] uppercase tracking-[0.18em] text-fog opacity-0 shadow-lg transition-opacity group-hover/icon:opacity-100">
        {name}
      </span>
    </span>
  );
}

export function StackMarquee() {
  return (
    <section id="stack" className="border-hairline border-x-0 border-b-0 py-24 overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-12">
        <div className="flex items-end justify-between mb-14">
          <div>
            <p className="text-[9px] uppercase tracking-[0.2em] text-steel">Toolkit</p>
            <h2 className="mt-4 text-[42px] md:text-[52px] font-normal text-snow tracking-[-0.025em] leading-[1]">
              MY STACK
            </h2>
          </div>
          <Link
            to="/stack"
            className="inline-flex items-center gap-2 rounded-[10px] border-hairline bg-white/[0.03] px-4 py-2 text-[12px] text-snow/90 hover:bg-white/[0.06] transition-colors"
          >
            See full stack
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      <div
        className="marquee-mask group relative"
        aria-label="Tools and technologies"
      >
        <div className="marquee-track flex w-max gap-6 py-4 group-hover:[animation-play-state:paused]">
          {[...allTools, ...allTools].map((t, i) => (
            <Link key={`${t.name}-${i}`} to="/stack" className="focus:outline-none">
              <IconBadge name={t.name} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}