import Image from "next/image";
import founder from "@/assets/photos/founder.jpg";
import { BranchGrid, CardGrid, CTASection, FeatureCard, PageHero, SectionHeader, SectionLabel } from "@/components/ui";
import { timeline, values } from "@/data/site";
import { team } from "@/data/team";

export const metadata = {
  title: "About us",
  description:
    "Walk N Run India is a multidisciplinary rehabilitation and physiotherapy centre serving Gurugram, Noida and Bharatpur since 2004.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Dedicated to restoring movement, rebuilding confidence."
        description="Walk N Run India believes rehabilitation is more than recovering from an illness or injury. It is about regaining independence, rebuilding confidence and returning to the activities that matter most."
      />

      {/* Story */}
      <section className="border-b border-line">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1fr_1.5fr] md:py-28">
          <div>
            <SectionLabel>Our story</SectionLabel>
            <figure className="mt-8 overflow-hidden rounded-xl border border-line">
              <Image
                src={founder}
                alt="Dr. Manoj Singh, founder of WalkNRun"
                sizes="(max-width: 768px) 100vw, 380px"
                placeholder="blur"
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <figcaption className="p-5">
                <p className="text-sm font-medium">Dr. Manoj Singh</p>
                <p className="mt-0.5 text-xs text-muted">Founder &amp; Director</p>
              </figcaption>
            </figure>
          </div>
          <div>
            <h2 className="text-balance text-3xl font-semibold tracking-tighter md:text-4xl">
              Established to make high-quality rehabilitation accessible.
            </h2>
            <p className="mt-6 leading-relaxed text-muted">
              Walk N Run India was founded with a simple vision: rehabilitation should be
              accessible, compassionate and focused on long-term recovery. We understand that
              healing goes beyond treating symptoms. Recovery needs expert guidance, consistent
              support and a personalized approach at every stage.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              By combining clinical expertise, advanced rehabilitation techniques and
              patient-centred care, we help people recover with confidence and improve their
              quality of life. What began in 2004 as a single practice has grown into three
              super-specialty centres with in-patient facilities.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-line p-6">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Mission</p>
                <p className="mt-3 text-sm leading-relaxed">
                  To provide personalized, evidence-based rehabilitation and physiotherapy
                  services that help individuals restore mobility, improve function and achieve
                  greater independence.
                </p>
              </div>
              <div className="rounded-xl border border-line p-6">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Vision</p>
                <p className="mt-3 text-sm leading-relaxed">
                  To become a trusted leader in rehabilitation by delivering innovative,
                  patient-focused care that transforms lives and sets new standards in
                  rehabilitation excellence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-b border-line">
        <div className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
          <div>
            <SectionHeader label="Core values" title="What guides our care." />
          </div>
          <CardGrid className="mt-14">
            {values.map((v) => (
              <FeatureCard key={v.title} title={v.title} body={v.body} />
            ))}
          </CardGrid>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-b border-line">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1fr_1.6fr] md:py-28">
          <div>
            <SectionLabel>Our journey</SectionLabel>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Two decades of building rehabilitation in Rajasthan, Noida and Gurugram.
            </p>
          </div>
          <ol className="divide-y divide-line border-y border-line">
            {timeline.map((t) => (
              <li key={t.year} className="grid gap-2 py-5 sm:grid-cols-[110px_1fr]">
                <span className="font-mono text-xs text-muted">{t.year}</span>
                <span className="text-sm leading-relaxed">{t.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Team */}
      <section className="border-b border-line">
        <div className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
          <div>
            <SectionHeader label="Our team" title="Meet our experts." />
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m) => (
              <div key={m.name} className="group overflow-hidden rounded-xl border border-line transition-shadow hover:shadow-tint">
                <div className="overflow-hidden">
                  <Image
                    src={m.photo}
                    alt={m.name}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    placeholder="blur"
                    className="touch-unfilter aspect-[4/5] w-full object-cover object-top grayscale transition-[filter] duration-500 group-hover:grayscale-0"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-medium tracking-tight">{m.name}</h3>
                  <p className="mt-1 text-sm text-muted">{m.role}</p>
                  <p className="mt-3 font-mono text-xs uppercase tracking-widest text-muted">
                    {m.credentials}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Branches */}
      <section className="border-b border-line">
        <div className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
          <div>
            <SectionHeader label="Locations" title="Find us across India." />
          </div>
          <BranchGrid className="mt-14" />
        </div>
      </section>

      <CTASection />
    </>
  );
}
