import Link from "next/link";
import { Arrow, CTASection, PageHero } from "@/components/ui";
import { posts } from "@/data/blog";

export const metadata = {
  title: "Blog",
  description: "Notes on physiotherapy, rehabilitation and recovery from the WalkNRun team.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Notes on movement & recovery."
        description="Guidance and perspective from our physiotherapists and rehabilitation team."
      />
      <section className="border-b border-line">
        <div className="mx-auto w-full max-w-6xl px-6 py-16 md:py-20">
          <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col gap-4 bg-background p-8 transition-colors hover:bg-soft"
              >
                <span className="font-mono text-xs uppercase tracking-widest text-muted">{post.date}</span>
                <h2 className="text-xl font-semibold tracking-tight">{post.title}</h2>
                <p className="text-sm leading-relaxed text-muted">{post.excerpt}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-medium">
                  Read article
                  <Arrow className="transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
