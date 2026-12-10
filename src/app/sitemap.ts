import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { site } from "@/data/profile";
import { getNotes } from "@/lib/notes";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const notes = (await getNotes()).filter((n) => n.status === "published");
  const now = new Date();
  return [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...projects.map((p) => ({
      url: `${site.url}/projects/${p.slug}/`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${site.url}/notes/`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    ...notes.map((n) => ({ url: `${site.url}/notes/${n.slug}/`, lastModified: new Date(n.date), priority: 0.6 })),
  ];
}
