import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { impactMetrics } from "@/data/profile";

export function Impact() {
  return (
    <Section
      id="impact"
      index="01"
      label="Impact"
      title="Results measured in production"
      intro="Results from systems I designed and shipped. Each one links to the work behind it."
    >
      <ul className="reveal grid overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3" style={{ gap: "1px" }}>
        {impactMetrics.map((m) => (
          <li key={m.label} className="bg-bg">
            <Link href={m.href ?? "/#work"} className="group flex h-full flex-col justify-between gap-8 p-6 transition-colors hover:bg-surface sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <p className="font-mono text-[2.1rem] leading-none font-medium tracking-[-0.04em] text-fg tabular-nums sm:text-[2.4rem]">
                  {m.value}
                </p>
                <ArrowUpRight
                  className="size-4 text-subtle opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100 group-focus-visible:opacity-100"
                  aria-hidden="true"
                />
              </div>
              <div>
                <p className="text-sm font-medium text-fg">{m.label}</p>
                <p className="mt-1 text-sm text-subtle">{m.context}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
