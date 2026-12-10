import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SystemDiagram } from "@/components/diagrams/system-diagram";
import { Section } from "@/components/ui/section";
import { TagList } from "@/components/ui/tag";
import { projects, type Project } from "@/data/projects";

function MetricRow({ project, limit = 4 }: { project: Project; limit?: number }) {
  if (!project.metrics.length) return null;
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
      {project.metrics.slice(0, limit).map((m) => (
        <div key={m.label}>
          <dt className="sr-only">{m.label}</dt>
          <dd>
            <span className="block font-mono text-2xl font-medium tracking-[-0.03em] text-fg tabular-nums">{m.value}</span>
            <span className="mt-1 block text-xs leading-snug text-subtle">{m.label}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function CaseStudyLink({ slug, label = "Read case study" }: { slug: string; label?: string }) {
  return (
    <Link
      href={`/projects/${slug}/`}
      className="group inline-flex items-center gap-1.5 text-sm font-medium text-fg"
    >
      {label}
      <ArrowRight className="size-4 text-accent transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-line bg-bg-elevated p-6 transition-colors hover:border-line-strong sm:p-7">
      <p className="eyebrow">{project.kicker}</p>
      <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-fg">
        <Link href={`/projects/${project.slug}/`} className="after:absolute after:inset-0 after:rounded-2xl">
          {project.name}
        </Link>
      </h3>
      <p className="mt-1 font-mono text-xs text-subtle">{project.context}</p>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{project.summary}</p>
      {project.metrics[0] ? (
        <p className="mt-5 flex items-baseline gap-2 border-t border-line pt-4">
          <span className="font-mono text-lg font-medium text-fg">{project.metrics[0].value}</span>
          <span className="text-xs text-subtle">{project.metrics[0].label}</span>
        </p>
      ) : null}
      {project.metricsNote ? <p className="mt-1 text-[0.7rem] leading-snug text-subtle">{project.metricsNote}</p> : null}
      <TagList items={project.stack.slice(0, 5)} className="mt-5" label={`${project.name} stack`} />
      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-fg" aria-hidden="true">
        Case study
        <ArrowRight className="size-4 text-accent transition-transform group-hover:translate-x-0.5" />
      </span>
    </article>
  );
}

export function Work() {
  const [flagship, radar, ...rest] = projects;
  if (!flagship || !radar) return null;

  return (
    <Section
      id="work"
      index="03"
      label="Selected work"
      title="Systems I designed and built"
      intro="Case studies with architecture, trade-offs and measured results. Company systems are shown at the level of design. No proprietary code or client data."
    >
      {/* Flagship */}
      <article aria-labelledby="flagship-title" className="reveal rounded-3xl border border-line bg-surface/40 p-2 sm:p-3">
        <div className="grid gap-8 p-5 sm:p-7 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
          <div>
            <p className="eyebrow text-accent">{flagship.kicker}</p>
            <h3 id="flagship-title" className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-fg sm:text-3xl">
              {flagship.title}
            </h3>
            <p className="mt-1.5 font-mono text-xs text-subtle">{flagship.context}</p>
            <p className="mt-5 text-base leading-relaxed text-muted">{flagship.summary}</p>
            <div className="mt-6">
              <CaseStudyLink slug={flagship.slug} label="Read the full case study" />
            </div>
          </div>
          <div className="flex flex-col justify-between gap-8">
            <MetricRow project={flagship} />
            <TagList items={flagship.stack} label={`${flagship.name} stack`} />
          </div>
        </div>
        <SystemDiagram id="ops" caption={flagship.diagramCaption} className="rounded-[1.1rem]" />
      </article>

      {/* Radar */}
      <article
        aria-labelledby="radar-title"
        className="reveal mt-6 grid gap-8 rounded-3xl border border-line bg-surface/40 p-6 sm:p-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12"
      >
        <div>
          <p className="eyebrow text-accent">{radar.kicker}</p>
          <h3 id="radar-title" className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-fg sm:text-3xl">
            {radar.title}
          </h3>
          <p className="mt-1.5 font-mono text-xs text-subtle">{radar.context}</p>
          <p className="mt-5 text-base leading-relaxed text-muted">{radar.summary}</p>
          <div className="mt-6">
            <CaseStudyLink slug={radar.slug} label="Explore the knowledge graph" />
          </div>
        </div>
        <div className="flex flex-col justify-between gap-8">
          <MetricRow project={radar} />
          <div className="rounded-xl border border-line bg-bg p-4">
            <p className="eyebrow">Design decision</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              <span className="text-fg">Beyond vector-only RAG.</span> Similarity search finds text that resembles a
              question. Relationship questions need entities and edges, and numerical questions need SQL. Retrieval and
              generation are scored separately, so each improvement can be attributed to a stage.
            </p>
          </div>
          <TagList items={radar.stack} label={`${radar.name} stack`} />
        </div>
      </article>

      {/* Others */}
      <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {rest.map((p) => (
          <li key={p.slug} className="reveal">
            <ProjectCard project={p} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
