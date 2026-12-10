# vijay5158.netlify.app

Personal engineering portfolio of **Vijay Jangra**, Senior Backend Engineer (Applied AI & Agentic Systems).

A fully static Next.js site with interactive architecture diagrams, detailed case studies and an MDX-based engineering notes section, deployed on Netlify.

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router), `output: "export"` (static HTML, no server) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4, CSS-first tokens in `src/app/globals.css` |
| Type | Geist Sans / Geist Mono (self-hosted via the `geist` package) |
| Icons | Lucide (+ inline SVG brand marks in `components/ui/icons.tsx`) |
| Theme | `next-themes`, dark by default, light mode toggle |
| Content | Typed data modules (`src/data`) + MDX notes (`src/content/notes`) |
| Animation | CSS + SVG only (scroll-driven reveals, SMIL packets); all disabled under `prefers-reduced-motion` |

## Local development

Requires Node 20.9+ (Node 22 recommended, see `.nvmrc`).

```bash
npm install
npm run dev        # http://localhost:3000 (draft notes are visible here)
npm run build      # static site -> out/
npm start          # serve out/ locally
```

### Quality checks

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # ESLint (next/core-web-vitals + typescript)
npm test            # smoke tests over out/ (run after build)
npm run check       # all of the above, in order
npm run check:links # verify every external link in out/ (network)
```

`npm test` checks the built site, not the source: every route exists, each page has exactly one `<h1>`, title, description, canonical URL and Open Graph image, every internal link and `#anchor` resolves, `target="_blank"` links carry `rel="noopener noreferrer"`, the sitemap only lists real pages, and no draft note ever ships.

## Project structure

```
src/
  app/                    routes (home, /projects/[slug], /notes, /notes/[slug]), sitemap, robots, manifest, icons
  components/
    home/                 one component per home section
    diagrams/             SystemDiagram (interactive architecture), KnowledgeGraph, MetricCompare/EvalFlow
    site/                 header, footer, theme toggle, mobile nav
    ui/                   Section, Container, ButtonLink, Tag
  content/notes/          MDX articles (`_template.mdx` is ignored)
  data/                   all site copy: profile, experience, projects, diagrams, skills, notes
  lib/                    notes loader, SEO helper, reduced-motion hook
scripts/                  postbuild cleanup, external link checker, OG image template/renderer
tests/                    node:test smoke tests over out/
```

## Editing content

All copy lives in `src/data/*.ts`. Components contain no personal data.

- **Profile, links, headline metrics, education:** `src/data/profile.ts`
- **Experience:** `src/data/experience.ts` (newest role first)
- **Case studies:** `src/data/projects.ts` (array order = page order; the first two are featured on the home page)
- **Architecture diagrams:** `src/data/diagrams.ts`. Nodes sit in a fixed `viewBox`, edges are auto-routed (or given an explicit SVG `d`), and `steps` power the "trace" walkthrough.
- **Skills:** `src/data/skills.ts`
- **Planned notes:** `src/data/notes.ts` (shown as "Planned", never linked)

### Publishing an engineering note

1. Copy `src/content/notes/_template.mdx` to `src/content/notes/<slug>.mdx`.
2. Fill in the exported `metadata` (`title`, `summary`, `date`, `tags`) and write the article in Markdown/MDX.
3. While `status: "draft"`, the note is visible only in `npm run dev`. Set `status: "published"` to ship it.
4. Remove the matching entry from `src/data/notes.ts` so it isn't also listed as planned.

Published notes appear on `/notes/`, on the home page and in `sitemap.xml` automatically.

> Static export requires at least one page per dynamic route. While no note is published, the build emits a placeholder `/notes/__no-notes__/` page and `scripts/postbuild.mjs` deletes it from `out/`.

## Deployment (Netlify)

`netlify.toml` defines everything. It overrides the old Create React App settings in the Netlify UI:

- Build command: `npm run build` (also runs `postbuild`)
- Publish directory: `out`
- Node 22, long-lived caching for `/_next/static/*`, baseline security headers

No Netlify Next.js runtime or plugin is needed, because the output is plain static files. Trailing-slash URLs (`/projects/ez-lab/`) map directly to `index.html` files, so no redirects are required. Unknown paths get the generated `404.html`.

To deploy: merge the `redesign` branch into `main`. Netlify builds from the repo as before. To preview first, push the branch and open a Netlify deploy preview, or run `npm run build && npm start` locally.

### Social image

`public/og.png` (1200×630) is rendered from `scripts/og/og.html`. After editing the template:

```bash
npx --yes -p playwright-core node scripts/og/render.mjs   # uses /usr/bin/google-chrome, or set CHROME_PATH
```

## Confidentiality

Company systems are described at the level of architecture and outcomes only. Diagrams are simplified, and the GraphRAG explorer uses fictional entities. No proprietary code, client data, credentials or internal APIs are included.
