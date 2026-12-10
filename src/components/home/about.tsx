import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/button-link";
import { profile } from "@/data/profile";

const principles = [
  {
    title: "Agents are distributed systems",
    body: "I design agent workflows the way I design backend services: explicit state, idempotent side effects, and narrow tools with clear contracts.",
  },
  {
    title: "Retrieval you can measure",
    body: "Hybrid search, graphs and reranking only count if you can show they helped. I evaluate retrieval and generation as separate stages.",
  },
  {
    title: "Backends that carry the product",
    body: "Multi-tenancy, RBAC, events, queues and real-time delivery: the unglamorous layer that decides whether an AI feature survives real traffic.",
  },
];

export function About() {
  return (
    <Section id="about" index="02" label="About" title="Backend engineer, deep in applied AI">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="reveal space-y-5 text-base leading-relaxed text-muted sm:text-lg">
          <p>
            I got into applied AI the practical way: I was the one responsible for making it work in production. Over{" "}
            {profile.experienceYears} years at EZ Works I went from shipping containerized microservices and a first
            production RAG pipeline, to designing a multi-tenant event-driven platform, to architecting the multi-agent
            system that now runs the client request lifecycle.
          </p>
          <p>
            My work sits where LLMs meet the rest of the stack: ingestion, state, queues, databases, permissions, and the
            evaluation that tells you whether a change made things better.
          </p>
          <p>
            I&apos;m interested in{" "}
            <span className="text-fg">
              Backend, Applied AI, AI Platform and Forward Deployed Engineering roles
            </span>
            , and in focused freelance work on agentic and retrieval systems.{" "}
            <TextLink href="/#contact">Get in touch</TextLink>.
          </p>
        </div>
        <ul className="reveal space-y-px overflow-hidden rounded-2xl border border-line bg-line">
          {principles.map((p, i) => (
            <li key={p.title} className="bg-bg p-6">
              <p className="font-mono text-xs text-accent">0{i + 1}</p>
              <p className="mt-2 font-medium text-fg">{p.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
