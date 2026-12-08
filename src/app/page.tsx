import Link from "next/link";
import { SectionFrame } from "@/components/SectionFrame";
import { CASE_STUDY_SHELL_ENTRIES } from "@/data/case-study-shell";

const SKILL_SLOT_GROUPS = [
  {
    category: "Languages & Core Foundations",
    placeholder: "TBD (M2) — Confirmed programming languages pending verification.",
  },
  {
    category: "Frameworks & Application Engineering",
    placeholder: "TBD (M2) — Confirmed web and backend frameworks pending verification.",
  },
  {
    category: "Systems, Data & Tooling",
    placeholder: "TBD (M2) — Confirmed infrastructure, databases, and workflow tools pending verification.",
  },
] as const;

const PROJECT_PLACEHOLDER_SLOTS = [
  {
    slot: "Project Slot 01",
    status: "M2 Verification Pending",
    note: "Reserved for verified project summary, stack, and outcomes in M2.",
  },
  {
    slot: "Project Slot 02",
    status: "M2 Verification Pending",
    note: "Reserved for verified project summary, stack, and outcomes in M2.",
  },
  {
    slot: "Project Slot 03",
    status: "M2 Verification Pending",
    note: "Reserved for verified project summary, stack, and outcomes in M2.",
  },
] as const;

export default function Home() {
  const shellCaseStudy = CASE_STUDY_SHELL_ENTRIES[0];

  return (
    <>
      {/* 01. Home / Welcome */}
      <SectionFrame
        id="home"
        sectionNumber="01"
        eyebrow="The Enchanted Archive"
        title="SAHRAN"
        surface="ink"
        headingLevel="h1"
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-7">
            <p className="font-serif text-2xl leading-relaxed text-text-secondary sm:text-3xl">
              A personal software engineering portfolio presented as a curated,
              atmospheric archive—designed for recruiter clarity first and quiet
              immersion second.
            </p>
            <p className="max-w-2xl text-base leading-relaxed text-text-muted">
              Biographical introduction and verified engineering records are
              being curated for publication. Every section below remains
              directly accessible for review.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/#projects"
                className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-accent px-5 py-2.5 text-sm font-semibold tracking-wide text-deep-ink transition-colors hover:bg-accent-hover"
              >
                Explore Projects
              </Link>
              <Link
                href="/#resume"
                className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[var(--border-strong)] bg-surface-dark/60 px-5 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-accent-hover hover:text-accent-hover"
              >
                View Resume Section
              </Link>
            </div>
          </div>

          <aside
            aria-label="Archive collection directory"
            className="rounded-sm border border-[var(--border-strong)] bg-surface-dark/80 p-6 lg:col-span-5"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">
                  Archive Directory
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-text-primary">
                  Collections Overview
                </h2>
              </div>
              <svg
                aria-hidden="true"
                viewBox="0 0 36 36"
                className="h-9 w-9 shrink-0 text-accent/85"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.25"
              >
                <circle cx="18" cy="18" r="14" strokeDasharray="2 3" />
                <path d="M18 7L20.5 15.5L29 18L20.5 20.5L18 29L15.5 20.5L7 18L15.5 15.5L18 7Z" />
              </svg>
            </div>

            <ul className="mt-4 divide-y divide-[var(--border-subtle)] text-sm">
              <li>
                <Link
                  href="/#about"
                  className="flex min-h-[44px] items-center justify-between py-2 text-text-secondary transition-colors hover:text-accent-hover"
                >
                  <span>About &amp; Engineering Focus</span>
                  <span className="font-mono text-xs text-text-muted">02</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/#projects"
                  className="flex min-h-[44px] items-center justify-between py-2 text-text-secondary transition-colors hover:text-accent-hover"
                >
                  <span>Projects &amp; Case Studies</span>
                  <span className="font-mono text-xs text-text-muted">05</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/#experience"
                  className="flex min-h-[44px] items-center justify-between py-2 text-text-secondary transition-colors hover:text-accent-hover"
                >
                  <span>Experience &amp; Credentials</span>
                  <span className="font-mono text-xs text-text-muted">06</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/#contact"
                  className="flex min-h-[44px] items-center justify-between py-2 text-text-secondary transition-colors hover:text-accent-hover"
                >
                  <span>Resume &amp; Correspondence</span>
                  <span className="font-mono text-xs text-text-muted">08–09</span>
                </Link>
              </li>
            </ul>
          </aside>
        </div>
      </SectionFrame>

      {/* 02. About */}
      <SectionFrame
        id="about"
        sectionNumber="02"
        eyebrow="Editorial Overview"
        title="About"
        surface="parchment"
      >
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-sm border border-[var(--border-light)] bg-surface-light-elevated p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-serif text-2xl font-semibold text-text-on-light-primary">
              Engineering Narrative
            </h3>
            <p className="mt-3 text-base leading-relaxed text-text-on-light-secondary">
              TBD (M2) — Verified background summary, engineering focus, and
              personal introduction will be placed here once confirmed.
            </p>
          </div>
          <div className="rounded-sm border border-[var(--border-light)] bg-surface-light-elevated p-6 sm:p-8 lg:col-span-5">
            <h3 className="font-serif text-2xl font-semibold text-text-on-light-primary">
              Core Focus Areas
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-text-on-light-muted">
              TBD (M2) — Confirmed technical strengths and areas of interest
              without fabricated claims.
            </p>
          </div>
        </div>
      </SectionFrame>

      {/* 03. Education */}
      <SectionFrame
        id="education"
        sectionNumber="03"
        eyebrow="Academic Records"
        title="Education"
        surface="plum"
      >
        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-sm border border-[var(--border-subtle)] bg-bg-primary/65 p-6">
            <p className="font-mono text-xs tracking-wider text-accent uppercase">
              Academic Entry Slot 01
            </p>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-text-primary">
              Degree &amp; Institution — TBD (M2)
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              Verified institution name, degree title, study dates, and relevant
              coursework will be added in M2.
            </p>
          </article>
          <article className="rounded-sm border border-[var(--border-subtle)] bg-bg-primary/65 p-6">
            <p className="font-mono text-xs tracking-wider text-accent uppercase">
              Academic Entry Slot 02
            </p>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-text-primary">
              Additional Academic Record — TBD (M2)
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-muted">
              Optional slot reserved for verified honors, specializations, or
              secondary academic credentials.
            </p>
          </article>
        </div>
      </SectionFrame>

      {/* 04. Skills */}
      <SectionFrame
        id="skills"
        sectionNumber="04"
        eyebrow="Technical Catalogue"
        title="Skills"
        surface="parchment"
      >
        <div className="grid gap-6 md:grid-cols-3">
          {SKILL_SLOT_GROUPS.map((group) => (
            <article
              key={group.category}
              className="rounded-sm border border-[var(--border-light)] bg-surface-light-elevated p-6"
            >
              <h3 className="font-serif text-xl font-semibold text-text-on-light-primary">
                {group.category}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-text-on-light-muted">
                {group.placeholder}
              </p>
            </article>
          ))}
        </div>
      </SectionFrame>

      {/* 05. Projects */}
      <SectionFrame
        id="projects"
        sectionNumber="05"
        eyebrow="Selected Works & Case Studies"
        title="Projects"
        surface="ink"
      >
        <div className="space-y-8">
          <div className="flex flex-col justify-between gap-4 rounded-sm border border-[var(--border-strong)] bg-surface-dark p-6 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <p className="font-mono text-xs tracking-wider text-accent uppercase">
                Hybrid Case-Study Route Shell
              </p>
              <h3 className="font-serif text-2xl font-semibold text-text-primary">
                {shellCaseStudy.title}
              </h3>
              <p className="max-w-2xl text-sm leading-relaxed text-text-secondary">
                {shellCaseStudy.summaryPlaceholder}
              </p>
            </div>
            <Link
              href={`/projects/${shellCaseStudy.slug}`}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-sm bg-accent px-4 py-2.5 text-sm font-semibold text-deep-ink transition-colors hover:bg-accent-hover"
            >
              Open Case-Study Shell
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {PROJECT_PLACEHOLDER_SLOTS.map((item) => (
              <article
                key={item.slot}
                className="flex flex-col justify-between rounded-sm border border-[var(--border-subtle)] bg-surface-dark/60 p-6"
              >
                <div>
                  <p className="font-mono text-xs tracking-wider text-text-muted uppercase">
                    {item.slot} &middot; {item.status}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-text-primary">
                    Confirmed Project — TBD (M2)
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {item.note}
                  </p>
                </div>
                <p className="mt-5 border-t border-[var(--border-subtle)] pt-3 font-mono text-xs text-text-muted">
                  Case-study link enabled upon M2 verification
                </p>
              </article>
            ))}
          </div>
        </div>
      </SectionFrame>

      {/* 06. Experience */}
      <SectionFrame
        id="experience"
        sectionNumber="06"
        eyebrow="Engineering Roles"
        title="Experience"
        surface="parchment"
      >
        <div className="space-y-4">
          <article className="rounded-sm border border-[var(--border-light)] bg-surface-light-elevated p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-serif text-2xl font-semibold text-text-on-light-primary">
                Role &amp; Organization — TBD (M2)
              </h3>
              <span className="font-mono text-xs text-text-on-light-muted uppercase">
                Dates Pending M2
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-text-on-light-secondary">
              TBD (M2) — Verified employment, internship, or engineering
              experience entries with confirmed responsibilities and impact will
              appear here.
            </p>
          </article>
        </div>
      </SectionFrame>

      {/* 07. Achievements and Certifications */}
      <SectionFrame
        id="achievements"
        sectionNumber="07"
        eyebrow="Honors & Credentials"
        title="Achievements and Certifications"
        surface="plum"
      >
        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-sm border border-[var(--border-subtle)] bg-bg-primary/65 p-6">
            <h3 className="font-serif text-2xl font-semibold text-text-primary">
              Achievements — TBD (M2)
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              Reserved for verified academic, hackathon, or engineering awards.
              No unconfirmed accolades are listed.
            </p>
          </article>
          <article className="rounded-sm border border-[var(--border-subtle)] bg-bg-primary/65 p-6">
            <h3 className="font-serif text-2xl font-semibold text-text-primary">
              Certifications — TBD (M2)
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              Reserved for verified technical certifications, issuing bodies,
              and credential dates.
            </p>
          </article>
        </div>
      </SectionFrame>

      {/* 08. Resume */}
      <SectionFrame
        id="resume"
        sectionNumber="08"
        eyebrow="Curriculum Vitae"
        title="Resume"
        surface="parchment"
      >
        <div className="flex flex-col justify-between gap-6 rounded-sm border border-[var(--border-light)] bg-surface-light-elevated p-6 sm:p-8 md:flex-row md:items-center">
          <div className="space-y-2">
            <h3 className="font-serif text-2xl font-semibold text-text-on-light-primary">
              Resume Access — TBD (M2)
            </h3>
            <p className="max-w-2xl text-sm leading-relaxed text-text-on-light-secondary">
              Direct access to a verified resume PDF and/or structured summary
              will be connected here in M2 without any gating or puzzles.
            </p>
          </div>
          <span className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-sm border border-[var(--border-light)] bg-surface-light px-4 py-2 font-mono text-xs font-medium text-accent-on-light uppercase">
            Asset Pending M2
          </span>
        </div>
      </SectionFrame>

      {/* 09. Contact */}
      <SectionFrame
        id="contact"
        sectionNumber="09"
        eyebrow="Correspondence"
        title="Contact"
        surface="ink"
      >
        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-sm border border-[var(--border-subtle)] bg-surface-dark/70 p-6">
            <h3 className="font-serif text-2xl font-semibold text-text-primary">
              Direct Channels — TBD (M2/M3)
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              Verified email address, GitHub, LinkedIn, and preferred contact
              links will be added here once confirmed.
            </p>
          </article>
          <article className="rounded-sm border border-[var(--border-subtle)] bg-surface-dark/70 p-6">
            <h3 className="font-serif text-2xl font-semibold text-text-primary">
              Inquiry Workflow — TBD (M2/M3)
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-muted">
              Reserved for the confirmed contact mechanism (direct links or
              contact form) planned in M2/M3.
            </p>
          </article>
        </div>
      </SectionFrame>
    </>
  );
}
