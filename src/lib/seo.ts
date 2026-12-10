import type { Metadata } from "next";
import { profile } from "@/data/profile";

const ogImage = { url: "/og.png", width: 1200, height: 630, alt: `${profile.name}, ${profile.role}` };

/**
 * Per-page metadata. Next.js replaces (not merges) nested objects like `openGraph`,
 * so every page builds the full set here to keep images and the large Twitter card.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  noindex?: boolean;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      title,
      description,
      siteName: profile.name,
      locale: "en_US",
      images: [ogImage],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage.url] },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}
