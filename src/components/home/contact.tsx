import { ArrowUpRight, Mail } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { profile } from "@/data/profile";
import { CopyEmail } from "./copy-email";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid mask-fade-b opacity-70" />
      <Container className="relative">
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-4 inline-flex items-center gap-2">
            <span className="text-accent">08</span>
            <span aria-hidden="true" className="h-px w-6 bg-line-strong" />
            <span>Contact</span>
          </p>
          <h2 id="contact-heading" className="text-4xl font-semibold tracking-[-0.04em] text-fg sm:text-5xl">
            Building something with LLMs that has to work?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            I&apos;m open to conversations about {profile.roles.join(", ").replace(/, ([^,]*)$/, " and $1")} roles, and
            selected freelance work. Email gets the fastest reply.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5">
            <ButtonLink href={`mailto:${profile.email}`} variant="primary">
              <Mail className="size-4" aria-hidden="true" />
              {profile.email}
            </ButtonLink>
            <CopyEmail email={profile.email} />
          </div>
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-2" aria-label="Elsewhere">
            <li>
              <ButtonLink href={profile.links.linkedin} variant="ghost">
                <LinkedInIcon className="size-4" />
                LinkedIn
              </ButtonLink>
            </li>
            <li>
              <ButtonLink href={profile.links.github} variant="ghost">
                <GitHubIcon className="size-4" />
                GitHub
              </ButtonLink>
            </li>
            <li>
              <ButtonLink href={profile.links.resume} variant="ghost">
                Resume
                <ArrowUpRight className="size-4 opacity-70" aria-hidden="true" />
              </ButtonLink>
            </li>
          </ul>
        </div>
      </Container>
    </section>
  );
}
