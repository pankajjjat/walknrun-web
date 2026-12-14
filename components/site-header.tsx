"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/logo";
import { branches } from "@/data/site";

const nav = [
  { href: "/treatments", label: "Treatments" },
  { href: "/services", label: "Services" },
  { href: "/programmes", label: "Programmes" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center" onClick={() => setOpen(false)}>
          <Logo className="h-10" />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full px-3.5 py-2 text-sm transition-colors hover:bg-soft ${
                pathname === item.href || pathname.startsWith(item.href + "/")
                  ? "font-medium text-ink"
                  : "text-muted hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link
            href="/contact"
            className="inline-flex h-9 items-center whitespace-nowrap rounded-full bg-accent px-4 text-sm font-semibold text-white shadow-[0_10px_24px_-14px_rgba(239,60,40,0.7)] transition-colors hover:bg-accent/90"
          >
            Book now
          </Link>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden>
            {open ? (
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            ) : (
              <path d="M2 5h12M2 11h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="h-[calc(100svh-4rem)] overflow-y-auto border-t border-line bg-background md:hidden"
        >
          <nav className="mx-auto flex h-full w-full max-w-6xl flex-col px-6 py-4" aria-label="Mobile">
            <div className="flex-1">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-line/70 py-4 text-lg last:border-0"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 pb-5">
              <a
                href={branches[0].phoneHref}
                className="flex h-11 items-center justify-center rounded-full border border-line text-sm font-medium"
              >
                Call us
              </a>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="flex h-11 items-center justify-center rounded-full bg-accent text-sm font-semibold text-white"
              >
                Book now
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
