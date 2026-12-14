import Link from "next/link";
import type { ReactNode } from "react";
import { branches, type Branch } from "@/data/site";

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted">
      <span className="dot" aria-hidden />
      {children}
    </p>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "inverse";
  external?: boolean;
  className?: string;
};

export function Button({ href, children, variant = "primary", external, className = "" }: ButtonProps) {
  const styles = {
    primary: "bg-ink text-white hover:bg-ink/80",
    secondary: "border border-line bg-background text-ink hover:border-ink/40",
    inverse: "bg-white text-ink hover:bg-white/85",
  };
  const cls = `inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 text-sm font-medium transition-colors ${styles[variant]} ${className}`;
  if (external) {
    return (
      <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className={`h-3.5 w-3.5 ${className}`}>
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium text-ink transition-colors"
    >
      {children}
      <Arrow className="transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

export function SectionHeader({
  label,
  title,
  action,
}: {
  label: string;
  title: string;
  action?: { href: string; label: string };
}) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-xl">
        <SectionLabel>{label}</SectionLabel>
        <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tighter sm:text-4xl md:text-5xl">{title}</h2>
      </div>
      {action ? <ArrowLink href={action.href}>{action.label}</ArrowLink> : null}
    </div>
  );
}

export function CardGrid({
  children,
  columns = 3,
  className = "",
}: {
  children: ReactNode;
  columns?: 2 | 3;
  className?: string;
}) {
  return (
    <div
      className={`grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 ${
        columns === 3 ? "lg:grid-cols-3" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function CardLink({ href, title, body }: { href: string; title: string; body: string }) {
  return (
    <Link
      href={href}
      className="group flex flex-col gap-3 bg-background p-6 transition-[background-color,box-shadow] hover:bg-soft hover:shadow-tint"
    >
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-medium tracking-tight">{title}</h3>
        <Arrow className="shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
      </div>
      <p className="text-sm leading-relaxed text-muted">{body}</p>
    </Link>
  );
}

export function FeatureCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="bg-background p-8">
      <span className="dot" aria-hidden />
      <h3 className="mt-4 font-medium tracking-tight">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">{body}</p>
    </div>
  );
}

export function BranchGrid({ className = "" }: { className?: string }) {
  return (
    <div className={`grid gap-4 md:grid-cols-3 ${className}`}>
      {branches.map((b) => (
        <BranchCard key={b.city} branch={b} />
      ))}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="hero-grid absolute inset-0" aria-hidden />
      <div className="relative mx-auto w-full max-w-6xl px-6 pt-16 pb-12 md:pt-28 md:pb-20">
        <SectionLabel>{eyebrow}</SectionLabel>
        <h1 className="mt-5 max-w-3xl text-balance text-4xl font-semibold leading-[1.02] tracking-tighter sm:text-5xl md:text-6xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{description}</p>
        ) : null}
      </div>
    </section>
  );
}

export function CTASection({
  title = "Start your recovery today.",
  description = "Don't wait for pain to settle on its own. Book an assessment at Gurugram, Noida or Bharatpur, or talk to our team first.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-20 md:flex-row md:items-end md:justify-between md:py-24">
        <div>
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-white/60">
            <span className="dot" aria-hidden />
            Get in touch
          </p>
          <h2 className="mt-5 max-w-xl text-balance text-4xl font-semibold tracking-tighter md:text-5xl">
            {title}
          </h2>
          <p className="mt-4 max-w-lg text-white/60">{description}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href="/contact" variant="inverse">
            Book an assessment
          </Button>
          <Button
            href="https://wa.me/919211334887"
            external
            variant="secondary"
            className="border-white/20 bg-transparent text-white hover:border-white/50"
          >
            WhatsApp us
          </Button>
        </div>
      </div>
    </section>
  );
}

export function BranchCard({ branch }: { branch: Branch }) {
  return (
    <div className="flex flex-col rounded-xl border border-line bg-background p-6 transition-[border-color,box-shadow] hover:border-ink/25 hover:shadow-tint">
      <div className="flex items-baseline justify-between">
        <h3 className="text-lg font-semibold tracking-tight">{branch.city}</h3>
        <span className="font-mono text-xs uppercase tracking-widest text-muted">{branch.state}</span>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        {branch.address}
        <br />
        PIN {branch.pin}
      </p>
      <div className="mt-auto flex items-center justify-between pt-6">
        <a href={branch.phoneHref} className="text-sm font-medium hover:text-accent">
          {branch.phone}
        </a>
        <a
          href={branch.maps}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink"
        >
          Maps <Arrow className="transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>
    </div>
  );
}
