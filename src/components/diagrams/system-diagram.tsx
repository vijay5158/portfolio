"use client";

import { Pause, Play, RotateCcw, StepBack, StepForward } from "lucide-react";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { diagrams, type DiagramId, type DiagramNode, type NodeKind } from "@/data/diagrams";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const DEFAULT_H = 50;
const STEP_MS = 3400;

const kindMeta: Record<NodeKind, { label: string; dot: string }> = {
  source: { label: "Source", dot: "bg-subtle" },
  service: { label: "Service", dot: "bg-fg" },
  agent: { label: "Agent / LLM", dot: "bg-accent" },
  store: { label: "Storage & state", dot: "bg-warn" },
  external: { label: "External / managed", dot: "bg-info" },
  bus: { label: "Tool layer", dot: "bg-positive" },
};

function box(n: DiagramNode) {
  const h = n.h ?? DEFAULT_H;
  return { x0: n.x - n.w / 2, x1: n.x + n.w / 2, y0: n.y - h / 2, y1: n.y + h / 2, h };
}

/** Route an edge between node borders: straight when level, otherwise a vertical S-curve. */
function autoPath(a: DiagramNode, b: DiagramNode) {
  const A = box(a);
  const B = box(b);
  const dy = b.y - a.y;
  if (Math.abs(dy) < 20) {
    const right = b.x > a.x;
    return `M${right ? A.x1 : A.x0} ${a.y} L${right ? B.x0 : B.x1} ${b.y}`;
  }
  if (dy > 0) {
    const k = (B.y0 - A.y1) / 2;
    return `M${a.x} ${A.y1} C${a.x} ${A.y1 + k} ${b.x} ${B.y0 - k} ${b.x} ${B.y0}`;
  }
  const k = (A.y0 - B.y1) / 2;
  return `M${a.x} ${A.y0} C${a.x} ${A.y0 - k} ${b.x} ${B.y1 + k} ${b.x} ${B.y1}`;
}

type Props = {
  id: DiagramId;
  caption?: string;
  className?: string;
};

export function SystemDiagram({ id, caption, className }: Props) {
  const diagram = diagrams[id];
  const uid = useId().replace(/:/g, "");
  const reduceMotion = usePrefersReducedMotion();
  const scrollRef = useRef<HTMLDivElement>(null);

  const steps = useMemo(() => diagram.steps ?? [], [diagram.steps]);
  const [step, setStep] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  const nodeById = useMemo(() => new Map(diagram.nodes.map((n) => [n.id, n])), [diagram.nodes]);
  const edges = useMemo(
    () =>
      diagram.edges.map((e) => {
        const from = nodeById.get(e.from);
        const to = nodeById.get(e.to);
        if (!from || !to) throw new Error(`Diagram ${diagram.id}: bad edge ${e.id}`);
        return { ...e, path: e.d ?? autoPath(from, to) };
      }),
    [diagram.edges, diagram.id, nodeById],
  );

  // What is highlighted: the current trace step, else the focused/hovered node and its neighbours.
  const focusNode = hovered ?? selected;
  const active = useMemo(() => {
    if (step >= 0 && steps[step]) {
      return { nodes: new Set(steps[step].nodes), edges: new Set(steps[step].edges) };
    }
    if (focusNode) {
      const nodes = new Set([focusNode]);
      const activeEdges = new Set<string>();
      for (const e of edges) {
        if (e.from === focusNode || e.to === focusNode) {
          activeEdges.add(e.id);
          nodes.add(e.from);
          nodes.add(e.to);
        }
      }
      return { nodes, edges: activeEdges };
    }
    return null;
  }, [step, steps, focusNode, edges]);

  // Autoplay through the trace; playback ends by itself on the last step.
  const isPlaying = playing && step < steps.length - 1;
  useEffect(() => {
    if (!isPlaying) return;
    const t = window.setTimeout(() => setStep((s) => s + 1), STEP_MS);
    return () => window.clearTimeout(t);
  }, [isPlaying, step]);

  // On narrow screens the canvas scrolls sideways: keep the active part of the trace in view.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || step < 0 || el.scrollWidth <= el.clientWidth) return;
    const ids = steps[step]?.nodes ?? [];
    const xs = ids.map((nid) => nodeById.get(nid)?.x ?? 0);
    if (!xs.length) return;
    const centre = (Math.min(...xs) + Math.max(...xs)) / 2 / diagram.width;
    el.scrollTo({ left: centre * el.scrollWidth - el.clientWidth / 2, behavior: reduceMotion ? "auto" : "smooth" });
  }, [step, steps, nodeById, diagram.width, reduceMotion]);

  const startTrace = useCallback(() => {
    setSelected(null);
    if (step >= steps.length - 1 || step < 0) setStep(0);
    setPlaying(true);
  }, [step, steps.length]);

  const goto = (next: number) => {
    setPlaying(false);
    setSelected(null);
    setStep(Math.max(0, Math.min(steps.length - 1, next)));
  };

  const reset = () => {
    setPlaying(false);
    setStep(-1);
    setSelected(null);
  };

  const onSelect = (nodeId: string) => {
    setPlaying(false);
    setStep(-1);
    setSelected((cur) => (cur === nodeId ? null : nodeId));
  };

  const selectedNode = selected ? nodeById.get(selected) : undefined;
  const kinds = Array.from(new Set(diagram.nodes.map((n) => n.kind)));
  const current = step >= 0 ? steps[step] : undefined;

  return (
    <figure className={cn("overflow-hidden rounded-2xl border border-line bg-bg-elevated shadow-card", className)}>
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <span className="flex gap-1" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-surface-3" />
            <span className="size-2.5 rounded-full bg-surface-3" />
            <span className="size-2.5 rounded-full bg-surface-3" />
          </span>
          <span className="ml-2 font-mono text-xs text-subtle">{diagram.title}</span>
        </div>
        {steps.length ? (
          <div className="flex items-center gap-1" role="group" aria-label="Trace controls">
            <button
              type="button"
              onClick={isPlaying ? () => setPlaying(false) : startTrace}
              className="inline-flex h-8 items-center gap-1.5 rounded-md bg-fg px-3 text-xs font-medium text-bg transition-colors hover:bg-fg/85"
            >
              {isPlaying ? <Pause className="size-3.5" aria-hidden="true" /> : <Play className="size-3.5" aria-hidden="true" />}
              {isPlaying ? "Pause" : step >= 0 && step < steps.length - 1 ? "Resume" : diagram.stepsLabel ?? "Play"}
            </button>
            <button
              type="button"
              onClick={() => goto(step - 1)}
              disabled={step <= 0}
              aria-label="Previous step"
              className="inline-flex size-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface-2 hover:text-fg disabled:opacity-35 disabled:hover:bg-transparent"
            >
              <StepBack className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goto(step + 1)}
              disabled={step >= steps.length - 1}
              aria-label="Next step"
              className="inline-flex size-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface-2 hover:text-fg disabled:opacity-35 disabled:hover:bg-transparent"
            >
              <StepForward className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={reset}
              disabled={step < 0 && !selected}
              aria-label="Reset diagram"
              className="inline-flex size-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface-2 hover:text-fg disabled:opacity-35 disabled:hover:bg-transparent"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        ) : null}
      </div>

      {/* Canvas */}
      <div ref={scrollRef} className="relative overflow-x-auto bg-grid" tabIndex={-1}>
        <div
          role="group"
          aria-label={`${diagram.title} diagram. ${diagram.nodes.length} components; select one for details.`}
          className="relative mx-auto min-w-[820px] max-w-[1100px] [container-type:inline-size]"
          style={{ aspectRatio: `${diagram.width} / ${diagram.height}` }}
        >
          <svg
            viewBox={`0 0 ${diagram.width} ${diagram.height}`}
            className="absolute inset-0 size-full"
            aria-hidden="true"
            focusable="false"
          >
            <defs>
              <marker id={`${uid}-arrow`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0 L8 4 L0 8 z" className="fill-line-strong" />
              </marker>
              <marker id={`${uid}-arrow-on`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0 L8 4 L0 8 z" className="fill-accent" />
              </marker>
            </defs>

            {diagram.lanes?.map((lane) => (
              <text
                key={lane.label}
                x={16}
                y={lane.y}
                className="fill-subtle uppercase"
                style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, letterSpacing: "0.08em" }}
              >
                {lane.label}
              </text>
            ))}

            {diagram.frames?.map((f) => (
              <g key={f.label}>
                <rect x={f.x} y={f.y} width={f.w} height={f.h} rx={14} className="fill-none stroke-line-strong" strokeDasharray="4 4" />
                <text
                  x={f.x + 12}
                  y={f.y + 16}
                  className="fill-subtle uppercase"
                  style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.08em" }}
                >
                  {f.label}
                </text>
              </g>
            ))}

            {edges.map((e) => {
              const on = active?.edges.has(e.id) ?? false;
              const dim = active !== null && !on;
              return (
                <path
                  key={e.id}
                  d={e.path}
                  fill="none"
                  strokeWidth={on ? 1.75 : 1.25}
                  strokeDasharray={!on && e.dashed ? "4 4" : undefined}
                  markerEnd={`url(#${uid}-arrow${on ? "-on" : ""})`}
                  className={cn(
                    "transition-[opacity,stroke] duration-300",
                    on ? "stroke-accent" : "stroke-line-strong",
                    on && !reduceMotion && "edge-flow",
                    dim && "opacity-40",
                  )}
                />
              );
            })}

            {/* Packets travelling the active edges during a trace. */}
            {current && !reduceMotion
              ? edges
                  .filter((e) => active?.edges.has(e.id))
                  .map((e) => (
                    <circle key={`${step}-${e.id}`} r={3.5} className="fill-accent">
                      <animateMotion dur="1.6s" repeatCount="indefinite" path={e.path} />
                    </circle>
                  ))
              : null}
          </svg>

          {diagram.nodes.map((n) => {
            const b = box(n);
            const on = active?.nodes.has(n.id) ?? false;
            const dim = active !== null && !on;
            const isSelected = selected === n.id;
            return (
              <button
                key={n.id}
                type="button"
                onClick={() => onSelect(n.id)}
                onMouseEnter={() => setHovered(n.id)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(n.id)}
                onBlur={() => setHovered(null)}
                aria-pressed={isSelected}
                aria-label={`${n.label}${n.sub ? `, ${n.sub}` : ""}`}
                className={cn(
                  "absolute flex flex-col justify-center rounded-[0.6rem] border px-[0.9cqw] text-left transition-[opacity,border-color,background-color,box-shadow] duration-300",
                  n.kind === "bus" ? "border-dashed bg-surface-2/80" : "bg-surface",
                  on ? "border-accent-line bg-accent-soft" : "border-line-strong",
                  isSelected && "ring-2 ring-accent ring-offset-2 ring-offset-bg",
                  dim && "opacity-40",
                  "hover:border-accent-line",
                )}
                style={{
                  left: `${(b.x0 / diagram.width) * 100}%`,
                  top: `${(b.y0 / diagram.height) * 100}%`,
                  width: `${(n.w / diagram.width) * 100}%`,
                  height: `${(b.h / diagram.height) * 100}%`,
                }}
              >
                <span
                  className={cn("flex items-center gap-[0.5cqw] font-medium leading-tight text-fg", n.kind === "bus" && "justify-center")}
                  style={{ fontSize: "max(10.5px, 1.15cqw)" }}
                >
                  <span aria-hidden="true" className={cn("size-[0.55cqw] min-h-1.5 min-w-1.5 shrink-0 rounded-full", kindMeta[n.kind].dot)} />
                  <span className="truncate">{n.label}</span>
                </span>
                {n.sub ? (
                  <span
                    className={cn("mt-[0.2cqw] truncate font-mono leading-tight text-subtle", n.kind === "bus" && "text-center")}
                    style={{ fontSize: "max(9px, 0.92cqw)" }}
                  >
                    {n.sub}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line px-4 py-3 sm:px-5">
        {kinds.map((k) => (
          <span key={k} className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] text-subtle">
            <span aria-hidden="true" className={cn("size-1.5 rounded-full", kindMeta[k].dot)} />
            {kindMeta[k].label}
          </span>
        ))}
        <span className="ml-auto font-mono text-[0.68rem] text-subtle sm:hidden">Swipe to explore →</span>
      </div>

      {/* Narrative + details */}
      <div className="grid border-t border-line md:grid-cols-2">
        <div className="border-b border-line p-5 md:border-r md:border-b-0" aria-live="polite">
          {current ? (
            <>
              <p className="font-mono text-xs text-accent">
                Step {step + 1} / {steps.length}
              </p>
              <p className="mt-2 font-medium text-fg">{current.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{current.body}</p>
              <div className="mt-4 flex gap-1" aria-hidden="true">
                {steps.map((s, i) => (
                  <span key={s.title} className={cn("h-1 flex-1 rounded-full transition-colors", i <= step ? "bg-accent" : "bg-surface-3")} />
                ))}
              </div>
            </>
          ) : (
            <>
              <p className="font-mono text-xs text-subtle">{steps.length ? "Walkthrough" : "Explore"}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {caption ??
                  (steps.length
                    ? `Press “${diagram.stepsLabel ?? "Play"}” to follow the flow step by step, or select any component.`
                    : "Select any component to see what it does.")}
              </p>
            </>
          )}
        </div>
        <div className="p-5">
          {selectedNode ? (
            <>
              <p className="inline-flex items-center gap-1.5 font-mono text-xs text-subtle">
                <span aria-hidden="true" className={cn("size-1.5 rounded-full", kindMeta[selectedNode.kind].dot)} />
                {kindMeta[selectedNode.kind].label}
              </p>
              <p className="mt-2 font-medium text-fg">{selectedNode.label}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{selectedNode.what}</p>
              {selectedNode.why ? (
                <p className="mt-3 border-l-2 border-accent-line pl-3 text-sm leading-relaxed text-fg/90">
                  <span className="sr-only">Why: </span>
                  {selectedNode.why}
                </p>
              ) : null}
            </>
          ) : (
            <>
              <p className="font-mono text-xs text-subtle">Component</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Select a component in the diagram to see what it does and why it is there.
              </p>
            </>
          )}
        </div>
      </div>
      <figcaption className="sr-only">{caption ?? diagram.title}</figcaption>
    </figure>
  );
}
