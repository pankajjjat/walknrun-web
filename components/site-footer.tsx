import Link from "next/link";
import { branches, site } from "@/data/site";
import { Logo } from "@/components/logo";

const explore = [
  { href: "/treatments", label: "Treatments" },
  { href: "/services", label: "Services" },
  { href: "/programmes", label: "Programmes" },
  { href: "/about", label: "About us" },
  { href: "/blog", label: "Blog" },
  { href: "/locations", label: "Locations" },
  { href: "/contact", label: "Contact" },
];

const care = [
  { href: "/neuro-rehabilitation", label: "Neuro rehabilitation" },
  { href: "/physiotherapy-clinics", label: "Orthopaedic physiotherapy" },
  { href: "/wellness-programme", label: "Wellness programme" },
  { href: "/our-technologies", label: "Rehabilitation technology" },
  { href: "/rehab-tourism", label: "Rehab tourism" },
];

const socialLabels: Record<string, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  youtube: "YouTube",
};

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-soft">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr_1.6fr]">
        <div>
          <Link href="/">
            <Logo className="h-12" />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            Advance neuro rehabilitation and physiotherapy across Gurugram, Noida and Bharatpur.
          </p>
          <div className="mt-6 flex gap-4">
            {Object.entries(site.socials).map(([key, href]) => (
              <a
                key={key}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-muted transition-colors hover:text-ink"
              >
                {socialLabels[key] ?? key}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Explore</p>
          <ul className="mt-4 space-y-2.5">
            {explore.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-ink/80 transition-colors hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Care</p>
          <ul className="mt-4 space-y-2.5 text-sm text-ink/80">
            {care.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Branches</p>
          <ul className="mt-4 space-y-4">
            {branches.map((b) => (
              <li key={b.city} className="text-sm leading-relaxed text-ink/80">
                <span className="font-medium text-ink">{b.city}</span> · {b.state}
                <br />
                {b.address}, {b.pin}
                <br />
                <a href={b.phoneHref} className="text-muted hover:text-ink">
                  {b.phone}
                </a>
              </li>
            ))}
          </ul>
          <a href={`mailto:${site.email}`} className="mt-5 inline-block text-sm font-medium hover:text-accent">
            {site.email}
          </a>
        </div>
      </div>

      <div className="overflow-hidden" aria-hidden>
        <p className="mx-auto w-full max-w-6xl select-none whitespace-nowrap px-6 pt-10 text-[clamp(3.5rem,17vw,15rem)] font-semibold leading-[0.75] tracking-tighter text-ink/[0.07]">
          WalkNRun
        </p>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 py-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <p>© {site.legalName}. All rights reserved.</p>
          <p className="font-mono uppercase tracking-widest">Gurugram · Noida · Bharatpur</p>
        </div>
      </div>
    </footer>
  );
}
