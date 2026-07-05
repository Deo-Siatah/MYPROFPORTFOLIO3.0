import { Reveal } from "./reveal";

const groups = [
  {
    label: "FRONTEND",
    items: ["HTML", "CSS", "JavaScript", "Tailwind", "React"],
  },
  {
    label: "BACKEND",
    items: ["Python", "NodeJs", "ExpressJs", "Mongoose"],
  },
  {
    label: "DATABASE",
    items: ["MongoDB", "MySQL"],
  },
  {
    label: "TOOLS",
    items: ["Git", "Github", "Postman"],
  },
];

function IconGlyph({ name }: { name: string }) {
  const letter = name.slice(0, 2).toUpperCase();
  return (
    <div className="flex h-10 w-10 items-center justify-center rounded-[8.77px] border-hairline bg-white/[0.03] text-fog">
      <span className="text-[11px] font-medium tracking-tight">{letter}</span>
    </div>
  );
}

export function TechStack() {
  return (
    <section id="stack" className="border-hairline border-x-0 border-b-0 py-24">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-12">
        <div className="flex items-end justify-between mb-14">
          <div>
            <p className="text-[9px] uppercase tracking-[0.2em] text-steel">Toolkit</p>
            <h2 className="mt-4 text-[42px] md:text-[52px] font-normal text-snow tracking-[-0.025em] leading-[1]">
              MY STACK
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {groups.map((group, i) => (
            <Reveal key={group.label} delay={i * 80} className="card-elevated p-7 flex flex-col gap-6 min-h-[280px]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.2em] text-steel">
                  {group.label}
                </span>
                <span className="text-[9px] text-fog border-hairline rounded-[5.26px] px-1.5 py-0.5">
                  {group.items.length}
                </span>
              </div>
              <ul className="flex flex-col gap-3">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[14px] text-snow/90">
                    <IconGlyph name={item} />
                    <span className="tracking-[-0.023em]">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}