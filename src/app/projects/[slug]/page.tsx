import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { KnowledgeGraph } from "@/components/diagrams/knowledge-graph";
import { EvalFlow, MetricCompare } from "@/components/diagrams/metric-compare";
import { SystemDiagram } from "@/components/diagrams/system-diagram";
import { Container } from "@/components/ui/container";
import { TagList } from "@/components/ui/tag";
import { getProject, projects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}/`,
    type: "article",
  });
}

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-24 text-2xl font-semibold tracking-[-0.03em] text-fg">
      {children}
    </h2>
  );
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length]!;
  const isRadar = project.slug === "radar-graphrag";

  const toc = [
    { id: "problem", label: "Problem" },
    { id: "solution", label: "Solution" },
    { id: "architecture", label: "Architecture" },
    ...(isRadar ? [{ id: "graph", label: "Knowledge graph" }, { id: "results", label: "Results & evaluation" }] : []),
    ...(project.decisions.length ? [{ id: "decisions", label: "Key decisions" }] : []),
    ...(project.features?.length ? [{ id: "features", label: "Features" }] : []),
  ];

  return (
    <article>
      <header className="relative overflow-hidden border-b border-line">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid mask-radial" />
        <Container className="relative pt-10 pb-14 sm:pt-14 sm:pb-20">
          <Link href="/#work" className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg">
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
            All work
          </Link>
          <p className="eyebrow mt-10 text-accent">{project.kicker}</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-[-0.04em] text-fg sm:text-5xl">{project.title}</h1>
          <p className="mt-3 font-mono text-xs text-subtle">{project.context}</p>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">{project.summary}</p>
          <TagList items={project.stack} className="mt-7" label="Technology stack" />
          {project.links?.length ? (
            <ul className="mt-7 flex flex-wrap gap-2">
              {project.links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-3 text-sm font-medium text-fg transition-colors hover:bg-surface-2"
                  >
                    {l.label}
                    <ArrowUpRight className="size-3.5 text-subtle" aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
          {project.metrics.length ? (
            <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
              {project.metrics.map((m) => (
                <div key={m.label} className="bg-bg p-5">
                  <dt className="sr-only">{m.label}</dt>
                  <dd>
                    <span className="block font-mono text-2xl font-medium tracking-[-0.03em] text-fg tabular-nums sm:text-3xl">{m.value}</span>
                    <span className="mt-1.5 block text-xs leading-snug text-subtle">{m.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
          {project.metricsNote ? <p className="mt-3 text-xs text-subtle">{project.metricsNote}</p> : null}
        </Container>
      </header>

      {project.diagram ? (
        <Container className="pt-14 sm:pt-20">
          <SystemDiagram id={project.diagram} caption={project.diagramCaption} />
        </Container>
      ) : null}

      <Container className="grid gap-12 py-16 sm:py-24 lg:grid-cols-[200px_1fr] lg:gap-16">
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-24">
            <p className="eyebrow">On this page</p>
            <ul className="mt-4 space-y-2 border-l border-line">
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="-ml-px block border-l border-transparent pl-4 text-sm text-muted transition-colors hover:border-accent hover:text-fg">
                    {t.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="min-w-0 space-y-20">
          <section aria-labelledby="problem" className="max-w-3xl">
            <H2 id="problem">Problem</H2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
              {project.problem.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>

          <section aria-labelledby="solution" className="max-w-3xl">
            <H2 id="solution">Solution</H2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
              {project.solution.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>

          <section aria-labelledby="architecture">
            <H2 id="architecture">Architecture</H2>
            <ul className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {project.architecture.map((a, i) => (
                <li key={a.title} className="bg-bg p-5 sm:p-6">
                  <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 font-medium text-fg">{a.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{a.body}</p>
                </li>
              ))}
            </ul>
          </section>

          {isRadar ? (
            <>
              <section aria-labelledby="graph">
                <H2 id="graph">Knowledge graph, interactively</H2>
                <p className="mt-4 mb-6 max-w-3xl text-base leading-relaxed text-muted">
                  A vector-only pipeline would retrieve passages about &ldquo;warehouse automation&rdquo; and passages
                  about &ldquo;Lisbon&rdquo;, but the investor link sits in a third document that mentions neither.
                  Traversal joins them. The entities below are fictional; the walkthrough illustrates how Radar&apos;s
                  retrieval capabilities combine.
                </p>
                <KnowledgeGraph />
              </section>
              <section aria-labelledby="results" className="space-y-6">
                <H2 id="results">Results & evaluation</H2>
                <p className="max-w-3xl text-base leading-relaxed text-muted">
                  Lower is better for every metric below. Answer quality was evaluated with a custom LLM-as-a-judge
                  pipeline on a 100-question dataset.
                </p>
                <MetricCompare
                  items={[
                    { label: "Median retrieval latency", before: 313, after: 65, format: (v) => `${v} ms` },
                    { label: "Unsupported answer sentences", note: "Generation-side faithfulness", before: 7.1, after: 3.3, format: (v) => `${v}%` },
                    { label: "Indexing cost", note: "Relative to baseline (approx.)", before: 100, after: 55, format: (v) => (v === 100 ? "baseline" : "≈ 0.55×") },
                  ]}
                />
                <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
                  {[
                    ["~$0.003", "per query"],
                    ["100", "question evaluation set"],
                    ["LLM-as-a-judge", "retrieval and generation scored separately"],
                  ].map(([v, l]) => (
                    <div key={l} className="bg-bg p-5">
                      <dt className="sr-only">{l}</dt>
                      <dd>
                        <span className="block font-mono text-2xl font-medium text-fg">{v}</span>
                        <span className="mt-1 block text-xs text-subtle">{l}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
                <EvalFlow />
              </section>
            </>
          ) : null}

          {project.decisions.length ? (
            <section aria-labelledby="decisions">
              <H2 id="decisions">Key decisions</H2>
              <ol className="mt-6 space-y-px overflow-hidden rounded-2xl border border-line bg-line">
                {project.decisions.map((d, i) => (
                  <li key={d.title} className="grid gap-2 bg-bg p-5 sm:grid-cols-[40px_1fr] sm:p-6">
                    <span className="font-mono text-xs text-accent sm:pt-1">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="font-medium text-fg">{d.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted sm:text-base">{d.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          {project.features?.length ? (
            <section aria-labelledby="features">
              <H2 id="features">Features</H2>
              <TagList items={project.features} className="mt-6" label="Features" />
            </section>
          ) : null}

          <p className="max-w-3xl border-t border-line pt-6 text-xs leading-relaxed text-subtle">
            Architecture is simplified for public presentation. No proprietary code, client data, credentials or internal
            APIs are shown.
          </p>
        </div>
      </Container>

      <nav aria-label="Next case study" className="border-t border-line">
        <Container>
          <Link href={`/projects/${next.slug}/`} className="group flex items-center justify-between gap-6 py-10 sm:py-14">
            <span>
              <span className="eyebrow block">Next case study</span>
              <span className="mt-2 block text-2xl font-semibold tracking-[-0.03em] text-fg sm:text-3xl">{next.title}</span>
            </span>
            <ArrowRight className="size-6 shrink-0 text-accent transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </Container>
      </nav>
    </article>
  );
}
