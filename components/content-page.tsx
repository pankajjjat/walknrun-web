import Image from "next/image";
import Link from "next/link";
import { CTASection } from "@/components/ui";
import { headingId, type ContentPage, type ContentSection } from "@/lib/pages";

function Section({ section }: { section: ContentSection }) {
  return (
    <div className="mt-12 first:mt-0">
      {section.heading ? (
        section.level <= 2 ? (
          <h2
            id={headingId(section.heading)}
            className="scroll-mt-24 text-2xl font-semibold tracking-tight md:text-3xl"
          >
            {section.heading}
          </h2>
        ) : (
          <h3 className="text-lg font-semibold tracking-tight">{section.heading}</h3>
        )
      ) : null}
      {section.paragraphs.map((p, i) => (
        <p key={i} className="mt-4 leading-relaxed text-muted">
          {p}
        </p>
      ))}
      {section.bullets.length > 0 ? (
        <ul className="mt-4 space-y-2.5">
          {section.bullets.map((b, i) => (
            <li key={i} className="flex gap-3 text-muted">
              <span className="dot mt-2.5 shrink-0" aria-hidden />
              <span className="leading-relaxed">{b}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {section.images.map((img, i) => (
        <div key={`${img.src}-${i}`} className="mt-6 overflow-hidden rounded-xl border border-line">
          <Image
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            sizes="(max-width: 1024px) 100vw, 768px"
            className="w-full"
          />
        </div>
      ))}
    </div>
  );
}

export function ContentPageView({ page }: { page: ContentPage }) {
  const intro = page.sections.find((s) => !s.heading);
  const body = page.sections.filter((s) => s !== intro);
  const toc = page.sections.filter((s) => s.heading && s.level <= 2);
  const lead = intro?.images[0];

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="hero-soft absolute inset-0" aria-hidden />
        <div className="relative mx-auto w-full max-w-6xl px-6 pt-12 pb-12 md:pt-20">
          <nav aria-label="Breadcrumb" className="font-mono text-xs uppercase tracking-widest text-muted">
            <Link href="/" className="transition-colors hover:text-ink">
              Home
            </Link>{" "}
            / <span className="text-ink">{page.title}</span>
          </nav>
          <h1 className="mt-8 max-w-4xl text-balance text-4xl font-semibold leading-[1.05] tracking-tighter sm:text-5xl md:text-6xl">
            {page.title}
          </h1>
          {intro?.paragraphs.length ? (
            <div className="mt-6 max-w-2xl space-y-3">
              {intro.paragraphs.slice(0, 2).map((p, i) => (
                <p key={i} className="text-lg leading-relaxed text-muted">
                  {p}
                </p>
              ))}
            </div>
          ) : null}
          {lead ? (
            <div className="mt-10 overflow-hidden rounded-xl border border-line">
              <Image
                src={lead.src}
                alt={lead.alt}
                width={lead.width}
                height={lead.height}
                sizes="(max-width: 1152px) 100vw, 1152px"
                priority
                className="max-h-[420px] w-full object-cover"
              />
            </div>
          ) : null}
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-16 md:py-20 lg:grid-cols-[240px_1fr]">
          {toc.length > 0 ? (
            <aside className="hidden lg:block">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted">
                On this page
              </p>
              <nav className="mt-4 border-l border-line">
                {toc.map((s) => (
                  <a
                    key={s.heading}
                    href={`#${headingId(s.heading!)}`}
                    className="block border-l-2 border-transparent py-1.5 pl-4 text-sm text-muted transition-colors hover:border-ink hover:text-ink"
                  >
                    {s.heading}
                  </a>
                ))}
              </nav>
            </aside>
          ) : null}
          <div className="max-w-3xl">
            {body.map((s, i) => (
              <Section key={i} section={s} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
