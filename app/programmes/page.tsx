import { CardGrid, CardLink, CTASection, PageHero } from "@/components/ui";
import { contentPages, introOf } from "@/lib/pages";

export const metadata = {
  title: "Programmes",
  description:
    "Rehabilitation programmes, clinics and speciality care at WalkNRun: neuro rehabilitation, physiotherapy, wellness, technology-assisted rehab, rehab tourism and more.",
};

export default function ProgrammesPage() {
  const sorted = [...contentPages].sort((a, b) => a.title.localeCompare(b.title));
  return (
    <>
      <PageHero
        eyebrow="Programmes"
        title="Rehabilitation, wellness & speciality care."
        description={`${sorted.length} programmes and clinics – from neuro rehabilitation and physiotherapy to wellness, advanced technology and rehab tourism.`}
      />
      <section className="border-b border-line">
        <div className="mx-auto w-full max-w-6xl px-6 py-16 md:py-20">
          <CardGrid>
            {sorted.map((p) => {
              const intro = introOf(p);
              return (
                <CardLink
                  key={p.slug}
                  href={`/${p.slug}`}
                  title={p.title}
                  body={intro ? (intro.length > 130 ? intro.slice(0, 130) + "…" : intro) : "Read more about this programme."}
                />
              );
            })}
          </CardGrid>
        </div>
      </section>
      <CTASection />
    </>
  );
}
