import Link from "next/link";

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="mx-auto flex max-w-3xl flex-col items-start gap-6 px-4 py-20 sm:px-6 lg:px-8"
    >
      <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">
        404 &middot; Entry Not Found
      </p>
      <h1
        id="not-found-heading"
        className="font-serif text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl"
      >
        Archive Record Not Found
      </h1>
      <p className="text-base leading-relaxed text-text-secondary">
        The requested archive entry or project case study does not exist yet or
        has not been published.
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center rounded-sm bg-accent px-5 py-2.5 text-sm font-semibold text-deep-ink transition-colors hover:bg-accent-hover"
        >
          Return to Main Archive
        </Link>
        <Link
          href="/#projects"
          className="inline-flex min-h-[44px] items-center rounded-sm border border-[var(--border-strong)] bg-surface-dark/60 px-4 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-accent-hover hover:text-accent-hover"
        >
          View Projects Section
        </Link>
      </div>
    </section>
  );
}
