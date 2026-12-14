import { BranchGrid, PageHero } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";
import { branches, site } from "@/data/site";

export const metadata = {
  title: "Contact",
  description:
    "Book an appointment or ask a question. Call any WalkNRun centre in Gurugram, Noida or Bharatpur, or send us a message.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Start your wellness journey today."
        description="Book an assessment, ask about a condition, or talk to our team before deciding. We are reachable by phone, WhatsApp or email."
      />

      <section className="border-b border-line">
        <div className="mx-auto grid w-full max-w-6xl gap-14 px-6 py-16 md:grid-cols-[1fr_1.4fr] md:py-20">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Get in touch</h2>
            <div className="mt-8 divide-y divide-line border-y border-line">
              <div className="py-5">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Email</p>
                <a href={`mailto:${site.email}`} className="mt-2 inline-block text-sm font-medium hover:text-accent">
                  {site.email}
                </a>
              </div>
              <div className="py-5">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Phone</p>
                <ul className="mt-2 space-y-1.5">
                  {branches.map((b) => (
                    <li key={b.city} className="flex items-baseline justify-between gap-4 text-sm">
                      <span className="text-muted">{b.city}</span>
                      <a href={b.phoneHref} className="font-medium hover:text-accent">
                        {b.phone}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="py-5">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">WhatsApp</p>
                <a
                  href="https://wa.me/919211334887"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block text-sm font-medium hover:text-accent"
                >
                  Message us on WhatsApp
                </a>
              </div>
              <div className="py-5">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Follow</p>
                <div className="mt-2 flex gap-4 text-sm">
                  {Object.entries(site.socials).map(([key, href]) => (
                    <a key={key} href={href} target="_blank" rel="noreferrer" className="capitalize hover:text-accent">
                      {key}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-line bg-soft p-6 md:p-8">
            <h2 className="text-2xl font-semibold tracking-tight">Send a message</h2>
            <p className="mt-1 mb-6 text-sm text-muted">
              Tell us a little about your condition and the centre you prefer.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto w-full max-w-6xl px-6 py-16 md:py-20">
          <h2 className="text-2xl font-semibold tracking-tight">Our centres</h2>
          <BranchGrid className="mt-8" />
        </div>
      </section>
    </>
  );
}
