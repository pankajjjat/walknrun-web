import Link from "next/link";
import type { ReactNode } from "react";
import { branches, type Branch } from "@/data/site";

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
      <span className="h-px w-6 bg-accent" aria-hidden />
      {children}
    </p>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "inverse" | "ghost";
  external?: boolean;
  className?: string;
};

export function Button({ href, children, variant = "primary", external, className = "" }: ButtonProps) {
  const styles = {
    primary: "bg-accent text-white hover:bg-accent/90 shadow-[0_12px_28px_-14px_rgba(239,60,40,0.6)]",
    secondary: "border border-navy/15 bg-white text-navy hover:border-navy/35",
    inverse: "bg-white text-navy hover:bg-white/90",
    ghost: "border border-white/25 bg-transparent text-white hover:border-white/50",
  };
  const cls = `inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 text-sm font-semibold transition-all ${styles[variant]} ${className}`;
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
      className="group inline-flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-navy transition-colors hover:text-accent"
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
        <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-navy sm:text-4xl md:text-5xl">
          {title}
        </h2>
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
      className={`grid gap-4 sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

export function CardLink({ href, title, body }: { href: string; title: string; body: string }) {
  return (
    <Link
      href={href}
      className="group flex flex-col gap-3 rounded-2xl border border-line bg-background p-6 transition-all hover:-translate-y-0.5 hover:border-navy/15 hover:shadow-tint"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-display text-lg font-semibold tracking-tight text-navy">{title}</h3>
        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-soft text-navy transition-colors group-hover:bg-accent group-hover:text-white">
          <Arrow />
        </span>
      </div>
      <p className="text-sm leading-relaxed text-muted">{body}</p>
    </Link>
  );
}

export function FeatureCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-line bg-background p-8 transition-shadow hover:shadow-soft">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
        <span className="dot" aria-hidden />
      </span>
      <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-navy">{title}</h3>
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
    <section className="hero-soft border-b border-line">
      <div className="relative mx-auto w-full max-w-6xl px-6 pt-16 pb-12 md:pt-24 md:pb-20">
        <SectionLabel>{eyebrow}</SectionLabel>
        <h1 className="mt-5 max-w-3xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-navy sm:text-5xl md:text-6xl">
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
    <section className="relative overflow-hidden bg-navy text-white">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden
      />
      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-20 md:flex-row md:items-end md:justify-between md:py-24">
        <div>
          <p className="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-white/60">
            <span className="h-px w-6 bg-accent" aria-hidden />
            Get in touch
          </p>
          <h2 className="mt-5 max-w-xl text-balance text-4xl font-semibold tracking-tight md:text-5xl">
            {title}
          </h2>
          <p className="mt-4 max-w-lg text-white/60">{description}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href="/contact">Book an assessment</Button>
          <Button href="https://wa.me/919211334887" external variant="ghost">
            WhatsApp us
          </Button>
        </div>
      </div>
    </section>
  );
}

export function BranchCard({ branch }: { branch: Branch }) {
  return (
    <div className="flex flex-col rounded-2xl border border-line bg-background p-6 transition-all hover:-translate-y-0.5 hover:shadow-tint">
      <div className="flex items-baseline justify-between">
        <h3 className="font-display text-lg font-semibold tracking-tight text-navy">{branch.city}</h3>
        <span className="font-mono text-xs uppercase tracking-widest text-muted">{branch.state}</span>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        {branch.address}
        <br />
        PIN {branch.pin}
      </p>
      <div className="mt-auto flex items-center justify-between pt-6">
        <a href={branch.phoneHref} className="whitespace-nowrap text-sm font-semibold text-navy hover:text-accent">
          {branch.phone}
        </a>
        <a
          href={branch.maps}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-1.5 text-sm text-muted hover:text-navy"
        >
          Maps <Arrow className="transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>
    </div>
  );
}
