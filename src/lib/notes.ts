import fs from "node:fs";
import path from "node:path";

/**
 * Engineering notes live in `src/content/notes/<slug>.mdx` and export their own metadata:
 *
 *   export const metadata = { title, summary, date: "2027-01-15", tags: [], status: "published" }
 *
 * Only `status: "published"` notes are built in production. Drafts render in `next dev` so they
 * can be previewed, and never appear in the production build, sitemap or listings.
 * Files starting with "_" (templates) are ignored entirely.
 */
export type NoteStatus = "published" | "draft";

export type NoteMeta = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  tags: string[];
  status: NoteStatus;
};

/** Placeholder slug used only to satisfy static export when no notes are published. */
export const EMPTY_PLACEHOLDER = "__no-notes__";

const NOTES_DIR = path.join(process.cwd(), "src", "content", "notes");
const showDrafts = process.env.NODE_ENV === "development";

function noteSlugs() {
  if (!fs.existsSync(NOTES_DIR)) return [];
  return fs
    .readdirSync(NOTES_DIR)
    .filter((f) => f.endsWith(".mdx") && !f.startsWith("_"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export async function loadNote(slug: string) {
  const mod = (await import(`@/content/notes/${slug}.mdx`)) as {
    default: React.ComponentType;
    metadata: Omit<NoteMeta, "slug">;
  };
  return { Content: mod.default, meta: { ...mod.metadata, slug } as NoteMeta };
}

export async function getNotes(): Promise<NoteMeta[]> {
  const all = await Promise.all(noteSlugs().map(async (slug) => (await loadNote(slug)).meta));
  return all
    .filter((n) => n.status === "published" || showDrafts)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}
