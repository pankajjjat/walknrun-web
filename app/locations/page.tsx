import { BranchGrid, CTASection, PageHero } from "@/components/ui";

export const metadata = {
  title: "Locations",
  description:
    "WalkNRun centres in Gurugram (Sector 52), Noida (Sector 122) and Bharatpur, Rajasthan. Addresses, phone numbers and directions.",
};

export default function LocationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Locations"
        title="Care close to home."
        description="Three super-specialty centres across India, each with outpatient physiotherapy and rehabilitation. Noida and Gurugram also offer in-patient facilities."
      />
      <section className="border-b border-line">
        <div className="mx-auto w-full max-w-6xl px-6 py-16 md:py-20">
          <BranchGrid />
          <p className="mt-8 max-w-xl text-sm leading-relaxed text-muted">
            Visiting for the first time? Call the centre before you travel so we can confirm
            timings and the right specialist for your condition.
          </p>
        </div>
      </section>
      <CTASection />
    </>
  );
}
