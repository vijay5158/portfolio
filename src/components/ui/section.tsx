import type { ReactNode } from "react";
import { Container } from "./container";
import { cn } from "@/lib/utils";

type SectionProps = {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
};

/** Page section with a mono index label ("02 / Impact") and an h2. */
export function Section({ id, index, label, title, intro, action, children, className }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={cn("relative py-16 sm:py-24", className)}>
      <Container>
        <div className="reveal mb-10 flex flex-col gap-5 sm:mb-14 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4 flex items-center gap-2">
              <span className="text-accent">{index}</span>
              <span aria-hidden="true" className="h-px w-6 bg-line-strong" />
              <span>{label}</span>
            </p>
            <h2 id={headingId} className="text-3xl font-semibold tracking-[-0.03em] text-fg sm:text-4xl">
              {title}
            </h2>
            {intro ? <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{intro}</p> : null}
          </div>
          {action ? <div className="shrink-0">{action}</div> : null}
        </div>
        {children}
      </Container>
    </section>
  );
}
