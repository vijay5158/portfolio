import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { plannedNotes } from "@/data/notes";
import { getNotes } from "@/lib/notes";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const published = (await getNotes()).filter((n) => n.status === "published").length;
  return pageMetadata({
    title: "Engineering notes",
    description: `${published ? "Engineering notes" : "Planned engineering notes"} by Vijay Jangra on multi-agent systems with LangGraph, GraphRAG, retrieval evaluation and context engineering.`,
    path: "/notes/",
  });
}

export default async function NotesPage() {
  const notes = await getNotes();
  return (
    <Container className="py-16 sm:py-24">
      <header className="max-w-2xl">
        <p className="eyebrow">Engineering notes</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-fg sm:text-5xl">Notes on building AI systems</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          {notes.length ? "Long-form write-ups" : "Planned long-form write-ups"} on the engineering behind agents and
          retrieval systems: design decisions, trade-offs and measurements.
        </p>
      </header>

      <section aria-labelledby="published-heading" className="mt-16">
        <h2 id="published-heading" className="eyebrow">
          Published
        </h2>
        {notes.length ? (
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {notes.map((n) => (
              <li key={n.slug}>
                <Link href={`/notes/${n.slug}/`} className="group grid gap-2 py-6 sm:grid-cols-[1fr_auto] sm:gap-8">
                  <span>
                    <span className="block text-lg font-medium text-fg group-hover:underline group-hover:decoration-accent group-hover:underline-offset-4">
                      {n.title}
                      {n.status === "draft" ? <span className="ml-2 font-mono text-xs text-warn">draft · dev only</span> : null}
                    </span>
                    <span className="mt-1 block text-sm text-muted">{n.summary}</span>
                  </span>
                  <time dateTime={n.date} className="font-mono text-xs text-subtle">
                    {n.date}
                  </time>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 rounded-2xl border border-dashed border-line-strong p-6 text-sm text-muted">
            No articles are published yet. The first ones are planned below.
          </p>
        )}
      </section>

      <section aria-labelledby="planned-heading" className="mt-16">
        <h2 id="planned-heading" className="eyebrow">
          Planned
        </h2>
        <ol className="mt-4 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
          {plannedNotes.map((n) => (
            <li key={n.title} className="flex flex-col gap-2 bg-bg p-6 md:odd:last:col-span-2">
              <div className="flex flex-wrap gap-1.5">
                {n.tags.map((t) => (
                  <span key={t} className="font-mono text-[0.68rem] text-subtle">
                    #{t.toLowerCase().replace(/\s+/g, "-")}
                  </span>
                ))}
              </div>
              <p className="font-medium text-fg">{n.title}</p>
              <p className="text-sm leading-relaxed text-muted">{n.angle}</p>
            </li>
          ))}
        </ol>
      </section>
    </Container>
  );
}
