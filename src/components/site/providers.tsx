"use client";

import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";

/**
 * Animation is CSS/SVG only (no animation library) and every animation is disabled under
 * `prefers-reduced-motion` — see globals.css and lib/use-reduced-motion.ts.
 */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
      {children}
    </ThemeProvider>
  );
}
