import { useState } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { skillsQuery } from "@/lib/queries";

const palette = ["#3b82f6", "#60a5fa", "#93c5fd", "#4ade80", "#f87171", "#ea580c", "#a78bfa", "#22c55e"];

export function SkillsChart() {
  const { data: skills } = useSuspenseQuery(skillsQuery);
  const [hovered, setHovered] = useState<number | null>(null);

  const data = skills.map((s, i) => ({
    name: s.name,
    value: Math.max(s.percentage, 1),
    year: s.year_acquired,
    color: palette[i % palette.length],
  }));

  const active = hovered !== null ? data[hovered] : null;

  return (
    <section id="experience" className="border-hairline border-x-0 border-b-0 py-24">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-10 items-center">
          <div>
            <p className="text-[9px] uppercase tracking-[0.2em] text-steel">Experience</p>
            <h2 className="mt-4 text-[42px] md:text-[52px] font-normal text-snow tracking-[-0.025em] leading-[1]">
              Technical Skills
            </h2>
            <p className="mt-6 text-[14px] text-fog tracking-[-0.023em]">
              Hover over the chart to see acquisition years
            </p>

            <ul className="mt-10 flex flex-col divide-y divide-white/[0.05] border-hairline rounded-[12px] overflow-hidden">
              {data.map((d, i) => (
                <li
                  key={d.name}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  className={`flex items-center justify-between px-4 py-2.5 text-[13px] cursor-default transition-colors ${
                    hovered === i ? "bg-white/[0.04]" : "bg-transparent"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: d.color }}
                    />
                    <span className="text-snow/92 tracking-[-0.026em]">{d.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-fog">{d.year ?? "—"}</span>
                    <span className="text-snow font-medium tabular-nums">{skills[i].percentage}%</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative aspect-square max-w-[440px] mx-auto w-full card-elevated p-6">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  cx="50%"
                  cy="50%"
                  innerRadius="55%"
                  outerRadius="88%"
                  paddingAngle={2}
                  stroke="#0b0c0e"
                  strokeWidth={2}
                  onMouseEnter={(_, i) => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                >
                  {data.map((d, i) => (
                    <Cell
                      key={i}
                      fill={d.color}
                      opacity={hovered === null || hovered === i ? 1 : 0.35}
                    />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center">
              {active ? (
                <>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-steel">
                    {active.year ?? "—"}
                  </span>
                  <span className="mt-1 text-[24px] text-snow tracking-[-0.02em]">{active.name}</span>
                  <span className="text-[14px] text-fog">{skills[hovered!].percentage}%</span>
                </>
              ) : (
                <>
                  <span className="text-[42px] font-normal text-snow tracking-[-0.025em] leading-[1]">
                    100%
                  </span>
                  <span className="mt-1 text-[10px] uppercase tracking-[0.2em] text-steel">Skills</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}