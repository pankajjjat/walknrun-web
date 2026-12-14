import Link from "next/link";
import { Logo } from "@/components/logo";
import { branches, site } from "@/data/site";

const explore = [
  { href: "/treatments", label: "Treatments" },
  { href: "/services", label: "Services" },
  { href: "/programmes", label: "Programmes" },
  { href: "/about", label: "About us" },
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
    <footer className="bg-navy text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr_1.6fr]">
        <div>
          <Link href="/">
            <Logo className="h-12" variant="light" />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
            Advance neuro rehabilitation and physiotherapy across Gurugram, Noida and Bharatpur.
          </p>
          <div className="mt-6 flex gap-4">
            {Object.entries(site.socials).map(([key, href]) => (
              <a
                key={key}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-white/60 transition-colors hover:text-white"
              >
                {socialLabels[key] ?? key}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/50">Explore</p>
          <ul className="mt-4 space-y-2.5">
            {explore.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-white/80 transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/50">Care</p>
          <ul className="mt-4 space-y-2.5 text-sm text-white/80">
            {care.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/50">Branches</p>
          <ul className="mt-4 space-y-4">
            {branches.map((b) => (
              <li key={b.city} className="text-sm leading-relaxed text-white/60">
                <span className="font-medium text-white">{b.city}</span> · {b.state}
                <br />
                {b.address}, {b.pin}
                <br />
                <a href={b.phoneHref} className="whitespace-nowrap transition-colors hover:text-white">
                  {b.phone}
                </a>
              </li>
            ))}
          </ul>
          <a href={`mailto:${site.email}`} className="mt-5 inline-block text-sm font-medium transition-colors hover:text-accent">
            {site.email}
          </a>
        </div>
      </div>

      <div className="overflow-hidden" aria-hidden>
        <p className="mx-auto w-full max-w-6xl select-none whitespace-nowrap px-6 pt-10 text-[clamp(3rem,17vw,15rem)] font-semibold leading-[0.75] tracking-tighter text-white/[0.06]">
          WalkNRun
        </p>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 py-6 pb-24 text-xs text-white/50 md:flex-row md:items-center md:justify-between md:pb-6">
          <p>© {site.legalName}. All rights reserved.</p>
          <p className="font-mono uppercase tracking-widest">Gurugram · Noida · Bharatpur</p>
        </div>
      </div>
    </footer>
  );
}
