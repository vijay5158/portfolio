import { cn } from "@/lib/utils";

export type Comparison = {
  label: string;
  before: number;
  after: number;
  format: (v: number) => string;
  note?: string;
  beforeLabel?: string;
  afterLabel?: string;
};

function pctChange(before: number, after: number) {
  return Math.round(((after - before) / before) * 100);
}

/** Before/after bars. Lower is better for every metric shown. Numbers stay visible as text. */
export function MetricCompare({ items, className }: { items: Comparison[]; className?: string }) {
  return (
    <div className={cn("divide-y divide-line rounded-2xl border border-line bg-bg-elevated", className)}>
      {items.map((m) => {
        const delta = pctChange(m.before, m.after);
        return (
          <div key={m.label} className="grid gap-4 p-5 sm:grid-cols-[200px_1fr_auto] sm:items-center sm:gap-6">
            <div>
              <p className="text-sm font-medium text-fg">{m.label}</p>
              {m.note ? <p className="mt-0.5 text-xs text-subtle">{m.note}</p> : null}
            </div>
            <div className="space-y-2" aria-hidden="true">
              <div className="flex items-center gap-3">
                <span className="w-12 shrink-0 font-mono text-[0.68rem] text-subtle">{m.beforeLabel ?? "Before"}</span>
                <div className="h-2 flex-1 rounded-full bg-surface-2">
                  <div className="h-2 rounded-full bg-line-strong" style={{ width: "100%" }} />
                </div>
                <span className="w-16 shrink-0 text-right font-mono text-xs text-muted tabular-nums">{m.format(m.before)}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-12 shrink-0 font-mono text-[0.68rem] text-subtle">{m.afterLabel ?? "After"}</span>
                <div className="h-2 flex-1 rounded-full bg-surface-2">
                  <div className="h-2 rounded-full bg-accent" style={{ width: `${(m.after / m.before) * 100}%` }} />
                </div>
                <span className="w-16 shrink-0 text-right font-mono text-xs text-fg tabular-nums">{m.format(m.after)}</span>
              </div>
            </div>
            <p className="font-mono text-lg font-medium text-positive tabular-nums sm:text-right">
              <span className="sr-only">
                {m.label}: from {m.format(m.before)} to {m.format(m.after)}, a change of{" "}
              </span>
              {delta}%
            </p>
          </div>
        );
      })}
    </div>
  );
}

/** Two-judge evaluation flow: retrieval and generation are graded independently. */
export function EvalFlow() {
  const stages = [
    { k: "Question", d: "One of 100 evaluation questions" },
    { k: "Retrieval", d: "Hybrid retrieval → multi-hop → rerank", judge: "Scored on its own, independent of the final answer" },
    { k: "Generation", d: "Answer from reranked evidence", judge: "Scored separately: unsupported answer sentences" },
  ];
  return (
    <div className="rounded-2xl border border-line bg-bg-elevated p-5 sm:p-6">
      <p className="eyebrow">LLM-as-a-judge · retrieval scored separately from generation</p>
      <ol className="mt-5 grid gap-3 md:grid-cols-3">
        {stages.map((s, i) => (
          <li key={s.k} className="relative rounded-xl border border-line bg-surface p-4">
            <p className="font-mono text-xs text-accent">0{i + 1}</p>
            <p className="mt-1 font-medium text-fg">{s.k}</p>
            <p className="mt-1 text-sm text-muted">{s.d}</p>
            {s.judge ? (
              <p className="mt-3 rounded-lg border border-dashed border-accent-line bg-accent-soft px-3 py-2 text-xs leading-relaxed text-fg/90">
                {s.judge}
              </p>
            ) : null}
          </li>
        ))}
      </ol>
      <p className="mt-5 text-sm leading-relaxed text-muted">
        Scoring the stages separately means a drop in answer quality can be traced to retrieval or to generation instead
        of only being observed. Unsupported answer sentences are the generation-side signal, and they fell from{" "}
        <span className="font-mono text-fg">7.1%</span> to <span className="font-mono text-fg">3.3%</span>.
      </p>
    </div>
  );
}
