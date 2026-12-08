export interface CaseStudySlot {
  id: string;
  number: string;
  title: string;
  placeholderNote: string;
}

export interface CaseStudyShellEntry {
  slug: string;
  title: string;
  subtitle: string;
  statusLabel: string;
  summaryPlaceholder: string;
}

export const CASE_STUDY_SLOTS: readonly CaseStudySlot[] = [
  {
    id: "overview",
    number: "01",
    title: "Project Overview",
    placeholderNote:
      "TBD (M2) — Verified summary, domain context, and target users.",
  },
  {
    id: "problem-statement",
    number: "02",
    title: "Problem Statement",
    placeholderNote:
      "TBD (M2) — Core problem addressed and real-world constraints.",
  },
  {
    id: "objectives",
    number: "03",
    title: "Objectives",
    placeholderNote:
      "TBD (M2) — Measurable engineering and usability goals established for the project.",
  },
  {
    id: "architecture",
    number: "04",
    title: "Architecture",
    placeholderNote:
      "TBD (M2) — Verified system components, data flow, and structural boundaries.",
  },
  {
    id: "technologies",
    number: "05",
    title: "Technologies",
    placeholderNote:
      "TBD (M2) — Confirmed languages, frameworks, infrastructure, and tooling.",
  },
  {
    id: "implementation",
    number: "06",
    title: "Implementation",
    placeholderNote:
      "TBD (M2) — Key technical decisions and verified engineering implementation details.",
  },
  {
    id: "individual-contributions",
    number: "07",
    title: "Individual Contributions",
    placeholderNote:
      "TBD (M2) — Verified personal ownership and responsibilities within the project.",
  },
  {
    id: "challenges",
    number: "08",
    title: "Challenges",
    placeholderNote:
      "TBD (M2) — Concrete technical bottlenecks encountered and how they were resolved.",
  },
  {
    id: "outcomes",
    number: "09",
    title: "Outcomes",
    placeholderNote:
      "TBD (M2) — Verified results, evaluations, or delivery outcomes (no fabricated metrics).",
  },
  {
    id: "demonstrations",
    number: "10",
    title: "Screenshots or Demonstrations",
    placeholderNote:
      "TBD (M2) — Verified visual captures, architecture diagrams, or walkthrough media.",
  },
  {
    id: "links",
    number: "11",
    title: "Repository and Live Links",
    placeholderNote:
      "TBD (M2) — Verified source repository and live deployment references.",
  },
] as const;

/**
 * M1 placeholder shell entry required so `generateStaticParams()` provides
 * a valid route under `cacheComponents: true` without inventing real projects.
 */
export const CASE_STUDY_SHELL_ENTRIES: readonly CaseStudyShellEntry[] = [
  {
    slug: "case-study-shell",
    title: "Project Case-Study Shell",
    subtitle:
      "M1 structural route placeholder — verified project case studies will be added in M2.",
    statusLabel: "M1 Structural Placeholder",
    summaryPlaceholder:
      "This route demonstrates the layout, reading hierarchy, and return-to-archive navigation for dedicated project case studies. No real project claims are presented here yet.",
  },
] as const;

export function getCaseStudyShellBySlug(
  slug: string,
): CaseStudyShellEntry | undefined {
  return CASE_STUDY_SHELL_ENTRIES.find((entry) => entry.slug === slug);
}
