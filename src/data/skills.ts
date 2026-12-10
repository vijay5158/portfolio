export type SkillGroup = {
  name: string;
  note: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    name: "Applied AI",
    note: "Agents, retrieval and evaluation",
    items: [
      "LangGraph",
      "LangChain",
      "Multi-Agent Systems",
      "RAG",
      "GraphRAG",
      "Tool Calling",
      "Prompt Engineering",
      "Context Engineering",
      "LLM Evaluation",
      "LLM-as-a-Judge",
    ],
  },
  {
    name: "LLM platforms",
    note: "Providers in production",
    items: ["OpenAI", "Anthropic Claude", "Google Gemini", "Vertex AI", "AWS Bedrock"],
  },
  {
    name: "Backend",
    note: "APIs and services",
    items: ["FastAPI", "Django", "Django REST Framework", "Flask", "REST APIs", "GraphQL", "WebSockets", "Celery"],
  },
  {
    name: "Data & retrieval",
    note: "Storage and search",
    items: [
      "PostgreSQL",
      "pgvector",
      "Redis",
      "MySQL",
      "OpenSearch",
      "FAISS",
      "BM25",
      "Semantic Search",
      "Hybrid Retrieval",
      "LLM Reranking",
    ],
  },
  {
    name: "System design",
    note: "Architecture patterns",
    items: [
      "Microservices",
      "Distributed Systems",
      "Event-Driven Architecture",
      "Multi-Tenancy",
      "RBAC",
      "Asynchronous Processing",
    ],
  },
  {
    name: "Infrastructure",
    note: "Cloud and delivery",
    items: ["AWS EC2", "S3", "SES", "Lambda", "Docker", "Kubernetes", "CI/CD", "Git"],
  },
  {
    name: "Languages",
    note: "Daily drivers",
    items: ["Python", "TypeScript", "JavaScript", "SQL"],
  },
  {
    name: "Frontend",
    note: "When the product needs it",
    items: ["React", "Next.js", "Redux"],
  },
  {
    name: "AI-assisted engineering",
    note: "How I build",
    items: ["Claude Code", "AI-assisted engineering workflows"],
  },
];
