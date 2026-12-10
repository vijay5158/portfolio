/**
 * Data-driven architecture diagrams.
 * Coordinates live in each diagram's viewBox; node x/y is the node centre.
 * Diagrams are deliberately simplified: no proprietary code, client data or internal APIs.
 */

export type NodeKind = "source" | "external" | "service" | "agent" | "store" | "bus";

export type DiagramNode = {
  id: string;
  label: string;
  sub?: string;
  x: number;
  y: number;
  w: number;
  h?: number;
  kind: NodeKind;
  what: string;
  why?: string;
};

export type DiagramEdge = {
  id: string;
  from: string;
  to: string;
  /** Optional hand-routed SVG path (viewBox coordinates). */
  d?: string;
  dashed?: boolean;
};

export type DiagramStep = {
  title: string;
  body: string;
  nodes: string[];
  edges: string[];
};

export type Diagram = {
  id: string;
  title: string;
  width: number;
  height: number;
  lanes?: { label: string; y: number }[];
  frames?: { label: string; x: number; y: number; w: number; h: number }[];
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  steps?: DiagramStep[];
  stepsLabel?: string;
};

const ops: Diagram = {
  id: "ops",
  title: "AI operations automation platform",
  width: 1000,
  height: 610,
  lanes: [
    { label: "01 · Ingress", y: 38 },
    { label: "02 · Orchestration", y: 172 },
    { label: "03 · Agents", y: 302 },
    { label: "04 · Tools", y: 418 },
    { label: "05 · Data", y: 516 },
  ],
  nodes: [
    { id: "email", label: "Client email", sub: "Inbound requests", x: 95, y: 80, w: 130, kind: "source", what: "Client requests arrive as ordinary email threads: new work, clarifications, feedback." },
    { id: "ses", label: "AWS SES", sub: "Inbound mail", x: 265, y: 80, w: 130, kind: "external", what: "Inbound mail is received by AWS SES on a domain we control.", why: "Replaced Gmail API integrations, which ran into rate limits and other restrictions. Owning ingestion puts throughput and retries in our hands." },
    { id: "s3", label: "Amazon S3", sub: "Raw message store", x: 435, y: 80, w: 130, kind: "store", what: "Every raw message is written to S3 before processing.", why: "Receiving mail and processing it are decoupled: a failed run can be retried from the stored message." },
    { id: "ingest", label: "Ingestion", sub: "FastAPI · thread · dedupe", x: 630, y: 80, w: 190, kind: "service", what: "Parses each message, attaches it to its email thread, and enforces idempotent processing.", why: "Email is re-sent, forwarded and replied-to. Duplicate prevention keeps one request from becoming three tasks." },
    { id: "router", label: "Intent router", sub: "Classify & route", x: 870, y: 80, w: 150, kind: "service", what: "Classifies what an email is (a new request, feedback or a follow-up) and routes it.", why: "Routing first keeps each downstream agent small and focused." },
    { id: "copilot", label: "Ops Copilot", sub: "Intent-aware RAG", x: 110, y: 215, w: 160, kind: "agent", what: "A conversational RAG assistant for the operations team, aware of what the user is trying to do.", why: "Conversation context compression cut LLM token consumption by 30%." },
    { id: "state", label: "Agent state", sub: "Thread + workflow", x: 330, y: 215, w: 160, kind: "store", what: "Stateful orchestration: thread history and workflow state persist across steps and across emails.", why: "A follow-up days later has to continue the same workflow, not start a new one." },
    { id: "supervisor", label: "Supervisor agent", sub: "LangGraph orchestration", x: 600, y: 215, w: 220, kind: "agent", what: "A LangGraph supervisor that delegates to specialized worker agents and decides what happens next.", why: "Supervisor–worker keeps control flow explicit and inspectable; each worker has a narrow job and narrow tools." },
    { id: "requirements", label: "Requirements", sub: "Extraction", x: 290, y: 345, w: 130, kind: "agent", what: "Extracts structured requirements from free-form client email." },
    { id: "planning", label: "Task planning", sub: "Dependency-mapped", x: 445, y: 345, w: 130, kind: "agent", what: "The project planning agent retrieves similar historical projects and generates dependency-mapped task plans.", why: "Grounding plans in past projects improved delivery predictability by 25%." },
    { id: "assign", label: "Assignment", sub: "Expert matching", x: 600, y: 345, w: 130, kind: "agent", what: "Assigns each task to an expert through workspace actions." },
    { id: "followups", label: "Feedback loop", sub: "Follow-ups", x: 755, y: 345, w: 130, kind: "agent", what: "Manages feedback and follow-ups so requests don't stall." },
    { id: "comms", label: "Client comms", sub: "Updates & replies", x: 910, y: 345, w: 130, kind: "agent", what: "Handles client communication across the request lifecycle." },
    { id: "tools", label: "Tool-calling layer", sub: "Database queries · file operations · workspace actions", x: 600, y: 452, w: 750, h: 40, kind: "bus", what: "Custom tools are the only way agents act on the world: database queries, file operations and workspace actions.", why: "Side effects stay explicit and auditable, and each agent gets only the tools its job needs." },
    { id: "pg", label: "PostgreSQL", sub: "pgvector · BM25", x: 115, y: 560, w: 170, kind: "store", what: "Platform data, plus pgvector and BM25 indexes for semantic and keyword retrieval over historical projects." },
    { id: "workspace", label: "Workspace APIs", sub: "Tasks · experts", x: 600, y: 560, w: 170, kind: "external", what: "Internal workspace APIs where tasks, assignments and projects live." },
    { id: "outbound", label: "SES outbound", sub: "Client replies", x: 910, y: 560, w: 130, kind: "external", what: "Client communication goes back out over SES." },
  ],
  edges: [
    { id: "email-ses", from: "email", to: "ses" },
    { id: "ses-s3", from: "ses", to: "s3" },
    { id: "s3-ingest", from: "s3", to: "ingest" },
    { id: "ingest-router", from: "ingest", to: "router" },
    { id: "router-supervisor", from: "router", to: "supervisor", d: "M870 105 C870 170 790 215 710 215" },
    { id: "state-supervisor", from: "state", to: "supervisor" },
    { id: "supervisor-requirements", from: "supervisor", to: "requirements", d: "M560 240 C560 280 290 280 290 320" },
    { id: "supervisor-planning", from: "supervisor", to: "planning", d: "M580 240 C580 285 445 280 445 320" },
    { id: "supervisor-assign", from: "supervisor", to: "assign" },
    { id: "supervisor-followups", from: "supervisor", to: "followups", d: "M620 240 C620 285 755 280 755 320" },
    { id: "supervisor-comms", from: "supervisor", to: "comms", d: "M640 240 C640 280 910 280 910 320" },
    { id: "requirements-tools", from: "requirements", to: "tools", d: "M290 370 L290 432" },
    { id: "planning-tools", from: "planning", to: "tools", d: "M445 370 L445 432" },
    { id: "assign-tools", from: "assign", to: "tools", d: "M600 370 L600 432" },
    { id: "followups-tools", from: "followups", to: "tools", d: "M755 370 L755 432" },
    { id: "comms-tools", from: "comms", to: "tools", d: "M910 370 L910 432" },
    { id: "tools-pg", from: "tools", to: "pg", d: "M300 472 C300 530 260 560 200 560" },
    { id: "tools-workspace", from: "tools", to: "workspace", d: "M600 472 L600 535" },
    { id: "tools-outbound", from: "tools", to: "outbound", d: "M910 472 L910 535" },
    { id: "copilot-pg", from: "copilot", to: "pg", d: "M115 240 L115 535", dashed: true },
  ],
  stepsLabel: "Trace a client request",
  steps: [
    { title: "A client email arrives", body: "A client writes to the operations inbox. AWS SES receives it on a domain we control: no mailbox polling, no Gmail API quotas.", nodes: ["email", "ses"], edges: ["email-ses"] },
    { title: "Stored raw in S3", body: "The raw message is written to S3 first, so it is durable and can be reprocessed if a later step fails.", nodes: ["ses", "s3"], edges: ["ses-s3"] },
    { title: "Parsed, threaded, de-duplicated", body: "The FastAPI ingestion service parses the message, attaches it to its thread, and skips anything already processed. Redelivery never creates duplicate work.", nodes: ["s3", "ingest"], edges: ["s3-ingest"] },
    { title: "Routed by intent", body: "The intent router decides what this email is (a new request, feedback or a follow-up) and routes it.", nodes: ["ingest", "router"], edges: ["ingest-router"] },
    { title: "Supervisor takes over", body: "The LangGraph supervisor loads the thread and workflow state, then decides which worker agents run.", nodes: ["router", "supervisor", "state"], edges: ["router-supervisor", "state-supervisor"] },
    { title: "Requirements extracted", body: "A worker agent turns the free-form email into structured requirements.", nodes: ["supervisor", "requirements", "tools", "pg"], edges: ["supervisor-requirements", "requirements-tools", "tools-pg"] },
    { title: "Task planned and created", body: "The planning agent retrieves similar historical projects with pgvector + BM25, builds a dependency-mapped plan, and creates tasks through workspace tools.", nodes: ["supervisor", "planning", "tools", "pg", "workspace"], edges: ["supervisor-planning", "planning-tools", "tools-pg", "tools-workspace"] },
    { title: "Expert assigned", body: "The assignment agent picks an expert and assigns the work through a workspace action.", nodes: ["supervisor", "assign", "tools", "workspace"], edges: ["supervisor-assign", "assign-tools", "tools-workspace"] },
    { title: "Feedback and follow-ups", body: "As work progresses, the feedback agent handles review cycles and follow-ups, picking up the same thread state each time.", nodes: ["supervisor", "followups", "tools", "workspace", "state"], edges: ["supervisor-followups", "followups-tools", "tools-workspace", "state-supervisor"] },
    { title: "Client kept in the loop", body: "The communication agent drafts the client update and it goes out over SES, closing the loop without manual effort.", nodes: ["supervisor", "comms", "tools", "outbound"], edges: ["supervisor-comms", "comms-tools", "tools-outbound"] },
  ],
};

const radar: Diagram = {
  id: "radar",
  title: "Radar GraphRAG pipeline",
  width: 1000,
  height: 430,
  lanes: [
    { label: "Indexing", y: 40 },
    { label: "Query", y: 218 },
  ],
  nodes: [
    { id: "src", label: "Content", sub: "Social & news", x: 95, y: 90, w: 130, kind: "source", what: "Social media posts and news articles, per tenant." },
    { id: "cache", label: "Chunk cache", sub: "Per-chunk", x: 265, y: 90, w: 140, kind: "store", what: "Indexing results are cached per chunk, so already-processed content isn't extracted again." },
    { id: "extract", label: "Extraction", sub: "LLM · entities & facts", x: 445, y: 90, w: 160, kind: "agent", what: "Gemini on Vertex AI extracts typed entities and facts from each chunk." },
    { id: "verify", label: "Verification", sub: "LLM · fact check", x: 630, y: 90, w: 150, kind: "agent", what: "A second LLM pass verifies extracted facts before they enter the graph.", why: "A wrong edge is trusted by every later query that traverses it." },
    { id: "store", label: "PostgreSQL", sub: "Graph · pgvector · full-text", x: 860, y: 90, w: 210, kind: "store", what: "One database holds the knowledge graph, pgvector embeddings and full-text indexes." },
    { id: "q", label: "Question", sub: "Natural language", x: 85, y: 270, w: 120, kind: "source", what: "A user's natural-language question." },
    { id: "route", label: "Query router", sub: "Graph or SQL", x: 245, y: 270, w: 130, kind: "service", what: "Decides whether a question is relational (graph path) or numerical (typed SQL).", why: "Numbers should come from data, not from a model estimating them from text." },
    { id: "hybrid", label: "Hybrid seed", sub: "Vector + keyword", x: 410, y: 270, w: 140, kind: "service", what: "pgvector similarity and full-text search together find entry points into the graph." },
    { id: "hop", label: "Multi-hop", sub: "Graph traversal", x: 575, y: 270, w: 130, kind: "service", what: "Follows typed relationships across documents to gather evidence no single chunk contains." },
    { id: "rerank", label: "LLM rerank", sub: "Evidence ordering", x: 740, y: 270, w: 130, kind: "agent", what: "An LLM reranks candidate evidence so generation sees only the most relevant facts." },
    { id: "answer", label: "Answer", sub: "Grounded", x: 905, y: 270, w: 130, kind: "agent", what: "The answer is generated from the reranked evidence." },
    { id: "sql", label: "Typed SQL", sub: "Numerical questions", x: 245, y: 380, w: 150, kind: "service", what: "Counting and aggregate questions run as typed SQL and return exact values." },
  ],
  edges: [
    { id: "src-cache", from: "src", to: "cache" },
    { id: "cache-extract", from: "cache", to: "extract" },
    { id: "extract-verify", from: "extract", to: "verify" },
    { id: "verify-store", from: "verify", to: "store" },
    { id: "q-route", from: "q", to: "route" },
    { id: "route-hybrid", from: "route", to: "hybrid" },
    { id: "hybrid-hop", from: "hybrid", to: "hop" },
    { id: "hop-rerank", from: "hop", to: "rerank" },
    { id: "rerank-answer", from: "rerank", to: "answer" },
    { id: "hybrid-store", from: "hybrid", to: "store", d: "M410 245 C410 180 820 185 820 115", dashed: true },
    { id: "hop-store", from: "hop", to: "store", d: "M575 245 C575 195 880 190 880 115", dashed: true },
    { id: "route-sql", from: "route", to: "sql" },
    { id: "sql-answer", from: "sql", to: "answer", d: "M320 380 C720 380 905 370 905 295" },
  ],
  stepsLabel: "Step through a question",
  steps: [
    { title: "Index once, verified", body: "Content is chunked, checked against the per-chunk cache, and only new chunks go through LLM extraction and verification into PostgreSQL.", nodes: ["src", "cache", "extract", "verify", "store"], edges: ["src-cache", "cache-extract", "extract-verify", "verify-store"] },
    { title: "Route the question", body: "The router decides: relational questions take the graph path, numerical ones go to typed SQL.", nodes: ["q", "route"], edges: ["q-route"] },
    { title: "Seed with hybrid search", body: "Vector similarity and keyword search find the entities the question is about.", nodes: ["route", "hybrid", "store"], edges: ["route-hybrid", "hybrid-store"] },
    { title: "Traverse multiple hops", body: "Traversal follows relationships out from the seeds, joining facts that live in different documents.", nodes: ["hybrid", "hop", "store"], edges: ["hybrid-hop", "hop-store"] },
    { title: "Rerank, then answer", body: "An LLM reranks the collected evidence and the answer is generated only from what survives.", nodes: ["hop", "rerank", "answer"], edges: ["hop-rerank", "rerank-answer"] },
    { title: "Numbers take the SQL path", body: "\"How many…\" questions skip generation from text and are answered by typed SQL.", nodes: ["route", "sql", "answer"], edges: ["route-sql", "sql-answer"] },
  ],
};

const ezlab: Diagram = {
  id: "ezlab",
  title: "EZ Lab service topology",
  width: 1000,
  height: 430,
  nodes: [
    { id: "clients", label: "Workspace clients", sub: "Many tenants", x: 120, y: 90, w: 170, kind: "source", what: "Users from many client organizations share one platform." },
    { id: "api", label: "FastAPI services", sub: "Kubernetes · RBAC", x: 420, y: 90, w: 200, kind: "service", what: "Containerized FastAPI microservices. Role-based access control on every request.", why: "Each service owns one area of the workspace and can be deployed independently." },
    { id: "notify", label: "Notifications", sub: "WebSockets", x: 800, y: 90, w: 200, kind: "service", what: "Pushes real-time updates to connected clients over WebSockets.", why: "Push instead of poll cut notification latency by 60%." },
    { id: "celery", label: "Celery workers", sub: "Tracking · follow-ups · WIP", x: 120, y: 230, w: 170, kind: "service", what: "Scheduled and asynchronous jobs for project tracking, follow-ups and work-in-progress management." },
    { id: "pg", label: "PostgreSQL", sub: "Row-level isolation", x: 420, y: 230, w: 200, kind: "store", what: "System of record, with row-level data isolation between tenants.", why: "Tenant boundaries hold at the data layer, not only in application code." },
    { id: "redis", label: "Redis Pub/Sub", sub: "Event fan-out", x: 800, y: 230, w: 200, kind: "store", what: "Services publish events; subscribers fan them out." },
    { id: "integ", label: "Integration layer", sub: "Event-driven", x: 610, y: 365, w: 190, kind: "service", what: "Event-driven integration between AI microservices and ERP systems.", why: "Raised expert throughput by 30%." },
    { id: "ai", label: "AI microservices", sub: "Expert tooling", x: 380, y: 365, w: 170, kind: "external", what: "AI services that do the work experts rely on." },
    { id: "erp", label: "ERP systems", sub: "Business records", x: 850, y: 365, w: 170, kind: "external", what: "ERP systems kept in sync through events." },
  ],
  edges: [
    { id: "clients-api", from: "clients", to: "api" },
    { id: "api-pg", from: "api", to: "pg" },
    { id: "api-redis", from: "api", to: "redis", d: "M520 105 C640 120 700 180 760 205" },
    { id: "redis-notify", from: "redis", to: "notify", d: "M800 205 L800 115" },
    { id: "notify-clients", from: "notify", to: "clients", d: "M800 65 C800 10 120 10 120 65" },
    { id: "celery-pg", from: "celery", to: "pg" },
    { id: "redis-integ", from: "redis", to: "integ", d: "M760 255 C760 310 650 300 650 340" },
    { id: "integ-ai", from: "integ", to: "ai" },
    { id: "integ-erp", from: "integ", to: "erp" },
  ],
  stepsLabel: "Follow an update",
  steps: [
    { title: "Tenant-scoped request", body: "A user acts in their workspace. The FastAPI service checks their role, and row-level isolation scopes the write to their tenant.", nodes: ["clients", "api", "pg"], edges: ["clients-api", "api-pg"] },
    { title: "Event published", body: "The change is published to Redis Pub/Sub instead of being pushed to each interested party directly.", nodes: ["api", "redis"], edges: ["api-redis"] },
    { title: "Real-time push", body: "The notification service delivers the update over WebSockets: no polling.", nodes: ["redis", "notify", "clients"], edges: ["redis-notify", "notify-clients"] },
    { title: "Scheduled follow-through", body: "Celery workers handle tracking, follow-ups and work-in-progress on a schedule.", nodes: ["celery", "pg"], edges: ["celery-pg"] },
    { title: "Systems stay in sync", body: "The integration layer consumes events and keeps AI microservices and ERP systems in step.", nodes: ["redis", "integ", "ai", "erp"], edges: ["redis-integ", "integ-ai", "integ-erp"] },
  ],
};

const consult: Diagram = {
  id: "consult",
  title: "Consult.AI RAG pipeline",
  width: 1000,
  height: 300,
  lanes: [
    { label: "Indexing", y: 32 },
    { label: "Query", y: 172 },
  ],
  nodes: [
    { id: "docs", label: "Research library", sub: "10,000+ documents", x: 110, y: 80, w: 170, kind: "source", what: "The market research document library." },
    { id: "embed", label: "Embedding pipeline", sub: "Documents → vectors", x: 360, y: 80, w: 180, kind: "service", what: "Documents are embedded for semantic search." },
    { id: "os", label: "OpenSearch", sub: "Vector index", x: 620, y: 80, w: 170, kind: "store", what: "OpenSearch holds 10,000+ document embeddings." },
    { id: "user", label: "Researcher", sub: "Question", x: 110, y: 220, w: 170, kind: "source", what: "A researcher asks a question in natural language." },
    { id: "search", label: "Semantic search", sub: "Top matches", x: 360, y: 220, w: 180, kind: "service", what: "The question is matched against the index by meaning." },
    { id: "bedrock", label: "AWS Bedrock", sub: "Mistral", x: 620, y: 220, w: 170, kind: "external", what: "Mistral on AWS Bedrock generates the answer from retrieved context." },
    { id: "answer", label: "Answer", sub: "Grounded in the library", x: 870, y: 220, w: 160, kind: "agent", what: "An answer grounded in the retrieved documents." },
  ],
  edges: [
    { id: "docs-embed", from: "docs", to: "embed" },
    { id: "embed-os", from: "embed", to: "os" },
    { id: "user-search", from: "user", to: "search" },
    { id: "search-os", from: "search", to: "os", d: "M400 195 C400 150 600 150 600 105", dashed: true },
    { id: "search-bedrock", from: "search", to: "bedrock" },
    { id: "bedrock-answer", from: "bedrock", to: "answer" },
  ],
};

const paathshaala: Diagram = {
  id: "paathshaala",
  title: "PAATHSHAALA architecture",
  width: 1000,
  height: 290,
  frames: [{ label: "Docker", x: 270, y: 30, w: 540, h: 250 }],
  nodes: [
    { id: "client", label: "React + Redux", sub: "Browser client", x: 130, y: 85, w: 170, kind: "source", what: "Single-page client for students and teachers." },
    { id: "drf", label: "Django REST", sub: "API", x: 420, y: 85, w: 170, kind: "service", what: "Django REST Framework API for classes, assessments and attendance." },
    { id: "mysql", label: "MySQL", sub: "System of record", x: 700, y: 85, w: 140, kind: "store", what: "Relational store for platform data." },
    { id: "webrtc", label: "WebRTC", sub: "Peer-to-peer video", x: 130, y: 225, w: 170, kind: "external", what: "Video classes run peer-to-peer in the browser." },
    { id: "ws", label: "WebSockets", sub: "Live classroom", x: 420, y: 225, w: 170, kind: "service", what: "Real-time classroom events between participants." },
    { id: "redis", label: "Redis", sub: "Real-time messaging", x: 700, y: 225, w: 140, kind: "store", what: "Backs real-time messaging for the WebSocket layer." },
    { id: "face", label: "Face recognition", sub: "Attendance", x: 900, y: 155, w: 150, kind: "agent", what: "Face-recognition attendance marking." },
  ],
  edges: [
    { id: "client-drf", from: "client", to: "drf" },
    { id: "drf-mysql", from: "drf", to: "mysql" },
    { id: "client-webrtc", from: "client", to: "webrtc" },
    { id: "client-ws", from: "client", to: "ws", d: "M180 110 C180 160 420 150 420 200" },
    { id: "ws-redis", from: "ws", to: "redis" },
    { id: "drf-face", from: "drf", to: "face", d: "M460 110 C460 155 760 155 825 155" },
  ],
};

export const diagrams = { ops, radar, ezlab, consult, paathshaala } satisfies Record<string, Diagram>;
export type DiagramId = keyof typeof diagrams;
