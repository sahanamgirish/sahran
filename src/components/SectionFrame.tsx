import type { ReactNode } from "react";

export type SectionSurface = "ink" | "plum" | "parchment";

interface SectionFrameProps {
  id: string;
  sectionNumber: string;
  title: string;
  eyebrow?: string;
  surface: SectionSurface;
  headingLevel?: "h1" | "h2";
  children: ReactNode;
}

const SURFACE_CLASSES: Record<SectionSurface, string> = {
  ink: "bg-bg-primary text-text-primary border-b border-[var(--border-subtle)]",
  plum: "bg-bg-secondary text-text-primary border-b border-[var(--border-subtle)]",
  parchment:
    "surface-parchment bg-surface-light text-text-on-light-primary border-b border-[var(--border-light)]",
};

export function SectionFrame({
  id,
  sectionNumber,
  title,
  eyebrow,
  surface,
  headingLevel = "h2",
  children,
}: SectionFrameProps) {
  const isParchment = surface === "parchment";
  const HeadingTag = headingLevel;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      data-surface={isParchment ? "parchment" : "dark"}
      className={`scroll-mt-20 py-14 sm:py-20 lg:py-24 ${SURFACE_CLASSES[surface]}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header
          className={`mb-8 border-b pb-5 sm:mb-10 ${
            isParchment
              ? "border-[var(--border-light)]"
              : "border-[var(--border-strong)]"
          }`}
        >
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`font-mono text-xs tracking-[0.18em] uppercase ${
                isParchment ? "text-accent-on-light" : "text-accent"
              }`}
            >
              Section {sectionNumber}
            </span>
            {eyebrow ? (
              <>
                <span
                  aria-hidden="true"
                  className={
                    isParchment ? "text-text-on-light-muted" : "text-text-muted"
                  }
                >
                  &middot;
                </span>
                <span
                  className={`text-xs font-medium tracking-wider uppercase ${
                    isParchment ? "text-text-on-light-muted" : "text-text-muted"
                  }`}
                >
                  {eyebrow}
                </span>
              </>
            ) : null}
          </div>

          <HeadingTag
            id={`${id}-heading`}
            className={`mt-2 font-serif font-semibold tracking-tight ${
              headingLevel === "h1"
                ? "text-4xl leading-tight sm:text-5xl lg:text-6xl"
                : "text-3xl leading-snug sm:text-4xl"
            }`}
          >
            {title}
          </HeadingTag>
        </header>

        {children}
      </div>
    </section>
  );
}
