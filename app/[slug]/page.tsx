import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPageView } from "@/components/content-page";
import { contentPages, getContentPage, introOf } from "@/lib/pages";

export function generateStaticParams() {
  return contentPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = getContentPage(slug);
  if (!page) return { title: "Page" };
  const intro = introOf(page);
  return {
    title: page.title,
    description: intro ? intro.slice(0, 158) : page.title,
  };
}

export default async function ContentPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const page = getContentPage(slug);
  if (!page) notFound();
  return <ContentPageView page={page} />;
}
