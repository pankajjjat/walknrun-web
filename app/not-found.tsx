import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col items-start px-6 py-32">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">404</p>
      <h1 className="mt-4 text-5xl font-semibold tracking-tighter md:text-6xl">Page not found.</h1>
      <p className="mt-4 max-w-md text-muted">
        The page you are looking for does not exist or has moved.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex h-11 items-center rounded-full bg-ink px-6 text-sm font-medium text-white transition-colors hover:bg-ink/80"
      >
        Back to home
      </Link>
    </section>
  );
}
