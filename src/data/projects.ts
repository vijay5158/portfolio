import type { DiagramId } from "./diagrams";

export type ProjectMetric = { value: string; label: string };
export type Block = { title: string; body: string };
export type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  title: string;
  name: string;
  kicker: string;
  context: string;
  summary: string;
  stack: string[];
  metrics: ProjectMetric[];
  /** Shown under the metrics when they are role-level rather than project-specific. */
  metricsNote?: string;
  problem: string[];
  solution: string[];
  architecture: Block[];
  decisions: Block[];
  outcomes?: string[];
  features?: string[];
  links?: ProjectLink[];
  diagram?: DiagramId;
  diagramCaption?: string;
};

export const projects: Project[] = [
  {
    slug: "ai-operations-platform",
    name: "AI Operations Platform",
    title: "AI Operations Automation Platform",
    kicker: "Flagship case study",
    context: "EZ Works · 2026 · Production",
    summary:
      "A production multi-agent platform that runs the client request lifecycle, from an email landing in the inbox to a planned task, an assigned expert and an updated client.",
    stack: ["Python", "FastAPI", "LangGraph", "Vertex AI", "AWS SES", "Amazon S3", "PostgreSQL", "pgvector", "BM25"],
    metrics: [
      { value: "40%", label: "less manual operations workload" },
      { value: "35%", label: "faster task turnaround" },
      { value: "25%", label: "better delivery predictability" },
      { value: "30%", label: "fewer LLM tokens in Copilot conversations" },
    ],
    problem: [
      "Operations handled every client request by hand. Someone had to read the email thread, work out what was being asked, create tasks, find the right expert, chase feedback and follow-ups, and write back to the client.",
      "The work repeated, but it wasn't simple. Each step needed context from earlier emails, from the workspace and from similar past projects, so plain scripts and templates couldn't automate it.",
    ],
    solution: [
      "A multi-agent platform that owns the whole lifecycle. Email comes in through ingestion we control. An intent router classifies it, and a LangGraph supervisor hands the work to focused worker agents.",
      "Agents act through custom tools (database queries, file operations and workspace actions), and their state persists across the life of a thread. The project planning agent and the conversational Copilot are parts of this platform, not separate products.",
    ],
    architecture: [
      {
        title: "Owned email ingestion",
        body: "AWS SES receives inbound mail, Amazon S3 stores it, and Python/FastAPI services process it. We built this custom ingestion instead of relying on Gmail API integrations, because of their rate limits and other restrictions.",
      },
      {
        title: "Thread context and idempotency",
        body: "Email thread context management keeps each message tied to its conversation. Duplicate prevention and idempotent processing mean duplicate emails don't create duplicate tasks.",
      },
      {
        title: "Intent-aware routing",
        body: "Intent-aware routing classifies each email's intent and routes it, so downstream agents stay small and focused.",
      },
      {
        title: "Supervisor–worker orchestration",
        body: "A LangGraph supervisor delegates to worker agents for requirement extraction, task creation, expert assignment, feedback and follow-ups, and client communication.",
      },
      {
        title: "Custom tool calling",
        body: "Stateful agents act through purpose-built tools for database queries, file operations and workspace actions on PostgreSQL and internal workspace APIs.",
      },
      {
        title: "Project planning agent",
        body: "Retrieves historical projects with PostgreSQL, pgvector, BM25 and semantic search, and generates dependency-mapped task plans. It improved delivery predictability by 25%.",
      },
      {
        title: "Conversational Copilot",
        body: "An intent-aware conversational RAG Copilot. Conversation context compression cut LLM token consumption by 30%.",
      },
    ],
    decisions: [
      {
        title: "Own the inbox instead of integrating with it",
        body: "Gmail API integrations came with rate limits and other restrictions. Building custom ingestion on SES and S3 instead meant the email pipeline was ours to design and operate.",
      },
      {
        title: "Supervisor–worker over one large agent",
        body: "Each worker has one job and only the tools that job needs. The supervisor keeps control flow explicit, so a bad step can be traced to a specific agent instead of a single huge prompt.",
      },
      {
        title: "Idempotency as a requirement, not a fix",
        body: "Email arrives more than once by nature: resends, forwards, replies-all. Duplicate prevention at ingestion means everything downstream can assume one message produces one unit of work.",
      },
      {
        title: "Retrieve before you plan",
        body: "The planning agent doesn't invent plans from scratch. It retrieves comparable historical projects first, then generates a dependency-mapped plan. The planning agent improved delivery predictability by 25%.",
      },
      {
        title: "Compress context instead of growing it",
        body: "Conversation context is compressed rather than replayed in full, which cut LLM token consumption by 30%.",
      },
    ],
    diagram: "ops",
    diagramCaption:
      "Simplified architecture. Click any component for details, or trace one client request end to end.",
  },
  {
    slug: "radar-graphrag",
    name: "Radar GraphRAG",
    title: "Radar: GraphRAG Search Engine",
    kicker: "Retrieval & evaluation",
    context: "Multi-tenant search over social & news content",
    summary:
      "A multi-tenant GraphRAG engine over social media and news content. It builds a knowledge graph that LLMs extract and then verify, retrieves with hybrid search, multi-hop traversal and LLM reranking, and is measured by its own evaluation pipeline.",
    stack: ["Python", "PostgreSQL", "pgvector", "Vertex AI", "Gemini", "GraphRAG", "Hybrid retrieval", "LLM reranking"],
    metrics: [
      { value: "313→65ms", label: "median retrieval latency" },
      { value: "7.1→3.3%", label: "unsupported answer sentences" },
      { value: "~45%", label: "lower indexing cost" },
      { value: "~$0.003", label: "per query" },
    ],
    problem: [
      "Questions about social and news content are often not \"find the passage that looks like this.\" Many are about relationships (who is connected to what, which events involve which organizations) or about numbers (how many, how often).",
      "A vector-only RAG pipeline retrieves chunks that look similar to the question. It has no notion of entities or the links between them, and it answers counting questions by guessing from text.",
    ],
    solution: [
      "Content is indexed into a knowledge graph, not only a vector store. An LLM extracts entities and facts, a second LLM pass verifies them, and retrieval runs on PostgreSQL and pgvector with full-text and keyword search alongside.",
      "At query time, numerical questions are routed to typed SQL. Other questions combine hybrid retrieval, multi-hop graph traversal and LLM reranking before an answer is generated.",
    ],
    architecture: [
      {
        title: "Entity and fact extraction",
        body: "LLM-based extraction turns content into entities and facts that make up the knowledge graph.",
      },
      {
        title: "Fact verification",
        body: "A separate LLM pass checks extracted facts before they enter the graph, because every later query trusts those edges.",
      },
      {
        title: "Per-chunk indexing cache",
        body: "Indexing results are cached per chunk, so content that was already processed isn't extracted again.",
      },
      {
        title: "Hybrid retrieval",
        body: "Vector similarity search (pgvector) combined with full-text and keyword search.",
      },
      {
        title: "Multi-hop traversal",
        body: "Traversal follows relationships across documents to collect evidence that no single chunk contains.",
      },
      {
        title: "LLM reranking",
        body: "Candidate evidence is reranked by an LLM before generation, so the answer is built from the most relevant facts only.",
      },
      {
        title: "Typed SQL routing",
        body: "Numerical questions skip generation-from-text entirely and are answered by typed SQL queries.",
      },
      {
        title: "Evaluation pipeline",
        body: "A custom LLM-as-a-judge evaluation pipeline, run on a 100-question dataset, scores retrieval separately from generation.",
      },
    ],
    decisions: [
      {
        title: "Move beyond vector-only RAG",
        body: "Similarity search answers \"what text resembles this question?\", not \"what is connected to this entity?\". Relationship questions need entities and edges, so the graph is a first-class index, and vector and keyword search become ways in rather than the whole retrieval strategy.",
      },
      {
        title: "Don't let an LLM count",
        body: "Numerical questions have exact answers. Routing them to typed SQL returns the number the data holds instead of one a model estimates from retrieved passages.",
      },
      {
        title: "Evaluate retrieval separately from generation",
        body: "If you only grade final answers, a bad answer could come from missing evidence or from the model misusing good evidence, and you can't tell which. Scoring the two stages separately shows where a regression lives, so latency and cost can be optimized while answer quality stays measured.",
      },
      {
        title: "Verify before you index",
        body: "An extraction mistake becomes a graph edge that every future query can traverse. A verification pass at index time costs once; a wrong edge costs every query that touches it.",
      },
    ],
    outcomes: [
      "Median retrieval latency down from 313 ms to 65 ms.",
      "Unsupported answer sentences down from 7.1% to 3.3%.",
      "Approximately 45% lower indexing costs.",
      "Approximately $0.003 per query.",
      "Evaluated on a 100-question dataset with LLM-as-a-judge.",
    ],
    diagram: "radar",
    diagramCaption: "Indexing and query paths. Click a component, or step through how a question is answered.",
  },
  {
    slug: "ez-lab",
    name: "EZ Lab",
    title: "EZ Lab: Multi-tenant Workspace Platform",
    kicker: "Distributed systems",
    context: "EZ Works · 2025 · Production",
    summary:
      "A multi-tenant, event-driven workspace platform: FastAPI microservices on Kubernetes, PostgreSQL with row-level tenant isolation, real-time notifications over Redis Pub/Sub and WebSockets, and Celery-driven scheduling.",
    stack: ["FastAPI", "PostgreSQL", "Redis Pub/Sub", "WebSockets", "Celery", "Kubernetes"],
    metrics: [
      { value: "45%", label: "improvement in system reliability" },
      { value: "60%", label: "lower notification latency" },
      { value: "30%", label: "higher expert throughput" },
    ],
    metricsNote: "Results from my 2025 Backend Engineer role, which included EZ Lab and its integrations.",
    problem: [
      "Teams needed one workspace for projects, tracking and collaboration. Many organizations had to share the same infrastructure without seeing each other's data, and status changes had to reach people as they happened.",
      "The workspace also had to work with the systems around it: AI microservices doing the work, and ERP systems tracking it.",
    ],
    solution: [
      "EZ Lab is a set of FastAPI microservices on Kubernetes with PostgreSQL as the system of record. Role-based access control and row-level data isolation keep tenants apart.",
      "Asynchronous notification services run on Redis Pub/Sub and WebSockets, Celery-based scheduling handles project tracking, follow-ups and work-in-progress management, and event-driven integration infrastructure connects AI microservices and ERP systems.",
    ],
    architecture: [
      {
        title: "Microservices on Kubernetes",
        body: "FastAPI microservices deployed on Kubernetes.",
      },
      {
        title: "RBAC and row-level isolation",
        body: "Role-based access control decides what a user can do, and row-level data isolation decides which tenant's data a query can touch.",
      },
      {
        title: "Asynchronous notifications",
        body: "Notification services built on Redis Pub/Sub and WebSockets.",
      },
      {
        title: "Scheduled work",
        body: "Celery-based scheduling drives project tracking, follow-ups and work-in-progress management.",
      },
      {
        title: "Event-driven integrations",
        body: "Event-driven integration infrastructure connecting AI microservices and ERP systems. It increased expert throughput by 30%.",
      },
    ],
    decisions: [
      {
        title: "Enforce tenancy at the data layer",
        body: "RBAC plus row-level data isolation means tenant boundaries hold in the data layer itself, not just in the UI or one service's code path.",
      },
      {
        title: "Asynchronous, event-driven notifications",
        body: "Notifications run as asynchronous services on Redis Pub/Sub and WebSockets, decoupled from the services that produce changes.",
      },
      {
        title: "Integrate through events",
        body: "AI microservices and ERP systems are connected through events, so neither side has to call the other directly.",
      },
    ],
    diagram: "ezlab",
    diagramCaption: "Service topology. Click a component for its role.",
  },
  {
    slug: "consult-ai",
    name: "Consult.AI",
    title: "Consult.AI: Production RAG for Market Research",
    kicker: "Production RAG",
    context: "EZ Works · 2023–2024 · Production",
    summary:
      "A production RAG application for market research: semantic search over 10,000+ document embeddings in OpenSearch, with answers generated by Mistral on AWS Bedrock.",
    stack: ["OpenSearch", "AWS Bedrock", "Mistral", "Semantic search", "RAG"],
    metrics: [
      { value: "45%", label: "faster market research turnaround" },
      { value: "10k+", label: "document embeddings in production" },
      { value: "50%", label: "higher expert output across the AI tools suite" },
    ],
    problem: [
      "Market research questions had to be answered from a large body of documents, and turnaround time was the bottleneck.",
    ],
    solution: [
      "Consult.AI stores 10,000+ document embeddings in OpenSearch. A question is answered by semantic search over that index, and the retrieved context goes to Mistral on AWS Bedrock to generate the answer. It cut market research turnaround time by 45%.",
      "It shipped alongside the AI tools Flip.AI, Read.AI and Translate.AI, which together improved expert output by 50%.",
    ],
    architecture: [
      { title: "Embeddings in OpenSearch", body: "10,000+ document embeddings in an OpenSearch vector index." },
      { title: "Semantic search", body: "Questions are matched against the vector index by meaning, not keywords alone." },
      { title: "Generation on Bedrock", body: "Retrieved context is passed to Mistral via AWS Bedrock to produce the answer." },
    ],
    decisions: [
      {
        title: "Ground answers in retrieved documents",
        body: "Answers are generated from documents retrieved by semantic search, so they stay tied to the research material.",
      },
      {
        title: "Managed model access",
        body: "AWS Bedrock provides Mistral as a managed model, so no model hosting had to be run in-house.",
      },
    ],
    diagram: "consult",
    diagramCaption: "Indexing and query paths.",
  },
  {
    slug: "paathshaala",
    name: "PAATHSHAALA",
    title: "PAATHSHAALA: Real-time E-learning Platform",
    kicker: "Real-time systems",
    context: "Personal project · 2021",
    summary:
      "A real-time e-learning platform with in-browser video classes, assessments and attendance management, including face-recognition attendance.",
    stack: ["React", "Redux", "Django REST Framework", "WebRTC", "WebSockets", "Redis", "MySQL", "Docker"],
    metrics: [],
    problem: [
      "Online classes needed more than a video call: assessments, attendance and day-to-day class workflows in one place, working in real time.",
    ],
    solution: [
      "A React + Redux client on a Django REST Framework backend with MySQL. Video conferencing uses WebRTC, real-time features use WebSockets and Redis, and services run in Docker.",
    ],
    architecture: [
      { title: "Video conferencing", body: "Video classes over WebRTC." },
      { title: "Real-time classroom", body: "Real-time features over WebSockets and Redis." },
      { title: "Assessments", body: "Student assessments built into the class workflow." },
      { title: "Attendance", body: "Attendance management, including face-recognition attendance." },
    ],
    decisions: [],
    features: [
      "Video conferencing",
      "Student assessments",
      "Attendance management",
      "Face-recognition attendance",
      "Interactive learning workflows",
    ],
    links: [
      { label: "Source on GitHub", href: "https://github.com/vijay5158/paathshaala" },
      {
        label: "Face-recognition attendance",
        href: "https://github.com/vijay5158/Face_Recognition_Based_Attendance_System",
      },
    ],
    diagram: "paathshaala",
    diagramCaption: "Application architecture.",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
