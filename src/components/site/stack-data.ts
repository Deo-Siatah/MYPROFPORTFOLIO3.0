export type ToolGroup = {
  label: string;
  items: { name: string; note: string }[];
};

export const toolGroups: ToolGroup[] = [
  {
    label: "FRONTEND",
    items: [
      { name: "HTML", note: "Semantic markup as the base of every interface." },
      { name: "CSS", note: "Design tokens, layout systems, and motion." },
      { name: "JavaScript", note: "Interactive behavior across client and server." },
      { name: "Tailwind", note: "Utility-first styling for fast, consistent UIs." },
      { name: "React", note: "Component-driven app architecture and state." },
    ],
  },
  {
    label: "BACKEND",
    items: [
      { name: "Python", note: "Scripting, automation, and AI/agent workflows." },
      { name: "NodeJs", note: "Server runtime for APIs and real-time services." },
      { name: "ExpressJs", note: "HTTP routing and middleware for Node APIs." },
      { name: "Mongoose", note: "Modeling and validation for MongoDB." },
    ],
  },
  {
    label: "DATABASE",
    items: [
      { name: "MongoDB", note: "Document store for flexible, evolving schemas." },
      { name: "MySQL", note: "Relational store for transactional data." },
    ],
  },
  {
    label: "TOOLS",
    items: [
      { name: "Git", note: "Version control for every change I ship." },
      { name: "Github", note: "Collaboration, reviews, and CI." },
      { name: "Postman", note: "API design, testing, and debugging." },
    ],
  },
];

export type SkillCategory = {
  label: string;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    label: "Backend & APIs",
    items: ["Node.js", "Express", "REST API design", "Authentication & sessions", "Webhooks"],
  },
  {
    label: "Databases",
    items: ["MongoDB / Mongoose", "MySQL", "Postgres (Supabase)", "Row-level security", "Schema modeling"],
  },
  {
    label: "AI / Agentic Systems",
    items: ["LLM prompt engineering", "Retrieval-augmented generation", "Agent tool-use", "Voice & translation pipelines"],
  },
  {
    label: "DevOps & Infrastructure",
    items: ["Git / GitHub workflows", "Serverless & edge runtimes", "CI/CD basics", "Environment & secret management"],
  },
  {
    label: "Frontend Engineering",
    items: ["React", "TanStack Router / Query", "Tailwind CSS", "Accessibility fundamentals", "Responsive layout"],
  },
  {
    label: "Security & Analysis",
    items: ["SOC analyst fundamentals", "Log triage", "Threat detection concepts", "Secure coding practices"],
  },
];