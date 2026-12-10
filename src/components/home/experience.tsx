import { ChevronDown } from "lucide-react";
import { Section } from "@/components/ui/section";
import { TagList } from "@/components/ui/tag";
import { experience } from "@/data/experience";

/** Months between two ISO months ("2023-09"), inclusive. Open-ended roles count to the build date. */
function months(start: string, end?: string) {
  const [sy, sm] = start.split("-").map(Number) as [number, number];
  const now = new Date();
  const [ey, em] = end ? (end.split("-").map(Number) as [number, number]) : [now.getFullYear(), now.getMonth() + 1];
  return (ey - sy) * 12 + (em - sm) + 1;
}

function Progression() {
  const ez = experience[0];
  if (!ez) return null;
  const roles = [...ez.roles].reverse();
  const total = roles.reduce((sum, r) => sum + months(r.start, r.end), 0);
  return (
    <div className="reveal mb-12 rounded-2xl border border-line bg-bg-elevated p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="eyebrow">Career progression · {ez.name.replace(" Pvt. Ltd.", "")}</p>
        <p className="font-mono text-xs text-subtle">{ez.period}</p>
      </div>
      {/* Mobile: stacked rows with proportional bars. sm+: one segmented track. */}
      <ol className="mt-5 flex flex-col gap-4 sm:flex-row sm:gap-1" aria-label="Roles at EZ Works, oldest first">
        {roles.map((r, i) => {
          const m = months(r.start, r.end);
          const longest = Math.max(...roles.map((x) => months(x.start, x.end)));
          return (
            <li
              key={r.title}
              className="min-w-0 sm:[flex:var(--grow)_1_0%]"
              style={{ "--grow": m, "--pct": `${(m / longest) * 100}%` } as React.CSSProperties}
            >
              <div
                className={`h-1.5 w-[var(--pct)] rounded-full sm:w-full ${i === roles.length - 1 ? "bg-accent" : i === 1 ? "bg-accent/60" : "bg-accent/30"}`}
              />
              <p className="mt-2.5 text-sm font-medium text-fg sm:mt-3 sm:truncate">{r.title}</p>
              <p className="font-mono text-[0.68rem] text-subtle sm:truncate">
                {r.period} · {m} mo
              </p>
            </li>
          );
        })}
      </ol>
      <p className="sr-only">{`Three roles over ${total} months.`}</p>
    </div>
  );
}

export function Experience() {
  return (
    <Section
      id="experience"
      index="04"
      label="Experience"
      title="From junior to senior in 28 months"
      intro="From junior engineer to senior engineer at EZ Works, with ownership growing from services to platforms to the AI systems that run operations."
    >
      <Progression />
      <div className="space-y-16">
        {experience.map((company) => (
          <div key={company.name} className="reveal grid gap-6 md:grid-cols-[220px_1fr] md:gap-10">
            <div className="md:sticky md:top-24 md:self-start">
              <h3 className="font-semibold text-fg">{company.name}</h3>
              <p className="mt-1 text-sm text-subtle">{company.location}</p>
              <p className="mt-0.5 font-mono text-xs text-subtle">{company.period}</p>
            </div>
            <ol className="relative space-y-10 border-l border-line pl-7">
              {company.roles.map((role, i) => (
                <li key={role.title} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute top-1.5 -left-[33px] size-2.5 rounded-full border-2 border-bg ${i === 0 ? "bg-accent" : "bg-line-strong"}`}
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h4 className="text-lg font-medium text-fg">{role.title}</h4>
                    <p className="font-mono text-xs text-subtle">
                      <time dateTime={role.start}>{role.period.split(" — ")[0]}</time>
                      {" — "}
                      {role.end ? <time dateTime={role.end}>{role.period.split(" — ")[1]}</time> : "Present"}
                    </p>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">{role.summary}</p>
                  {role.highlights.length > 1 ? (
                    <details className="group mt-3">
                      <summary className="inline-flex cursor-pointer list-none items-center gap-1 rounded-md text-sm font-medium text-fg [&::-webkit-details-marker]:hidden">
                        <span className="group-open:hidden">Show {role.highlights.length} highlights</span>
                        <span className="hidden group-open:inline">Hide highlights</span>
                        <ChevronDown className="size-4 text-subtle transition-transform group-open:rotate-180" aria-hidden="true" />
                      </summary>
                      <ul className="mt-3 space-y-2">
                        {role.highlights.map((h) => (
                          <li key={h} className="flex gap-3 text-sm leading-relaxed text-muted">
                            <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-line-strong" />
                            {h}
                          </li>
                        ))}
                      </ul>
                    </details>
                  ) : null}
                  <TagList items={role.stack} className="mt-4" label={`${role.title} stack`} />
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </Section>
  );
}
