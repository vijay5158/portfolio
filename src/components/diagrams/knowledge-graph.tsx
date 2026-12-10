"use client";

import { Check, Play, RotateCcw } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";

/* -----------------------------------------------------------------------------
   Synthetic example graph. Every entity below is fictional; it illustrates how
   Radar traverses a knowledge graph without exposing any real tenant data.
   --------------------------------------------------------------------------- */

type EntityType = "org" | "person" | "event" | "location" | "topic" | "source";

type GNode = { id: string; label: string; type: EntityType; x: number; y: number; lx?: number; ly?: number; anchor?: "start" | "middle" | "end" };
type GEdge = { from: string; to: string; rel: string };

const typeMeta: Record<EntityType, { label: string; fill: string; dot: string }> = {
  org: { label: "Organization", fill: "fill-accent", dot: "bg-accent" },
  person: { label: "Person", fill: "fill-pink", dot: "bg-pink" },
  event: { label: "Event", fill: "fill-warn", dot: "bg-warn" },
  location: { label: "Location", fill: "fill-teal", dot: "bg-teal" },
  topic: { label: "Topic", fill: "fill-info", dot: "bg-info" },
  source: { label: "Source document", fill: "fill-subtle", dot: "bg-subtle" },
};

const nodes: GNode[] = [
  { id: "robotics", label: "Robotics", type: "topic", x: 170, y: 90 },
  { id: "warehouse", label: "Warehouse automation", type: "topic", x: 370, y: 160 },
  { id: "tidewater", label: "Tidewater Labs", type: "org", x: 140, y: 275 },
  { id: "berlin", label: "Berlin", type: "location", x: 75, y: 415 },
  { id: "seed", label: "Seed round", type: "event", x: 275, y: 395 },
  { id: "kestrel", label: "Kestrel Capital", type: "org", x: 190, y: 495 },
  { id: "northwind", label: "Northwind Robotics", type: "org", x: 545, y: 290 },
  { id: "maya", label: "Maya Chen", type: "person", x: 560, y: 85 },
  { id: "social", label: "Social post", type: "source", x: 775, y: 55 },
  { id: "expansion", label: "Office opening", type: "event", x: 760, y: 215 },
  { id: "lisbon", label: "Lisbon", type: "location", x: 920, y: 150 },
  { id: "seriesb", label: "Series B round", type: "event", x: 715, y: 410 },
  { id: "helix", label: "Helix Ventures", type: "org", x: 885, y: 485 },
  { id: "news", label: "News article", type: "source", x: 920, y: 320 },
  { id: "orbital", label: "Orbital Freight", type: "org", x: 395, y: 445 },
  { id: "pilot", label: "Pilot deployment", type: "event", x: 560, y: 500 },
];

const edges: GEdge[] = [
  { from: "northwind", to: "warehouse", rel: "OPERATES_IN" },
  { from: "warehouse", to: "robotics", rel: "SUBTOPIC_OF" },
  { from: "tidewater", to: "robotics", rel: "OPERATES_IN" },
  { from: "tidewater", to: "berlin", rel: "BASED_IN" },
  { from: "kestrel", to: "seed", rel: "LED" },
  { from: "seed", to: "tidewater", rel: "FUNDED" },
  { from: "maya", to: "northwind", rel: "CEO_OF" },
  { from: "northwind", to: "expansion", rel: "ANNOUNCED" },
  { from: "expansion", to: "lisbon", rel: "LOCATED_IN" },
  { from: "helix", to: "seriesb", rel: "LED" },
  { from: "seriesb", to: "northwind", rel: "FUNDED" },
  { from: "northwind", to: "orbital", rel: "PARTNERED_WITH" },
  { from: "orbital", to: "pilot", rel: "RAN" },
  { from: "pilot", to: "northwind", rel: "INVOLVED" },
  { from: "news", to: "expansion", rel: "MENTIONS" },
  { from: "news", to: "seriesb", rel: "MENTIONS" },
  { from: "social", to: "maya", rel: "MENTIONS" },
  { from: "social", to: "expansion", rel: "MENTIONS" },
];

const relText: Record<string, string> = {
  OPERATES_IN: "operates in",
  SUBTOPIC_OF: "is a subtopic of",
  BASED_IN: "is based in",
  LED: "led",
  FUNDED: "funded",
  CEO_OF: "is CEO of",
  ANNOUNCED: "announced",
  LOCATED_IN: "is located in",
  PARTNERED_WITH: "partnered with",
  RAN: "ran",
  INVOLVED: "involved",
  MENTIONS: "mentions",
};

const ek = (a: string, b: string) => [a, b].sort().join("~");

type Stage = {
  name: string;
  detail: string;
  nodes?: string[];
  edges?: [string, string][];
  pruned?: string[];
};

type Query = {
  id: string;
  label: string;
  question: string;
  route: "graph" | "sql";
  stages: Stage[];
  answer: string;
  evidence: { text: string; source: string }[];
  prunedNote?: string;
};

const queries: Query[] = [
  {
    id: "relational",
    label: "Relationship question",
    question: "Which investors backed warehouse-automation companies that opened an office in Lisbon?",
    route: "graph",
    stages: [
      { name: "Route", detail: "Relational question: the router sends it down the graph path." },
      { name: "Seed", detail: "Hybrid search (pgvector + full-text) matches the topic and the location.", nodes: ["warehouse", "lisbon"] },
      {
        name: "Hop 1",
        detail: "Traverse out from both seeds: companies in the topic, events in the location.",
        nodes: ["northwind", "robotics", "expansion"],
        edges: [["warehouse", "northwind"], ["warehouse", "robotics"], ["lisbon", "expansion"]],
      },
      {
        name: "Hop 2",
        detail: "The two paths meet at Northwind Robotics. Follow its funding edges.",
        nodes: ["seriesb", "tidewater"],
        edges: [["expansion", "northwind"], ["northwind", "seriesb"], ["robotics", "tidewater"]],
      },
      { name: "Hop 3", detail: "Who led the round?", nodes: ["helix"], edges: [["seriesb", "helix"]] },
      {
        name: "Rerank",
        detail: "An LLM reranks the evidence. Tidewater Labs matches the topic but has no Lisbon link, so it is dropped.",
        pruned: ["robotics", "tidewater"],
      },
      { name: "Answer", detail: "The answer is generated only from the evidence that survived reranking." },
    ],
    answer:
      "Helix Ventures. It led the Series B round of Northwind Robotics, a warehouse-automation company that announced an office opening in Lisbon.",
    evidence: [
      { text: "Helix Ventures led the Series B round, which funded Northwind Robotics.", source: "News article" },
      { text: "Northwind Robotics announced an office opening located in Lisbon.", source: "News article · Social post" },
      { text: "Northwind Robotics operates in warehouse automation.", source: "Extracted & verified fact" },
    ],
    prunedNote: "Pruned: Tidewater Labs. It operates in robotics, but it is based in Berlin and has no Lisbon link.",
  },
  {
    id: "numerical",
    label: "Numerical question",
    question: "How many posts mentioned Northwind Robotics in the last 30 days?",
    route: "sql",
    stages: [
      { name: "Route", detail: "Counting question: the router sends it to typed SQL, not to the graph or the LLM." },
      { name: "Typed SQL", detail: "A typed, parameterised aggregate runs over the indexed mentions for the resolved entity.", nodes: ["northwind"] },
      { name: "Answer", detail: "The exact count comes from the database. No model estimates a number from text." },
    ],
    answer: "Returned verbatim from a SQL aggregate: an exact count, not a generated estimate.",
    evidence: [{ text: "count(mentions) · entity = Northwind Robotics · window = last 30 days", source: "Typed SQL template" }],
  },
];

const STAGE_MS = 1900;

export function KnowledgeGraph() {
  const [queryId, setQueryId] = useState(queries[0]!.id);
  const [stage, setStage] = useState(-1);
  const [running, setRunning] = useState(false);
  const [focus, setFocus] = useState<string | null>(null);

  const query = queries.find((q) => q.id === queryId)!;
  const byId = useMemo(() => new Map(nodes.map((n) => [n.id, n])), []);

  const isRunning = running && stage < query.stages.length - 1;
  useEffect(() => {
    if (!isRunning) return;
    const t = window.setTimeout(() => setStage((s) => s + 1), STAGE_MS);
    return () => window.clearTimeout(t);
  }, [isRunning, stage]);

  // Cumulative traversal state up to the current stage.
  const trace = useMemo(() => {
    const visited = new Set<string>();
    const walked = new Set<string>();
    const fresh = new Set<string>();
    const pruned = new Set<string>();
    query.stages.slice(0, stage + 1).forEach((s, i) => {
      s.nodes?.forEach((n) => visited.add(n));
      s.edges?.forEach(([a, b]) => {
        walked.add(ek(a, b));
        if (i === stage) fresh.add(ek(a, b));
      });
      s.pruned?.forEach((n) => pruned.add(n));
    });
    return { visited, walked, fresh, pruned };
  }, [query, stage]);

  const tracing = stage >= 0;
  const focusEdges = useMemo(
    () => (focus && !tracing ? edges.filter((e) => e.from === focus || e.to === focus) : []),
    [focus, tracing],
  );
  const focusSet = new Set(focusEdges.flatMap((e) => [e.from, e.to]));

  const run = () => {
    setFocus(null);
    setStage(0);
    setRunning(true);
  };
  const reset = () => {
    setRunning(false);
    setStage(-1);
  };
  const pick = (id: string) => {
    setQueryId(id);
    setRunning(false);
    setStage(-1);
  };

  const done = stage === query.stages.length - 1;
  const focusNode = focus ? byId.get(focus) : undefined;

  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-bg-elevated shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
        <span className="font-mono text-xs text-subtle">knowledge-graph explorer · synthetic example data</span>
        <div role="radiogroup" aria-label="Example question" className="flex rounded-lg border border-line bg-surface p-0.5">
          {queries.map((q) => (
            <button
              key={q.id}
              type="button"
              role="radio"
              aria-checked={q.id === queryId}
              onClick={() => pick(q.id)}
              className={cn(
                "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                q.id === queryId ? "bg-surface-3 text-fg" : "text-muted hover:text-fg",
              )}
            >
              {q.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3 border-b border-line px-4 py-4 sm:flex-row sm:items-center sm:px-5">
        <p className="flex-1 font-mono text-sm text-fg">
          <span className="text-accent" aria-hidden="true">
            ›{" "}
          </span>
          {query.question}
        </p>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={run}
            disabled={isRunning}
            className="inline-flex h-8 items-center gap-1.5 rounded-md bg-fg px-3 text-xs font-medium text-bg transition-colors hover:bg-fg/85 disabled:opacity-60"
          >
            <Play className="size-3.5" aria-hidden="true" />
            {isRunning ? "Running…" : done ? "Run again" : "Run query"}
          </button>
          <button
            type="button"
            onClick={reset}
            disabled={!tracing}
            aria-label="Reset"
            className="inline-flex size-8 items-center justify-center rounded-md text-muted hover:bg-surface-2 hover:text-fg disabled:opacity-35"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div>
        <div className="relative overflow-x-auto border-b border-line bg-dots">
          <svg
            viewBox="0 0 1000 560"
            className="mx-auto block w-full max-w-[1100px] min-w-[640px]"
            role="group"
            aria-label="Knowledge graph. Focus an entity to see its verified facts."
          >
            {edges.map((e) => {
              const a = byId.get(e.from)!;
              const b = byId.get(e.to)!;
              const key = ek(e.from, e.to);
              const walked = trace.walked.has(key);
              const isFresh = trace.fresh.has(key);
              const isPruned = walked && (trace.pruned.has(e.from) || trace.pruned.has(e.to));
              const focused = focusEdges.includes(e);
              const on = (walked && !isPruned) || focused;
              const dim = (tracing && !walked) || (!!focus && !tracing && !focused);
              return (
                <g key={key} aria-hidden="true">
                  <line
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    strokeWidth={on ? 1.8 : 1}
                    strokeDasharray={isPruned ? "3 4" : undefined}
                    className={cn(
                      "transition-[opacity,stroke] duration-500",
                      on ? "stroke-accent" : "stroke-line-strong",
                      isFresh && "edge-flow",
                      dim && "opacity-35",
                    )}
                  />
                  {on ? (
                    <text
                      x={(a.x + b.x) / 2}
                      y={(a.y + b.y) / 2 - 6}
                      textAnchor="middle"
                      className="fill-muted"
                      style={{ fontFamily: "var(--font-mono)", fontSize: 11.5 }}
                    >
                      {e.rel}
                    </text>
                  ) : null}
                </g>
              );
            })}

            {nodes.map((n) => {
              const visited = trace.visited.has(n.id);
              const pruned = trace.pruned.has(n.id);
              const isSeed = query.stages[1]?.nodes?.includes(n.id) && stage >= 1;
              const dim = (tracing && (!visited || pruned)) || (!!focus && !tracing && !focusSet.has(n.id));
              const isAnswer = done && query.route === "graph" && n.id === "helix";
              const r = n.id === "northwind" ? 11 : 8.5;
              return (
                <g
                  key={n.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${n.label}, ${typeMeta[n.type].label}`}
                  aria-pressed={focus === n.id}
                  onClick={() => !tracing && setFocus((f) => (f === n.id ? null : n.id))}
                  onKeyDown={(ev) => {
                    if ((ev.key === "Enter" || ev.key === " ") && !tracing) {
                      ev.preventDefault();
                      setFocus((f) => (f === n.id ? null : n.id));
                    }
                  }}
                  onMouseEnter={() => !tracing && setFocus(n.id)}
                  onFocus={() => !tracing && setFocus(n.id)}
                  className={cn("cursor-pointer outline-none transition-opacity duration-500", dim && "opacity-40")}
                >
                  {(isSeed || isAnswer || (visited && !pruned)) && (
                    <circle cx={n.x} cy={n.y} r={r + 7} className={cn("fill-none", isAnswer ? "stroke-positive" : "stroke-accent-line")} strokeWidth={isAnswer ? 2 : 1.25} />
                  )}
                  {focus === n.id && !tracing && <circle cx={n.x} cy={n.y} r={r + 7} className="fill-none stroke-accent" strokeWidth={1.5} />}
                  <circle cx={n.x} cy={n.y} r={r} className={cn(typeMeta[n.type].fill, "stroke-bg")} strokeWidth={2} />
                  <text
                    x={n.x}
                    y={n.y + r + 18}
                    textAnchor="middle"
                    className={cn("fill-fg", pruned && "line-through")}
                    style={{ fontSize: 15, fontWeight: n.id === "northwind" ? 600 : 500 }}
                  >
                    {n.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <ol className="border-b border-line p-4 sm:p-5 md:border-r md:border-b-0" aria-label="Retrieval stages">
            {query.stages.map((s, i) => (
              <li key={s.name} className="relative flex gap-3 pb-3 last:pb-0">
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-1 flex size-4 shrink-0 items-center justify-center rounded-full border text-[0.6rem] transition-colors",
                    i < stage || (done && i === stage) ? "border-accent bg-accent text-on-accent" : i === stage ? "border-accent text-accent" : "border-line-strong text-subtle",
                  )}
                >
                  {i < stage || (done && i === stage) ? <Check className="size-2.5" strokeWidth={3} /> : null}
                </span>
                <div>
                  <p className={cn("text-sm font-medium", i <= stage ? "text-fg" : "text-subtle")}>
                    {s.name}
                    <span className="sr-only">{i < stage ? " (done)" : i === stage ? " (current)" : ""}</span>
                  </p>
                  {i === stage ? <p className="mt-0.5 text-xs leading-relaxed text-muted">{s.detail}</p> : null}
                </div>
              </li>
            ))}
          </ol>

          <div className="flex-1 p-4 sm:p-5" aria-live="polite">
            {done ? (
              <div>
                <p className="font-mono text-xs text-positive">Answer</p>
                <p className="mt-1.5 text-sm leading-relaxed text-fg">{query.answer}</p>
                <p className="mt-4 font-mono text-xs text-subtle">Evidence</p>
                <ol className="mt-2 space-y-2">
                  {query.evidence.map((ev, i) => (
                    <li key={ev.text} className="flex gap-2 text-xs leading-relaxed text-muted">
                      <span className="font-mono text-accent">{i + 1}</span>
                      <span>
                        {ev.text} <span className="text-subtle">· {ev.source}</span>
                      </span>
                    </li>
                  ))}
                </ol>
                {query.prunedNote ? <p className="mt-3 text-xs leading-relaxed text-subtle">{query.prunedNote}</p> : null}
              </div>
            ) : focusNode && !tracing ? (
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-xs text-subtle">
                  <span aria-hidden="true" className={cn("size-1.5 rounded-full", typeMeta[focusNode.type].dot)} />
                  {typeMeta[focusNode.type].label}
                </p>
                <p className="mt-1.5 font-medium text-fg">{focusNode.label}</p>
                <ul className="mt-3 space-y-1.5">
                  {focusEdges.map((e) => (
                    <li key={ek(e.from, e.to)} className="flex items-start gap-2 text-xs leading-relaxed text-muted">
                      <Check className="mt-0.5 size-3 shrink-0 text-positive" aria-label="Verified" />
                      <span>
                        {byId.get(e.from)!.label} {relText[e.rel]} {byId.get(e.to)!.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="text-xs leading-relaxed text-muted">
                {tracing
                  ? "Following the graph…"
                  : "Run the query to watch multi-hop retrieval, or focus any entity to see its verified facts."}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-2 border-t border-line px-4 py-3 sm:px-5">
        {(Object.keys(typeMeta) as EntityType[]).map((t) => (
          <span key={t} className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] text-subtle">
            <span aria-hidden="true" className={cn("size-1.5 rounded-full", typeMeta[t].dot)} />
            {typeMeta[t].label}
          </span>
        ))}
      </div>
      <figcaption className="sr-only">
        Interactive knowledge graph with fictional entities, showing how Radar answers a relationship question by multi-hop
        traversal and routes a numerical question to typed SQL.
      </figcaption>
    </figure>
  );
}
