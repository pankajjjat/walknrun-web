import pagesJson from "@/content/pages.json";

export type ContentImage = { src: string; alt: string; width: number; height: number };

export type ContentSection = {
  heading: string | null;
  level: number;
  paragraphs: string[];
  bullets: string[];
  images: ContentImage[];
};

export type ContentPage = { slug: string; title: string; sections: ContentSection[] };

export const contentPages = pagesJson.pages as ContentPage[];

export function getContentPage(slug: string) {
  return contentPages.find((p) => p.slug === slug);
}

export function introOf(page: ContentPage) {
  return page.sections.find((s) => !s.heading)?.paragraphs[0] ?? "";
}

export function headingId(heading: string) {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
