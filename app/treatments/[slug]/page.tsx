import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CareDetail } from "@/components/care-detail";
import { treatments } from "@/data/treatments";

export function generateStaticParams() {
  return treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/treatments/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const treatment = treatments.find((t) => t.slug === slug);
  if (!treatment) return { title: "Treatment" };
  return { title: treatment.title, description: treatment.summary };
}

export default async function TreatmentPage({ params }: PageProps<"/treatments/[slug]">) {
  const { slug } = await params;
  const treatment = treatments.find((t) => t.slug === slug);
  if (!treatment) notFound();

  const related = treatments
    .filter((t) => t.slug !== treatment.slug && t.group === treatment.group)
    .slice(0, 4)
    .map((t) => ({ title: t.title, href: `/treatments/${t.slug}` }));

  return (
    <CareDetail
      kind="Treatment"
      label={treatment.group}
      indexHref="/treatments"
      title={treatment.title}
      summary={treatment.summary}
      focus={treatment.focus}
      related={related}
    />
  );
}
