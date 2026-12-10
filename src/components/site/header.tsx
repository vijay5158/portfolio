import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { profile } from "@/data/profile";
import { MobileNav } from "./mobile-nav";
import { navItems } from "./nav-items";
import { ThemeToggle } from "./theme-toggle";

export function Monogram({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex size-7 items-center justify-center rounded-md border border-line-strong bg-surface font-mono text-[0.7rem] font-semibold tracking-tight text-fg ${className}`}
    >
      {profile.initials}
    </span>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/75 backdrop-blur-xl supports-[backdrop-filter]:bg-bg/60">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 rounded-md text-sm font-medium text-fg">
          <Monogram />
          <span>{profile.name}</span>
        </Link>
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-md px-3 py-2 text-sm text-muted transition-colors hover:text-fg"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <a
            href={profile.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 hidden h-9 items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-3 text-sm font-medium text-fg transition-colors hover:bg-surface-2 sm:inline-flex"
          >
            Resume
            <ArrowUpRight className="size-3.5 text-subtle" aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
