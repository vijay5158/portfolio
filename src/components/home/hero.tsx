import { ArrowUpRight, Mail } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { profile } from "@/data/profile";
import { TraceCard } from "./trace-card";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative overflow-hidden">
      {/* Blueprint grid + one soft accent glow. Decorative only. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid mask-radial" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: "radial-gradient(closest-side, var(--glow), transparent)" }}
      />
      <Container className="relative grid items-center gap-14 pt-14 pb-16 sm:pt-20 sm:pb-20 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 font-mono text-[0.7rem] text-muted">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-positive" />
            {profile.role} · {profile.company}
          </p>
          <h1 id="hero-heading" className="text-fg">
            <span className="block text-base font-medium text-muted sm:text-lg">{profile.name}</span>
            <span className="mt-3 block text-[2.5rem] leading-[1.05] font-semibold tracking-[-0.045em] sm:text-6xl lg:text-[3.9rem]">
              Agentic AI systems,{" "}
              <span className="text-muted">built to hold up in production.</span>
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Senior Backend Engineer with {profile.experienceYears} years of experience. I build multi-agent workflows, GraphRAG
            retrieval and event-driven distributed backends in Python, and own them end to end, from ingestion and state to
            evaluation.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-2.5">
            <ButtonLink href={profile.links.resume} variant="primary">
              View resume
              <ArrowUpRight className="size-4 opacity-70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/#work" variant="secondary">
              Selected work
            </ButtonLink>
            <span className="mx-1 hidden h-6 w-px bg-line-strong sm:block" aria-hidden="true" />
            <ButtonLink href={profile.links.github} variant="ghost" className="px-3" aria-label="GitHub profile">
              <GitHubIcon className="size-4" />
              <span className="sm:sr-only">GitHub</span>
            </ButtonLink>
            <ButtonLink href={profile.links.linkedin} variant="ghost" className="px-3" aria-label="LinkedIn profile">
              <LinkedInIcon className="size-4" />
              <span className="sm:sr-only">LinkedIn</span>
            </ButtonLink>
            <ButtonLink href={`mailto:${profile.email}`} variant="ghost" className="px-3" aria-label={`Email ${profile.email}`}>
              <Mail className="size-4" aria-hidden="true" />
              <span className="sm:sr-only">Email</span>
            </ButtonLink>
          </div>
          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-6">
            {[
              ["Experience", `${profile.experienceYears} years`],
              ["Focus", "Applied AI"],
              ["Core", "Python · FastAPI"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="eyebrow">{k}</dt>
                <dd className="mt-1.5 text-sm text-fg">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <TraceCard />
      </Container>
    </section>
  );
}
