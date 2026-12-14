import { CardGrid, CardLink, CTASection, PageHero } from "@/components/ui";
import { treatmentGroups } from "@/data/treatments";

export const metadata = {
  title: "Treatments",
  description:
    "Physiotherapy and neuro rehabilitation for neck, shoulder, back, knee, hip, elbow, hand, foot and ankle pain, plus hemiplegia, paraplegia, diplegia, monoplegia and quadriplegia.",
};

export default function TreatmentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Treatments"
        title="Conditions we treat."
        description="Orthopaedic and neurological rehabilitation programmes, each starting with an assessment and built around your goals."
      />
      <section className="border-b border-line">
        <div className="mx-auto w-full max-w-6xl space-y-16 px-6 py-16 md:py-20">
          {treatmentGroups.map((group) => (
            <div key={group.label}>
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">{group.label}</h2>
              <CardGrid className="mt-6">
                {group.items.map((t) => (
                  <CardLink
                    key={t.slug}
                    href={`/treatments/${t.slug}`}
                    title={t.title}
                    body={t.summary}
                  />
                ))}
              </CardGrid>
            </div>
          ))}
        </div>
      </section>
      <CTASection />
    </>
  );
}
