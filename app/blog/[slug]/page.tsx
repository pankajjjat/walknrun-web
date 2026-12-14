import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTASection } from "@/components/ui";
import { posts } from "@/data/blog";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return { title: "Article" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <article className="border-b border-line">
        <header className="mx-auto w-full max-w-3xl px-6 pt-16 pb-10 md:pt-20">
          <Link
            href="/blog"
            className="font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-ink"
          >
            ← All articles
          </Link>
          <p className="mt-8 font-mono text-xs uppercase tracking-widest text-muted">{post.date}</p>
          <h1 className="mt-4 text-balance text-4xl font-semibold leading-[1.05] tracking-tighter md:text-5xl">
            {post.title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted">{post.excerpt}</p>
        </header>
        <div className="mx-auto w-full max-w-3xl px-6 pb-16">
          <div className="space-y-5 border-t border-line pt-10">
            {post.paragraphs.map((p, i) => (
              <p key={i} className="leading-relaxed text-ink/80">
                {p}
              </p>
            ))}
          </div>
        </div>
      </article>
      <CTASection />
    </>
  );
}
