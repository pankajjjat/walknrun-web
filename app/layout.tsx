import type { Metadata, Viewport } from "next";
import { DM_Sans, Geist_Mono, Sora } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileActions } from "@/components/mobile-actions";
import { branches, site } from "@/data/site";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to the custom domain once it points at this site.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://walknrun.vercel.app"),
  title: {
    default: "WalkNRun – Advance Neuro Rehabilitation & Physiotherapy",
    template: "%s – WalkNRun",
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "WalkNRun – Advance Neuro Rehabilitation & Physiotherapy",
    description: site.description,
    locale: "en_IN",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "WalkNRun – advance neuro rehabilitation and physiotherapy, Gurugram, Noida and Bharatpur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WalkNRun – Advance Neuro Rehabilitation & Physiotherapy",
    description: site.description,
    images: ["/og.png"],
  },
  other: {
    "format-detection": "telephone=yes",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

const clinicSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: site.legalName,
  url: site.url,
  email: site.email,
  medicalSpecialty: ["PhysicalTherapy", "Neurologic", "OccupationalTherapy"],
  department: branches.map((b) => ({
    "@type": "MedicalClinic",
    name: `${site.name} – ${b.city}`,
    telephone: b.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: b.address,
      addressLocality: b.city,
      addressRegion: b.state,
      postalCode: b.pin,
      addressCountry: "IN",
    },
  })),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${dmSans.variable} ${sora.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicSchema) }}
        />
        <SiteHeader />
        <main id="main" className="flex-1">{children}</main>
        <SiteFooter />
        <MobileActions />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
