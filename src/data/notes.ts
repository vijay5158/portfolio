/**
 * Topics queued for the Engineering Notes section.
 * These are NOT published articles: the UI labels them "Planned" and never links them.
 * When an article ships, add `src/content/notes/<slug>.mdx` with `status: "published"`
 * and remove its entry here.
 */
export type PlannedNote = {
  title: string;
  angle: string;
  tags: string[];
};

export const plannedNotes: PlannedNote[] = [
  {
    title: "Building production multi-agent systems with LangGraph",
    angle: "Supervisor–worker graphs, state, and what breaks once real client email hits them.",
    tags: ["LangGraph", "Agents"],
  },
  {
    title: "Why we replaced the Gmail API with AWS SES and S3",
    angle: "Owning email ingestion end to end instead of fighting rate limits.",
    tags: ["AWS", "Ingestion"],
  },
  {
    title: "Building a GraphRAG search engine",
    angle: "Entity and fact extraction, verification, and multi-hop traversal on PostgreSQL.",
    tags: ["GraphRAG", "PostgreSQL"],
  },
  {
    title: "Evaluating retrieval separately from generation",
    angle: "Why grading only final answers hides where a RAG system actually fails.",
    tags: ["Evaluation", "RAG"],
  },
  {
    title: "Improving GraphRAG retrieval latency",
    angle: "Taking median retrieval from 313 ms to 65 ms.",
    tags: ["Performance", "Retrieval"],
  },
  {
    title: "Reducing LLM token consumption through context compression",
    angle: "Keeping long conversations useful while spending 30% fewer tokens.",
    tags: ["Context engineering"],
  },
  {
    title: "Designing reliable tool-calling agents",
    angle: "Narrow tools, typed inputs, and idempotent side effects.",
    tags: ["Agents", "Reliability"],
  },
];
