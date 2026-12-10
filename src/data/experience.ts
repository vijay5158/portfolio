export type Role = {
  title: string;
  period: string;
  start: string; // ISO month, used for <time>
  end?: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export type Company = {
  name: string;
  location: string;
  period: string;
  roles: Role[];
};

/** Roles are listed newest first. EZ Works shows the promotion path within one company. */
export const experience: Company[] = [
  {
    name: "EZ Works Pvt. Ltd.",
    location: "Gurugram, India",
    period: "Sep 2023 — Present",
    roles: [
      {
        title: "Senior Backend Engineer",
        period: "Jan 2026 — Present",
        start: "2026-01",
        summary:
          "Architecting the AI operations automation platform: multi-agent workflows that run the client request lifecycle end to end.",
        highlights: [
          "Architected and built an end-to-end AI operations automation platform on Python, FastAPI, LangGraph, Vertex AI, AWS SES and S3.",
          "Built custom email ingestion on SES + S3 instead of the Gmail API to get around its rate limits and other restrictions.",
          "Designed supervisor–worker multi-agent workflows that read client emails, extract requirements, create tasks, assign experts, and handle feedback, follow-ups and client communication.",
          "Cut manual operations workload by 40% and task turnaround time by 35%.",
          "Built stateful agent orchestration with custom tool calling for database queries, file operations and workspace actions.",
          "Built an AI project planning agent (PostgreSQL, pgvector, BM25, semantic search over historical projects) that generates dependency-mapped task plans, improving delivery predictability by 25%.",
          "Built an intent-aware conversational RAG Copilot with conversation context compression, cutting LLM token consumption by 30%.",
        ],
        stack: ["Python", "FastAPI", "LangGraph", "Vertex AI", "AWS SES", "S3", "PostgreSQL", "pgvector"],
      },
      {
        title: "Backend Engineer",
        period: "Jan 2025 — Dec 2025",
        start: "2025-01",
        end: "2025-12",
        summary:
          "Designed and delivered EZ Lab, a multi-tenant, event-driven workspace platform, plus the integration layer between AI services and ERP systems.",
        highlights: [
          "Designed and delivered EZ Lab, a multi-tenant, event-driven microservices platform on FastAPI, PostgreSQL and Kubernetes.",
          "Implemented role-based access control and row-level data isolation between tenants.",
          "Built asynchronous notification services on Redis Pub/Sub and WebSockets.",
          "Built Celery-based scheduling for project tracking, follow-ups and work-in-progress management.",
          "Improved system reliability by 45% and cut notification latency by 60%.",
          "Built event-driven integration infrastructure connecting AI microservices and ERP systems, increasing expert throughput by 30%.",
        ],
        stack: ["FastAPI", "PostgreSQL", "Kubernetes", "Redis", "WebSockets", "Celery"],
      },
      {
        title: "Junior Backend Engineer",
        period: "Sep 2023 — Dec 2024",
        start: "2023-09",
        end: "2024-12",
        summary:
          "Shipped containerized services and the first generation of internal AI tools, including a production RAG pipeline.",
        highlights: [
          "Designed and deployed containerized microservices for EZ Secure Transfer on FastAPI, PostgreSQL and Kubernetes.",
          "Delivered the AI tools Flip.AI, Read.AI, Translate.AI and Consult.AI, improving expert output by 50%.",
          "Built Consult.AI, a production RAG pipeline on OpenSearch with 10,000+ document embeddings, semantic search and AWS Bedrock (Mistral).",
          "Cut market research turnaround time by 45%.",
        ],
        stack: ["FastAPI", "PostgreSQL", "Kubernetes", "OpenSearch", "AWS Bedrock", "Mistral"],
      },
    ],
  },
  {
    name: "Skyhype Communications Pvt. Ltd.",
    location: "Remote",
    period: "Jun 2022 — Dec 2022",
    roles: [
      {
        title: "Full Stack Developer Intern",
        period: "Jun 2022 — Dec 2022",
        start: "2022-06",
        end: "2022-12",
        summary: "Part of a five-person engineering team building a link-in-bio platform.",
        highlights: ["Built a link-in-bio platform with React, Redux, Next.js, Django and AWS as part of a five-person engineering team."],
        stack: ["React", "Redux", "Next.js", "Django", "AWS"],
      },
    ],
  },
];
