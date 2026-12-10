import { Section } from "@/components/ui/section";
import { skillGroups } from "@/data/skills";

export function Expertise() {
  return (
    <Section
      id="expertise"
      index="05"
      label="Expertise"
      title="Technical depth, by area"
      intro="Grouped by where I use them, from agents and retrieval down to infrastructure."
    >
      <dl className="reveal divide-y divide-line border-y border-line">
        {skillGroups.map((g) => (
          <div key={g.name} className="grid gap-3 py-5 sm:grid-cols-[220px_1fr] sm:gap-8">
            <dt>
              <span className="block text-sm font-medium text-fg">{g.name}</span>
              <span className="mt-0.5 block font-mono text-xs text-subtle">{g.note}</span>
            </dt>
            <dd>
              <ul className="flex flex-wrap gap-x-1.5 gap-y-2" aria-label={g.name}>
                {g.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-line bg-surface px-2.5 py-1 text-sm text-muted transition-colors hover:border-line-strong hover:text-fg"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
