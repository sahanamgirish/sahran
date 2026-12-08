import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CASE_STUDY_SHELL_ENTRIES,
  CASE_STUDY_SLOTS,
  getCaseStudyShellBySlug,
} from "@/data/case-study-shell";

export async function generateStaticParams() {
  return CASE_STUDY_SHELL_ENTRIES.map((entry) => ({
    slug: entry.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const entry = getCaseStudyShellBySlug(slug);

  if (!entry) {
    return {
      title: "Case Study Not Found | SAHRAN",
    };
  }

  return {
    title: `${entry.title} | SAHRAN`,
    description: entry.subtitle,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const entry = getCaseStudyShellBySlug(slug);

  if (!entry) {
    notFound();
  }

  return (
    <article className="bg-bg-primary text-text-primary">
      <div className="border-b border-[var(--border-strong)] bg-bg-secondary py-10 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Case-study return navigation"
            className="flex flex-wrap items-center gap-3"
          >
            <Link
              href="/#projects"
              className="inline-flex min-h-[44px] items-center rounded-sm border border-[var(--border-strong)] bg-bg-primary/70 px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:border-accent-hover hover:text-accent-hover"
            >
              &larr; Back to Projects
            </Link>
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center rounded-sm px-3 py-2 text-sm font-medium text-text-secondary transition-colors hover:text-accent-hover"
            >
              Return to Main Archive
            </Link>
          </nav>

          <div className="mt-8 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-sm border border-[var(--border-strong)] bg-bg-primary/60 px-2.5 py-1 font-mono text-xs tracking-wider text-accent uppercase">
                {entry.statusLabel}
              </span>
              <span className="font-mono text-xs text-text-muted">
                Route: /projects/{entry.slug}
              </span>
            </div>

            <h1 className="font-serif text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl">
              {entry.title}
            </h1>
            <p className="max-w-3xl text-base leading-relaxed text-text-secondary sm:text-lg">
              {entry.summaryPlaceholder}
            </p>
          </div>
        </div>
      </div>

      <div
        data-surface="parchment"
        className="surface-parchment bg-surface-light py-12 text-text-on-light-primary sm:py-16"
      >
        <div className="mx-auto max-w-5xl space-y-6 px-4 sm:px-6 lg:px-8">
          {CASE_STUDY_SLOTS.map((slot) => (
            <section
              key={slot.id}
              aria-labelledby={`slot-${slot.id}`}
              className="rounded-sm border border-[var(--border-light)] bg-surface-light-elevated p-6 sm:p-8"
            >
              <p className="font-mono text-xs tracking-[0.16em] text-accent-on-light uppercase">
                {slot.number}
              </p>
              <h2
                id={`slot-${slot.id}`}
                className="mt-1.5 font-serif text-2xl font-semibold text-text-on-light-primary sm:text-3xl"
              >
                {slot.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-text-on-light-secondary sm:text-base">
                {slot.placeholderNote}
              </p>
            </section>
          ))}

          <nav
            aria-label="Bottom case-study return navigation"
            className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-light)] pt-6"
          >
            <Link
              href="/#projects"
              className="inline-flex min-h-[44px] items-center rounded-sm bg-accent-on-light px-5 py-2.5 text-sm font-semibold text-warm-parchment transition-colors hover:bg-accent-on-light-hover"
            >
              &larr; Back to Projects Section
            </Link>
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center rounded-sm border border-[var(--border-light)] bg-surface-light-elevated px-4 py-2.5 text-sm font-medium text-text-on-light-primary transition-colors hover:border-accent-on-light hover:text-accent-on-light"
            >
              Main Archive Homepage
            </Link>
          </nav>
        </div>
      </div>
    </article>
  );
}
