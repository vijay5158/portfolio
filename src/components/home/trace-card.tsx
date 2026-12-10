"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { useEffect, useState } from "react";

const events = [
  { event: "email.received", detail: "ses → s3" },
  { event: "thread.resolved", detail: "context attached" },
  { event: "dedupe.checked", detail: "idempotent" },
  { event: "intent.classified", detail: "new_request" },
  { event: "supervisor.dispatched", detail: "langgraph" },
  { event: "requirements.extracted", detail: "worker agent" },
  { event: "plan.generated", detail: "pgvector + bm25" },
  { event: "expert.assigned", detail: "workspace tool" },
  { event: "client.updated", detail: "ses outbound" },
];

const TICK_MS = 900;
const HOLD_TICKS = 5;

/** A looping, simplified event log of the flagship platform handling one request. */
export function TraceCard() {
  const reduce = usePrefersReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const t = window.setInterval(() => setTick((n) => (n + 1) % (events.length + HOLD_TICKS)), TICK_MS);
    return () => window.clearInterval(t);
  }, [reduce]);

  const shown = reduce ? events.length : Math.min(tick + 1, events.length);
  const complete = shown === events.length;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-bg-elevated/90 shadow-card backdrop-blur">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="flex gap-1" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-surface-3" />
            <span className="size-2.5 rounded-full bg-surface-3" />
            <span className="size-2.5 rounded-full bg-surface-3" />
          </span>
          <span className="ml-2 font-mono text-xs text-subtle">ops-platform · request trace</span>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] text-subtle">
          <span aria-hidden="true" className={`size-1.5 rounded-full ${complete ? "bg-positive" : "bg-warn pulse-dot"}`} />
          {complete ? "resolved" : "processing"}
        </span>
      </div>
      <ol className="space-y-0.5 px-4 py-4 font-mono text-[0.78rem]" aria-label="Simplified event log for one client request">
        {events.map((e, i) => {
          const visible = i < shown;
          return (
            <li
              key={e.event}
              className={`flex items-center justify-between gap-4 rounded-md px-2 py-1 transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-20"}`}
            >
              <span className="flex items-center gap-2.5">
                <span aria-hidden="true" className={visible ? "text-positive" : "text-subtle"}>
                  {visible ? "✓" : "·"}
                </span>
                <span className="text-fg">{e.event}</span>
              </span>
              <span className="truncate text-subtle">{e.detail}</span>
            </li>
          );
        })}
      </ol>
      <div className="border-t border-line px-4 py-3">
        <Link
          href="/projects/ai-operations-platform/"
          className="group inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-fg"
        >
          Simplified trace of the flagship platform
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
