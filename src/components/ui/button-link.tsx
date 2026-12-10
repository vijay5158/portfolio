import Link from "next/link";
import type { ReactNode } from "react";
import { cn, isExternal } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-lg text-sm font-medium transition-colors duration-150 h-10 px-4 whitespace-nowrap";

const variants: Record<Variant, string> = {
  primary: "bg-fg text-bg hover:bg-fg/85",
  secondary: "border border-line-strong bg-surface text-fg hover:bg-surface-2 hover:border-line-strong",
  ghost: "text-muted hover:text-fg hover:bg-surface-2",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  "aria-label"?: string;
};

/** Link styled as a button. External links open in a new tab and say so to screen readers. */
export function ButtonLink({ href, children, variant = "secondary", className, ...rest }: Props) {
  const classes = cn(base, variants[variant], className);
  if (isExternal(href)) {
    const newTab = !href.startsWith("mailto:");
    return (
      <a
        href={href}
        className={classes}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        aria-label={rest["aria-label"] && newTab ? `${rest["aria-label"]} (opens in a new tab)` : rest["aria-label"]}
      >
        {children}
        {newTab && !rest["aria-label"] ? <span className="sr-only"> (opens in a new tab)</span> : null}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} aria-label={rest["aria-label"]}>
      {children}
    </Link>
  );
}

/** Inline text link with an underline that strengthens on hover. */
export function TextLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  const classes = cn(
    "text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-accent",
    className,
  );
  if (isExternal(href)) {
    const newTab = !href.startsWith("mailto:");
    return (
      <a href={href} className={classes} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
        {newTab ? <span className="sr-only"> (opens in a new tab)</span> : null}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
