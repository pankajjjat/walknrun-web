import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CareDetail } from "@/components/care-detail";
import { services } from "@/data/treatments";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return { title: "Service" };
  return { title: service.title, description: service.summary };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const related = services
    .filter((s) => s.slug !== service.slug)
    .slice(0, 4)
    .map((s) => ({ title: s.title, href: `/services/${s.slug}` }));

  return (
    <CareDetail
      kind="Service"
      label="Programme"
      indexHref="/services"
      title={service.title}
      summary={service.summary}
      focus={service.focus}
      related={related}
    />
  );
}
