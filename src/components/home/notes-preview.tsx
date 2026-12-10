import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { plannedNotes } from "@/data/notes";
import type { NoteMeta } from "@/lib/notes";

export function NotesPreview({ published }: { published: NoteMeta[] }) {
  return (
    <Section
      id="notes"
      index="06"
      label="Engineering notes"
      title="Writing on building AI systems"
      intro={
        published.length
          ? "Write-ups on the engineering behind the systems above."
          : "Write-ups on the engineering behind the systems above. The first articles are in the queue. Nothing below is published yet."
      }
      action={
        <Link href="/notes/" className="group inline-flex items-center gap-1.5 text-sm font-medium text-fg">
          All notes
          <ArrowRight className="size-4 text-accent transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      }
    >
      {published.length ? (
        <ul className="reveal mb-10 divide-y divide-line border-y border-line">
          {published.slice(0, 3).map((n) => (
            <li key={n.slug}>
              <Link href={`/notes/${n.slug}/`} className="group flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between">
                <span className="font-medium text-fg group-hover:underline group-hover:decoration-accent group-hover:underline-offset-4">{n.title}</span>
                <time dateTime={n.date} className="font-mono text-xs text-subtle">{n.date}</time>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
      <ol className="reveal grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
        {plannedNotes.slice(0, 6).map((n, i) => (
          <li key={n.title} className="flex flex-col gap-2 bg-bg p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</span>
              <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[0.65rem] tracking-wide text-subtle uppercase">
                Planned
              </span>
            </div>
            <p className="font-medium text-fg">{n.title}</p>
            <p className="text-sm leading-relaxed text-muted">{n.angle}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
