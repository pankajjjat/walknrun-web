import { CardGrid, CardLink, CTASection, PageHero } from "@/components/ui";
import { services } from "@/data/treatments";

export const metadata = {
  title: "Services",
  description:
    "Rehabilitation programmes at WalkNRun: neurological rehab, brain injury, paralysis, amputations, arthritis, orthopaedic rehab, joint mobilisation and therapeutic exercise.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Rehabilitation programmes."
        description="From acute injuries to long-term neurological recovery, our programmes combine hands-on therapy, exercise and technology-assisted rehabilitation."
      />
      <section className="border-b border-line">
        <div className="mx-auto w-full max-w-6xl px-6 py-16 md:py-20">
          <CardGrid>
            {services.map((s) => (
              <CardLink key={s.slug} href={`/services/${s.slug}`} title={s.title} body={s.summary} />
            ))}
          </CardGrid>
        </div>
      </section>
      <CTASection />
    </>
  );
}
