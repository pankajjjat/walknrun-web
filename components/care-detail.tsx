import Link from "next/link";
import { Button, CTASection, SectionLabel } from "@/components/ui";
import { branches } from "@/data/site";

type Related = { title: string; href: string };

export function CareDetail({
  kind,
  label,
  indexHref,
  title,
  summary,
  focus,
  related,
}: {
  kind: "Treatment" | "Service";
  label: string;
  indexHref: string;
  title: string;
  summary: string;
  focus: string[];
  related: Related[];
}) {
  const centre = branches[0];
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="hero-soft absolute inset-0" aria-hidden />
        <div className="relative mx-auto w-full max-w-6xl px-6 pt-12 pb-12 md:pt-20">
          <nav aria-label="Breadcrumb" className="font-mono text-xs uppercase tracking-widest text-muted">
            <Link href="/" className="transition-colors hover:text-ink">
              Home
            </Link>{" "}
            /{" "}
            <Link href={indexHref} className="transition-colors hover:text-ink">
              {kind}s
            </Link>{" "}
            / <span className="text-ink">{title}</span>
          </nav>
          <div className="mt-10">
            <SectionLabel>{label}</SectionLabel>
          </div>
          <h1 className="mt-4 max-w-3xl text-balance text-4xl font-semibold leading-[1.02] tracking-tighter sm:text-5xl md:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{summary}</p>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.5fr_1fr] md:py-20">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">What your plan includes</h2>
            <ol className="mt-8 divide-y divide-line border-y border-line">
              {focus.map((item, i) => (
                <li key={item} className="flex items-baseline gap-6 py-4">
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                  <span className="text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted">
              Every programme begins with an assessment. Your therapist will discuss the plan,
              expected duration and goals with you before starting, and adjust it as you progress.
            </p>
          </div>
          <aside className="h-fit rounded-xl border border-line bg-soft p-6">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Book an assessment</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Talk to our team at any centre and we will find the right starting point for you.
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <Button href="/contact">Book an appointment</Button>
              <Button href={centre.phoneHref} external variant="secondary">
                Call {centre.phone}
              </Button>
            </div>
            <p className="mt-4 text-xs text-muted">Gurugram · Noida · Bharatpur</p>
          </aside>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="border-b border-line">
          <div className="mx-auto w-full max-w-6xl px-6 py-16">
            <h2 className="text-2xl font-semibold tracking-tight">Related {kind.toLowerCase()}s</h2>
            <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => (
                <Link
                  key={r.href}
                  href={r.href}
                  className="bg-background p-5 text-sm font-medium transition-colors hover:bg-soft hover:text-accent"
                >
                  {r.title}
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CTASection />
    </>
  );
}
