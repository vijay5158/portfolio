import Link from "next/link";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-fg">This page doesn&apos;t exist.</h1>
      <p className="mt-4 max-w-md text-muted">The link may be outdated, or the page may have moved.</p>
      <Link href="/" className="mt-8 inline-flex h-10 items-center rounded-lg bg-fg px-4 text-sm font-medium text-bg hover:bg-fg/85">
        Back to home
      </Link>
    </Container>
  );
}
