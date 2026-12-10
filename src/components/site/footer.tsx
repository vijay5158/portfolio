import { Container } from "@/components/ui/container";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { profile, site } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-6 py-10 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="text-muted">
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p>
            Next.js static site on Netlify ·{" "}
            <a
              href={site.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-line-strong underline-offset-4 hover:text-fg"
            >
              Source<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </div>
        <ul className="flex items-center gap-1" aria-label="Profiles">
          <li>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub (opens in a new tab)"
              className="inline-flex size-9 items-center justify-center rounded-lg transition-colors hover:bg-surface-2 hover:text-fg"
            >
              <GitHubIcon className="size-4" />
            </a>
          </li>
          <li>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn (opens in a new tab)"
              className="inline-flex size-9 items-center justify-center rounded-lg transition-colors hover:bg-surface-2 hover:text-fg"
            >
              <LinkedInIcon className="size-4" />
            </a>
          </li>
        </ul>
      </Container>
    </footer>
  );
}
