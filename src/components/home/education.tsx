import { GraduationCap, Trophy } from "lucide-react";
import { Section } from "@/components/ui/section";
import { education } from "@/data/profile";

export function Education() {
  return (
    <Section id="education" index="07" label="Education" title="Computer science foundation">
      <div className="reveal grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-[1.4fr_1fr]">
        <div className="flex gap-4 bg-bg p-6 sm:p-7">
          <GraduationCap className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
          <div>
            <h3 className="font-medium text-fg">{education.degree}</h3>
            <p className="mt-1 text-sm text-muted">
              {education.school}, {education.location}
            </p>
            <p className="mt-3 font-mono text-xs text-subtle">
              {education.period} · CGPA {education.cgpa}
            </p>
          </div>
        </div>
        <div className="flex gap-4 bg-bg p-6 sm:p-7">
          <Trophy className="mt-0.5 size-5 shrink-0 text-warn" aria-hidden="true" />
          <div>
            <h3 className="font-medium text-fg">Achievement</h3>
            <p className="mt-1 text-sm text-muted">{education.achievement}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
