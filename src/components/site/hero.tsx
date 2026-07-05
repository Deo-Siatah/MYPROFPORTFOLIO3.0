import { ArrowUpRight, Sparkles } from "lucide-react";
import { Typewriter } from "./typewriter";
import { Reveal } from "./reveal";

export function Hero() {
  return (
    <section className="relative pt-[120px] pb-24">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-10 items-start">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border-hairline bg-white/[0.03] px-3 py-1 text-[12px] text-fog">
              <span className="h-1.5 w-1.5 rounded-full bg-mint animate-pulse" />
              Available for new work
            </div>
            <h1 className="mt-8 font-normal text-snow leading-[0.94] tracking-[-0.028em] text-[52px] md:text-[64px]">
              <span className="block min-h-[98px] md:min-h-[60px]">
                <Typewriter words={["BACKEND DEVELOPER", "AGENTIC ENGINEER"]} />
              </span>
            </h1>
          </div>
          <div className="flex flex-col gap-8">
            <p className="text-[16px] md:text-[18px] leading-[1.5] text-fog tracking-[-0.011em]">
              Hello! am Siatah Deogracious. A passionate software developer and tier-one SOC Analyst,dedicated in
              building future-proof and secure solutions.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="mailto:deosiatah0@gmail.com"
                className="inline-flex items-center gap-2 rounded-[10px] bg-bone px-5 py-2.5 text-[14px] text-ink shadow-[0_1px_4px_rgba(0,0,0,0.1)] hover:bg-snow transition-colors"
              >
                Hire Me
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="mailto:deosiatah0@gmail.com"
                className="text-[14px] text-snow/92 hover:text-snow transition-colors"
              >
                deosiatah0@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-3 gap-3 md:gap-6">
          {[
            { value: "2+", label: "Years of Experience" },
            { value: "7+", label: "Projects Completed" },
            { value: "5+", label: "Certifications Achieved" },
          ].map((stat, i) => (
            <Reveal key={stat.label} delay={i * 80} className="card-elevated flex flex-col gap-2 p-7">
              <div className="flex items-center justify-between">
                <span className="text-[42px] md:text-[52px] font-normal text-snow tracking-[-0.025em] leading-[1]">
                  {stat.value}
                </span>
                <Sparkles className="h-4 w-4 text-signal-blue" />
              </div>
              <span className="text-[13px] text-fog tracking-[-0.026em]">{stat.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
