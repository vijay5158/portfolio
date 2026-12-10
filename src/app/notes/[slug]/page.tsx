import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";
import { EMPTY_PLACEHOLDER, getNotes, loadNote } from "@/lib/notes";
import { pageMetadata } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const notes = await getNotes();
  // `output: "export"` requires at least one page per dynamic route. With nothing published yet we
  // emit a placeholder that 404s; scripts/postbuild.mjs deletes it from `out/` so it never ships.
  return notes.length ? notes.map((n) => ({ slug: n.slug })) : [{ slug: EMPTY_PLACEHOLDER }];
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const notes = await getNotes();
  const note = notes.find((n) => n.slug === slug);
  if (!note) return {};
  return pageMetadata({
    title: note.title,
    description: note.summary,
    path: `/notes/${slug}/`,
    type: "article",
    publishedTime: note.date,
    noindex: note.status === "draft",
  });
}

export default async function NotePage({ params }: Params) {
  const { slug } = await params;
  const notes = await getNotes();
  if (!notes.some((n) => n.slug === slug)) notFound();
  const { Content, meta } = await loadNote(slug);

  return (
    <Container className="py-16 sm:py-24">
      <article className="mx-auto max-w-2xl">
        <Link href="/notes/" className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg">
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
          All notes
        </Link>
        <header className="mt-10 border-b border-line pb-8">
          <p className="font-mono text-xs text-subtle">
            <time dateTime={meta.date}>{meta.date}</time>
            {meta.tags.length ? ` · ${meta.tags.join(" · ")}` : null}
            {meta.status === "draft" ? <span className="ml-2 text-warn">draft · dev only</span> : null}
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-fg">{meta.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{meta.summary}</p>
        </header>
        <div className="prose-notes mt-10">
          <Content />
        </div>
      </article>
    </Container>
  );
}
