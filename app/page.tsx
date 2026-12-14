import Image from "next/image";
import Link from "next/link";
import heroTeam from "@/assets/photos/hero-team.jpg";
import teamWide from "@/assets/photos/team-wide.jpg";
import { PhotoMarquee, TextMarquee } from "@/components/marquee";
import { Arrow, ArrowLink, BranchGrid, Button, CardGrid, CardLink, CTASection, FeatureCard, SectionHeader, SectionLabel } from "@/components/ui";
import { treatmentGroups, services } from "@/data/treatments";
import { branches, journey, process, stats, whyUs } from "@/data/site";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="hero-soft absolute inset-0" aria-hidden />
        <div className="relative mx-auto w-full max-w-6xl px-6 pt-16 pb-12 md:pt-32">
          <SectionLabel>Advance neuro rehabilitation · Gurugram · Noida · Bharatpur</SectionLabel>
          <h1 className="mt-6 max-w-4xl text-balance text-4xl font-semibold leading-[1.02] tracking-tight text-navy sm:text-6xl md:text-7xl lg:text-8xl">
            Where recovery meets <span className="text-accent">innovation</span>.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">
            We go beyond treating injuries. Personalized rehabilitation programmes combine
            cutting-edge technology, expert care and evidence-based therapy to help you move,
            work and live independently again.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/contact">Book an assessment</Button>
            <Button href="/treatments" variant="secondary">
              Explore treatments
            </Button>
          </div>
          <div className="mt-14 overflow-hidden rounded-xl border border-line">
            <Image
              src={heroTeam}
              alt="The WalkNRun rehabilitation team at our centre"
              sizes="(max-width: 1152px) 100vw, 1152px"
              placeholder="blur"
              priority
              className="w-full"
            />
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-6xl px-6">
          <dl className="grid grid-cols-2 gap-6 rounded-2xl border border-line bg-white p-6 shadow-soft md:grid-cols-4 md:p-8">
            {stats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col items-center justify-center text-center"
              >
                <dt className="order-2 mt-2 text-sm font-medium">{s.label}</dt>
                <dd className="order-1">
                  <span className="block text-4xl font-semibold tracking-tight">{s.value}</span>
                  <span className="mt-1.5 block text-xs text-muted">{s.note}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <TextMarquee
        items={[
          "Neuro rehabilitation",
          "Orthopaedic physiotherapy",
          "Occupational therapy",
          "Gait training",
          "Paediatric rehabilitation",
          "Geriatric care",
          "Since 2004",
        ]}
      />

      {/* Conditions */}
      <section className="">
        <div className="mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:items-start lg:gap-16">
            <div className="max-w-lg">
              <SectionLabel>Do you need attention?</SectionLabel>
              <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-navy sm:text-4xl md:text-5xl">
                What condition are you dealing with?
              </h2>
              <p className="mt-5 leading-relaxed text-muted">
                Use the latest research in physical therapy to work better, play better - and
                spend more time on what really matters.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/contact">Talk to a specialist</Button>
                <Button href={branches[0].phoneHref} external variant="secondary">
                  Call {branches[0].phone}
                </Button>
              </div>
            </div>
            <div className="rounded-2xl border border-line bg-background p-2 shadow-soft sm:p-4">
              <div className="grid sm:grid-cols-2">
                {treatmentGroups.map((group) => (
                  <div key={group.label} className="p-2">
                    <p className="flex items-center justify-between px-3 pb-2 pt-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted">
                      {group.label}
                      <span className="text-muted/60">{group.items.length}</span>
                    </p>
                    <ul>
                      {group.items.map((t) => (
                        <li key={t.slug}>
                          <Link
                            href={`/treatments/${t.slug}`}
                            className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-soft hover:text-accent"
                          >
                            <span>{t.title}</span>
                            <Arrow className="shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About strip */}
      <section className="bg-soft">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1fr_1.5fr] md:py-28">
          <div>
            <SectionLabel>About WalkNRun</SectionLabel>
            <div className="mt-8 overflow-hidden rounded-xl border border-line">
              <Image
                src={teamWide}
                alt="The WalkNRun clinical team"
                sizes="(max-width: 768px) 100vw, 420px"
                placeholder="blur"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="flex items-baseline justify-between gap-4 p-5">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-muted">Since</p>
                  <p className="mt-1 text-3xl font-semibold tracking-tighter">2004</p>
                </div>
                <p className="max-w-[170px] text-xs leading-relaxed text-muted">
                  Three centres. One multidisciplinary team.
                </p>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-balance text-4xl font-semibold tracking-tighter md:text-5xl">
              Empowering recovery, restoring lives.
            </h2>
            <p className="mt-6 max-w-xl leading-relaxed text-muted">
              Walk N Run India is a multidisciplinary rehabilitation and physiotherapy centre
              delivering personalized, evidence-based care for people of all ages. Whether you
              are recovering from a neurological condition, an orthopaedic injury or surgery,
              our team builds the plan around your condition, lifestyle and goals.
            </p>
            <p className="mt-4 max-w-xl leading-relaxed text-muted">
              Our super-specialty centres in Gurugram, Noida and Bharatpur bring world-class
              physiotherapy and rehabilitation closer to home, with in-patient facilities and
              advanced technology-assisted recovery.
            </p>
            <ArrowLink href="/about">Our story</ArrowLink>
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="">
        <div className="mx-auto w-full max-w-6xl px-6 py-16 md:py-28">
          <SectionHeader
            label="Our journey"
            title="Two decades of recovery."
            action={{ href: "/about", label: "Full timeline" }}
          />
          <div className="relative mt-14">
            <div
              className="absolute bottom-0 left-[5px] top-1 w-px bg-line md:inset-x-0 md:bottom-auto md:right-1/4 md:top-[5px] md:h-px md:w-auto"
              aria-hidden
            />
            <ol className="grid gap-10 md:grid-cols-4 md:gap-8">
              {journey.map((j) => (
                <li key={j.year} className="relative pl-7 md:pl-0 md:pt-9">
                  <span
                    className="absolute left-0 top-0.5 h-3 w-3 rounded-full border-2 border-background bg-accent ring-1 ring-line md:top-[-1px]"
                    aria-hidden
                  />
                  <p className="font-mono text-xs text-muted">{j.year}</p>
                  <h3 className="mt-1.5 font-medium tracking-tight">{j.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{j.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-soft">
        <div className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
          <SectionHeader
            label="Programmes"
            title="Rehabilitation, built around you."
            action={{ href: "/services", label: "All services" }}
          />
          <CardGrid className="mt-14">
            {services.map((s) => (
              <CardLink key={s.slug} href={`/services/${s.slug}`} title={s.title} body={s.summary} />
            ))}
          </CardGrid>
        </div>
      </section>

      {/* Process */}
      <section className="">
        <div className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
          <div className="max-w-xl">
            <SectionLabel>The process</SectionLabel>
            <h2 className="mt-4 text-balance text-4xl font-semibold tracking-tighter md:text-5xl">
              Your journey to a better life starts here.
            </h2>
          </div>
          <ol className="mt-14 grid gap-px border-t border-line md:grid-cols-4">
            {process.map((step, i) => (
              <li key={step.title} className="border-b border-line py-8 pr-6 md:border-b-0 md:border-r md:pl-6 md:first:pl-0 md:last:border-r-0 md:last:pr-0">
                <div className="mb-6 overflow-hidden rounded-lg border border-line">
                  <Image
                    src={step.photo}
                    alt=""
                    sizes="(max-width: 768px) 100vw, 25vw"
                    placeholder="blur"
                    className="aspect-[16/10] w-full object-cover md:aspect-[4/5]"
                  />
                </div>
                <span className="font-mono text-xs text-muted">0{i + 1}</span>
                <h3 className="mt-4 font-medium tracking-tight">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why us */}
      <section className="bg-soft">
        <div className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
          <SectionHeader label="Why choose us" title="We help you achieve better health." />
          <CardGrid columns={2} className="mt-14">
            {whyUs.map((item) => (
              <FeatureCard key={item.title} title={item.title} body={item.body} />
            ))}
          </CardGrid>
        </div>
      </section>

      <PhotoMarquee />

      {/* Branches */}
      <section className="">
        <div className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
          <SectionHeader
            label="Locations"
            title="Three centres across India."
            action={{ href: "/locations", label: "All locations" }}
          />
          <BranchGrid className="mt-14" />
        </div>
      </section>

      <CTASection />
    </>
  );
}
