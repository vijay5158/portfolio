export const site = {
  url: "https://vijay5158.netlify.app",
  name: "Vijay Jangra",
  title: "Vijay Jangra — Senior Backend Engineer, Applied AI & Agentic Systems",
  description:
    "Senior Backend Engineer building production multi-agent systems, GraphRAG retrieval engines and event-driven distributed backends with Python, FastAPI, LangGraph and PostgreSQL.",
  repo: "https://github.com/vijay5158/portfolio",
} as const;

export const profile = {
  name: "Vijay Jangra",
  initials: "VJ",
  role: "Senior Backend Engineer",
  focus: "Applied AI & Agentic Systems",
  experienceYears: "3+",
  company: "EZ Works",
  email: "jangravijay27@gmail.com",
  links: {
    github: "https://github.com/vijay5158",
    linkedin: "https://www.linkedin.com/in/vijay5158/",
    resume: "https://drive.google.com/file/d/1qmqbLVzaDLr5L4JXmnpkkiW1izieE2PF/view?usp=sharing",
  },
  roles: ["Backend Engineering", "Applied AI", "AI Platform", "Forward Deployed Engineering"],
} as const;

export type Metric = {
  value: string;
  label: string;
  context: string;
  href?: string;
};

/** Headline numbers. Every figure here comes from shipped production work. */
export const impactMetrics: Metric[] = [
  {
    value: "40%",
    label: "less manual operations work",
    context: "Multi-agent ops automation platform",
    href: "/projects/ai-operations-platform/",
  },
  {
    value: "313→65ms",
    label: "median retrieval latency",
    context: "Radar GraphRAG search engine",
    href: "/projects/radar-graphrag/",
  },
  {
    value: "35%",
    label: "faster task turnaround",
    context: "Supervisor–worker agent workflows",
    href: "/projects/ai-operations-platform/",
  },
  {
    value: "30%",
    label: "fewer LLM tokens per conversation",
    context: "Context compression in the ops Copilot",
    href: "/projects/ai-operations-platform/",
  },
  {
    value: "60%",
    label: "lower notification latency",
    context: "Redis Pub/Sub + WebSockets on EZ Lab",
    href: "/projects/ez-lab/",
  },
  {
    value: "10k+",
    label: "documents behind a production RAG",
    context: "Consult.AI on OpenSearch + Bedrock",
    href: "/projects/consult-ai/",
  },
];

export const education = {
  school: "J.C. Bose University of Science and Technology, YMCA",
  location: "Faridabad, India",
  degree: "Bachelor of Technology, Computer Science and Engineering",
  period: "2019 — 2023",
  cgpa: "7.806",
  achievement: "Second place, Technical Project Competition",
} as const;
